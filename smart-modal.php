<?php
/**
 * Plugin Name: Smart Modal
 * Description: Modal builder block. Create popup/modal easily.
 * Version: 1.4.2
 * Author: bPlugins
 * Author URI: https://bplugins.com
 * License: GPLv3
 * License URI: https://www.gnu.org/licenses/gpl-3.0.txt
 * Text Domain: smart-modal
 */

// ABS PATH
if ( !defined( 'ABSPATH' ) ) { exit; }

// Smart Modal Pro is already loaded and replaces this free version; loading both
// would redeclare BPSMB_Smart_Modal (fatal error).
if ( function_exists( 'bpsmb_fs' ) ) {
	if ( method_exists( bpsmb_fs(), 'set_basename' ) ) {
		bpsmb_fs()->set_basename( false, __FILE__ );
	}
	return;
}

/**
 * Freemius (Lite) bootstrap.
 */
if ( !function_exists( 'bpsmb_fs' ) ) {
	function bpsmb_fs() {
		global $bpsmb_fs;

		if ( !isset( $bpsmb_fs ) ) {
			require_once dirname( __FILE__ ) . '/vendor/freemius-lite/start.php';

			$bpsmb_fs = fs_lite_dynamic_init( [
				'id'         => '35199',
				'slug'       => 'smart-modal',
				'type'       => 'plugin',
				'public_key' => 'pk_3ed3e27c148a113d40ea2716cde79',
				'is_premium' => false,
				'menu'       => [
					'slug'       => 'edit.php?post_type=bpsmb',
					'first-path' => 'edit.php?post_type=bpsmb&page=smart-modal#/pricing',
					'support'    => false,
				],
			] );
		}
		return $bpsmb_fs;
	}
	bpsmb_fs();
	do_action( 'bpsmb_fs_loaded' );
}


class BPSMB_Smart_Modal {
	public static $instance;

	private function __construct()
	{
		$this->defined_constants();
		$this->load_classes();

		add_action( 'init', [ $this, 'onInit' ] );
		add_action('admin_enqueue_scripts', [$this, 'adminEnqueueScripts']);
		add_action( 'enqueue_block_editor_assets', [ $this, 'enqueueBlockEditorAssets' ] );
		add_filter( 'plugin_action_links_' . plugin_basename( __FILE__ ), [ $this, 'pluginActionLinks' ] );
		add_filter( 'plugin_row_meta', [ $this, 'pluginRowMeta' ], 10, 2 );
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
		define( 'BPSMB_VERSION', 'localhost' === $host ? (string) time() : '1.4.2' );
		define( 'BPSMB_DIR_URL', plugin_dir_url(__FILE__) );
		define( 'BPSMB_DIR_PATH', plugin_dir_path( __FILE__ ) );
	}

	public function load_classes() {
		require_once plugin_dir_path(__FILE__) . '/shortcode/admin-menu.php';
		new BPSMB_SModal\BPSMB_Admin_Menu();

		require_once plugin_dir_path(__FILE__) . '/includes/admin-menu.php';
		new BPSMB_SModal\BPSMB_Dashboard();

		require_once plugin_dir_path(__FILE__) . '/includes/Deal.php';
		new BPSMB_SModal\Deal();

		require_once plugin_dir_path(__FILE__) . '/includes/BFCMNotice.php';
	 }

	public function pluginActionLinks( $links ) {
		$dashboard = admin_url( 'edit.php?post_type=bpsmb&page=smart-modal' );

		$links['go_pro']   = sprintf( '<a href="%s" style="color:#0B81EE;font-weight:bold" target="_blank">%s</a>', 'https://checkout.freemius.com/plugin/35199/plan/57877/', esc_html__( 'Go Pro!', 'smart-modal' ) );

		if ( BPSMB_SModal\Deal::isActive() ) {
			$links['bfcm-deal'] = sprintf(
				'<a href="%s" style="%s">%s</a>',
				esc_url( BPSMB_SModal\Deal::url() ),
				esc_attr( 'color: #dc2626; font-weight: 700;' ),
				esc_html( sprintf(
					/* translators: %s: The discount, e.g. "45%" or "up to 60%". */
					__( 'Get Pro Now and Save %s in this BFCM!', 'smart-modal' ),
					BPSMB_SModal\Deal::offText()
				) )
			);
		}

		$links['dashboard'] = sprintf( '<a href="%s" style="color:#0B81EE;font-weight:bold">%s</a>', esc_url( $dashboard ), esc_html__( 'Dashboard', 'smart-modal' ) );

		return $links;
	}

	public function pluginRowMeta( $links, $file ) {
		if ( plugin_basename( __FILE__ ) === $file ) {
			$links[] = sprintf( '<a href="https://bplugins.com/docs/smart-modal/" target="_blank">%s</a>', esc_html__( 'Docs & FAQs', 'smart-modal' ) );
			$links[] = sprintf( '<a href="%s">%s</a>', esc_url( admin_url( 'edit.php?post_type=bpsmb&page=smart-modal#/demos' ) ), esc_html__( 'Demos', 'smart-modal' ) );
		}
		return $links;
	}

	 public function adminEnqueueScripts($hook)
	 {
		 if ('edit.php' === $hook || 'post.php' === $hook) {
			 wp_enqueue_style('bpsmbAdmin', BPSMB_DIR_URL . 'assets/css/admin.css', [], BPSMB_VERSION);
			 wp_enqueue_script('bpsmbAdmin', BPSMB_DIR_URL . 'assets/js/admin.js', ['wp-i18n'], BPSMB_VERSION, true);
		 }
	 }

	/**
	 * Expose the premium flag to the block editor. Always false in the free
	 * build, so Pro-only controls (Page & User Targeting, countdown, combined
	 * triggers, custom close icon) render as a locked upsell. Mirrors the pro
	 * build's `bpsmbpipecheck` global.
	 */
	public function enqueueBlockEditorAssets() {
		wp_add_inline_script( 'bpsmb-smart-modal-block-editor-script', 'const bpsmbpipecheck=false;', 'before' );
	}

	public function onInit(){
		register_block_type( __DIR__ . '/build' );
	}
}
BPSMB_Smart_Modal::get_instance();
