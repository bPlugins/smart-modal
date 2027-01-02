<?php
namespace BPSMB_SModal;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Data of the Freemius Lite opt-in, which versions up to 1.4.4 had.
 *
 * The options fs_lite_accounts and fs_lite_unique_id are shared by every plugin with Freemius Lite, so only the entries
 * of this plugin are removed. Nothing is sent anywhere.
 */
class BPSMB_Legacy_Data {
	const SLUG = 'smart-modal';
	const DONE = 'bpsmb_opt_in_removed';

	/**
	 * Adds the hook.
	 */
	public function __construct() {
		add_action( 'admin_init', [ $this, 'removeOnce' ] );
	}

	/**
	 * Cleans up once after the update.
	 */
	public function removeOnce() {
		if ( get_option( self::DONE ) ) {
			return;
		}
		self::remove();
		update_option( self::DONE, '1' );
	}

	/**
	 * Removes what the opt-in stored for this plugin.
	 */
	public static function remove() {
		delete_option( self::SLUG . '-redirect' );
		delete_transient( self::SLUG . '-activation-redirect' );

		$accounts = get_option( 'fs_lite_accounts' );
		if ( ! is_array( $accounts ) ) {
			return;
		}

		$site    = (array) ( $accounts['sites'][ self::SLUG ] ?? [] );
		$user_id = (string) ( $site['user_id'] ?? '' );

		foreach ( [ 'plugin_data', 'sites', 'admin_notices' ] as $key ) {
			if ( isset( $accounts[ $key ] ) && is_array( $accounts[ $key ] ) ) {
				unset( $accounts[ $key ][ self::SLUG ] );
			}
		}

		// The Freemius user stays while an install of another plugin belongs to it.
		if ( '' !== $user_id && isset( $accounts['users'] ) && is_array( $accounts['users'] ) ) {
			$others = array_map(
				static function ( $other ) {
					return (string) ( ( (array) $other )['user_id'] ?? '' );
				},
				(array) ( $accounts['sites'] ?? [] )
			);
			if ( ! in_array( $user_id, $others, true ) ) {
				unset( $accounts['users'][ $user_id ] );
			}
		}

		// Older installs do not name their user: those users go with the last install.
		if ( empty( $accounts['sites'] ) ) {
			unset( $accounts['users'] );
		}

		if ( empty( $accounts['plugin_data'] ) && empty( $accounts['sites'] ) && empty( $accounts['admin_notices'] ) ) {
			delete_option( 'fs_lite_accounts' );
			delete_option( 'fs_lite_unique_id' );
			return;
		}

		update_option( 'fs_lite_accounts', $accounts, false );
	}
}
