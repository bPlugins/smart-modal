<?php
/**
 * Plugin Name: Smart Modal – Create Custom Popups with Trigger Options
 * Description: Modal builder block. Create popup/modal easily.
 * Version: 1.4.5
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
 * Lets Smart Modal Pro be activated while this plugin is active: Pro then calls bpsmb_fs()->set_basename(). Without the
 * function Pro takes this plugin for version 1.0.x, switches it off and does not start itself. It does nothing else.
 *
 * Declared inside an if: PHP declares a top-level function before the file runs, so the check above would always find it.
 */
if ( ! function_exists( 'bpsmb_fs' ) ) {
	/**
	 * Returns the object Smart Modal Pro expects.
	 */
	function bpsmb_fs() {
		static $handoff = null;

		if ( null === $handoff ) {
			require_once __DIR__ . '/includes/ProHandoff.php';
			$handoff = new BPSMB_SModal\BPSMB_Pro_Handoff();
		}
		return $handoff;
	}
}

define( 'BPSMB_VERSION', '1.4.5' );
define( 'BPSMB_FILE', __FILE__ );
define( 'BPSMB_DIR_URL', plugin_dir_url( __FILE__ ) );
define( 'BPSMB_DIR_PATH', plugin_dir_path( __FILE__ ) );

require_once BPSMB_DIR_PATH . 'includes/Plugin.php';
BPSMB_Smart_Modal::get_instance();
