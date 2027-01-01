<?php
namespace BPSMB_SModal;

if ( ! defined( 'ABSPATH' ) ) {
	exit; }

/**
 * Whether a font picked in a Typography control is loaded from fonts.googleapis.com.
 *
 * Off until an administrator turns it on (Dashboard > Settings), because loading one sends each visitor's IP
 * address to Google. While it is off a modal keeps its font-family, and the browser uses the font if the theme
 * or the device has it.
 */
class BPSMB_Google_Fonts {
	const OPTION = 'bpsmb_google_fonts';

	/**
	 * Adds the hooks.
	 */
	public function __construct() {
		add_action( 'init', [ $this, 'registerSetting' ] );
	}

	/**
	 * Whether an administrator turned Google Fonts on.
	 */
	public static function isOn() {
		return (bool) get_option( self::OPTION, false );
	}

	/**
	 * The dashboard saves it through core's /wp/v2/settings, which needs manage_options and a REST nonce.
	 */
	public function registerSetting() {
		register_setting(
			'bpsmb_settings',
			self::OPTION,
			[
				'type'              => 'boolean',
				'description'       => __( 'Load the fonts picked in Smart Modal from Google Fonts.', 'smart-modal' ),
				'default'           => false,
				'sanitize_callback' => 'rest_sanitize_boolean',
				'show_in_rest'      => true,
			]
		);
	}
}
