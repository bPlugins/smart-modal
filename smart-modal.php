<?php
/**
 * Plugin Name: Smart Modal – Create Custom Popups with Trigger Options
 * Description: Modal builder block. Create popup/modal easily.
 * Version: 1.4.3
 * Requires at least: 6.5
 * Requires PHP: 7.4
 * Author: bPlugins
 * Author URI: https://bplugins.com
 * License: GPLv3 or later
 * License URI: https://www.gnu.org/licenses/gpl-3.0.html
 * Text Domain: smart-modal
 */

// ABS PATH
if ( ! defined( 'ABSPATH' ) ) {
	exit; }

// Smart Modal Pro is active (it defines bpsmb_fs) and brings all of this itself, so this copy stays idle.
if ( function_exists( 'bpsmb_fs' ) ) {
	return;
}

/**
 * Freemius (Lite) bootstrap.
 *
 * Declared inside an if: PHP declares a top-level function before the file runs, so the check above would
 * always find it. Smart Modal Pro also calls bpsmb_fs()->set_basename() when it is activated while this
 * plugin is loaded; in Freemius Lite that does nothing.
 */
if ( ! function_exists( 'bpsmb_fs' ) ) {
	/**
	 * Starts Freemius Lite once and returns it.
	 */
	function bpsmb_fs() {
		global $bpsmb_fs;

		if ( ! isset( $bpsmb_fs ) ) {
			require_once __DIR__ . '/vendor/freemius-lite/start.php';

			$bpsmb_fs = fs_lite_dynamic_init(
				[
					'id'         => '35199',
					'slug'       => 'smart-modal',
					'type'       => 'plugin',
					'public_key' => 'pk_3ed3e27c148a113d40ea2716cde79',
					'is_premium' => false,
					'__FILE__'   => __FILE__,
					'icon'       => plugin_dir_url( __FILE__ ) . 'assets/images/icon.png',
					'menu'       => [
						'slug'       => 'edit.php?post_type=bpsmb',
						'first-path' => 'edit.php?post_type=bpsmb&page=smart-modal#/welcome',
						'support'    => false,
					],
				]
			);
		}
		return $bpsmb_fs;
	}
	bpsmb_fs();
	do_action( 'bpsmb_fs_loaded' );
}

define( 'BPSMB_VERSION', '1.4.3' );
define( 'BPSMB_FILE', __FILE__ );
define( 'BPSMB_DIR_URL', plugin_dir_url( __FILE__ ) );
define( 'BPSMB_DIR_PATH', plugin_dir_path( __FILE__ ) );

require_once BPSMB_DIR_PATH . 'includes/Plugin.php';
BPSMB_Smart_Modal::get_instance();
