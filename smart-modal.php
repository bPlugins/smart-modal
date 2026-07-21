<?php
/**
 * Plugin Name: Smart Modal
 * Description: Modal builder block. Create popup/modal easily.
 * Version: 1.2.0
 * Author: bPlugins
 * Author URI: https://bplugins.com
 * License: GPLv3
 * License URI: https://www.gnu.org/licenses/gpl-3.0.txt
 * Text Domain: smart-modal
 */

// ABS PATH
if ( !defined( 'ABSPATH' ) ) { exit; }


class BPSMB_Smart_Modal {
	public static $instance;

	private function __construct()
	{
		$this->defined_constants();
		$this->load_classes();

		add_action( 'init', [ $this, 'onInit' ] );
		add_action('admin_enqueue_scripts', [$this, 'adminEnqueueScripts']);
	}

	public static function get_instance(){
		if(self::$instance){
			return self::$instance;
		}

		self::$instance = new self();
		return self::$instance;
	}
	
	public function defined_constants() {
		$host = isset( $_SERVER['HTTP_HOST'] ) ? sanitize_text_field( wp_unslash( $_SERVER['HTTP_HOST'] ) ) : '';
		define( 'BPSMB_VERSION', 'localhost' === $host ? (string) time() : '1.2.0' );
		define( 'BPSMB_DIR_URL', plugin_dir_url(__FILE__) );
		define( 'BPSMB_DIR_PATH', plugin_dir_path( __FILE__ ) );
	}

	public function load_classes() {
		require_once plugin_dir_path(__FILE__) . '/shortcode/admin-menu.php';
		new BPSMB_SModal\BPSMB_Admin_Menu();
	 }

	 public function adminEnqueueScripts($hook)
	 {
		 if ('edit.php' === $hook || 'post.php' === $hook) {
			 wp_enqueue_style('bpsmbAdmin', BPSMB_DIR_URL . 'assets/css/admin.css', [], BPSMB_VERSION);
			 wp_enqueue_script('bpsmbAdmin', BPSMB_DIR_URL . 'assets/js/admin.js', ['wp-i18n'], BPSMB_VERSION, true);
		 }
	 }

	public function onInit(){
		register_block_type( __DIR__ . '/build' );
	}
}
BPSMB_Smart_Modal::get_instance();
