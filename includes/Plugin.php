<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit; }

/**
 * Starts the plugin: block, assets and links.
 */
class BPSMB_Smart_Modal {
	/**
	 * The one instance.
	 *
	 * @var mixed
	 */
	public static $instance;

	/**
	 * Adds the hooks.
	 */
	private function __construct() {
		$this->load_classes();

		add_action( 'init', [ $this, 'onInit' ] );
		add_filter( 'render_block_data', [ $this, 'checkAlign' ] );
		add_action( 'admin_enqueue_scripts', [ $this, 'adminEnqueueScripts' ] );
		add_action( 'enqueue_block_editor_assets', [ $this, 'enqueueBlockEditorAssets' ] );
		add_filter( 'plugin_action_links_' . plugin_basename( BPSMB_FILE ), [ $this, 'pluginActionLinks' ] );
		add_filter( 'plugin_row_meta', [ $this, 'pluginRowMeta' ], 10, 2 );
	}

	/**
	 * Returns the one instance.
	 */
	public static function get_instance() {
		if ( ! self::$instance ) {
			self::$instance = new self();
		}
		return self::$instance;
	}

	/**
	 * Loads and starts the classes.
	 */
	public function load_classes() {
		require_once BPSMB_DIR_PATH . 'includes/Attributes.php';

		require_once BPSMB_DIR_PATH . 'includes/CustomCSS.php';
		new BPSMB_SModal\BPSMB_Custom_CSS();

		require_once BPSMB_DIR_PATH . 'includes/GoogleFonts.php';
		new BPSMB_SModal\BPSMB_Google_Fonts();

		require_once BPSMB_DIR_PATH . 'includes/LegacyData.php';
		new BPSMB_SModal\BPSMB_Legacy_Data();

		require_once BPSMB_DIR_PATH . 'includes/RestController.php';
		require_once BPSMB_DIR_PATH . 'shortcode/admin-menu.php';
		new BPSMB_SModal\BPSMB_Admin_Menu();

		require_once BPSMB_DIR_PATH . 'includes/admin-menu.php';
		new BPSMB_SModal\BPSMB_Dashboard();
	}

	/**
	 * Adds links beside Deactivate on the Plugins screen.
	 *
	 * @param array $links Links.
	 */
	public function pluginActionLinks( $links ) {
		$links['go_pro']    = sprintf( '<a href="%s" target="_blank" rel="noopener noreferrer">%s</a>', esc_url( 'https://checkout.freemius.com/plugin/35199/plan/57877/' ), esc_html__( 'Go Pro', 'smart-modal' ) );
		$links['dashboard'] = sprintf( '<a href="%s">%s</a>', esc_url( BPSMB_SModal\BPSMB_Dashboard::url() ), esc_html__( 'Dashboard', 'smart-modal' ) );

		return $links;
	}

	/**
	 * Adds links under the description on the Plugins screen.
	 *
	 * @param array  $links Links.
	 * @param string $file  Plugin file.
	 */
	public function pluginRowMeta( $links, $file ) {
		if ( plugin_basename( BPSMB_FILE ) === $file ) {
			$links[] = sprintf( '<a href="%s" target="_blank" rel="noopener noreferrer">%s</a>', esc_url( 'https://wordpress.org/plugins/smart-modal/#faq' ), esc_html__( 'FAQs', 'smart-modal' ) );
		}
		return $links;
	}

	/**
	 * Core prints the saved align value as a class without checking it against block.json.
	 *
	 * @param array $block Parsed block.
	 */
	public function checkAlign( $block ) {
		if ( 'bpsmb/smart-modal-block' === ( $block['blockName'] ?? '' ) && isset( $block['attrs']['align'] )
			&& ! in_array( $block['attrs']['align'], [ '', 'wide', 'full' ], true ) ) {
			unset( $block['attrs']['align'] );
		}
		return $block;
	}

	/**
	 * The copy-shortcode column of the Smart Modal list.
	 */
	public function adminEnqueueScripts() {
		$screen = get_current_screen();

		if ( $screen && 'edit-bpsmb' === $screen->id ) {
			wp_enqueue_style( 'bpsmbAdmin', BPSMB_DIR_URL . 'assets/css/admin.css', [], BPSMB_VERSION );
			wp_enqueue_script( 'bpsmbAdmin', BPSMB_DIR_URL . 'assets/js/admin.js', [ 'wp-i18n' ], BPSMB_VERSION, true );
			wp_set_script_translations( 'bpsmbAdmin', 'smart-modal', BPSMB_DIR_PATH . 'languages' );
		}
	}

	/**
	 * Prints window.bpsmbEditor for the block's settings. The dashboard links are for administrators only: others cannot open it.
	 */
	public function enqueueBlockEditorAssets() {
		$dashboard = current_user_can( 'manage_options' ) ? BPSMB_SModal\BPSMB_Dashboard::url() : '';

		wp_add_inline_script(
			'bpsmb-smart-modal-block-editor-script',
			'window.bpsmbEditor = ' . wp_json_encode(
				[
					'googleFonts' => BPSMB_SModal\BPSMB_Google_Fonts::isOn(),
					'customCSS'   => BPSMB_SModal\BPSMB_Custom_CSS::isAllowedInEditor(),
					'settingsUrl' => $dashboard ? $dashboard . '#/settings' : '',
					'proUrl'      => $dashboard ? $dashboard . '#/feature-comparison' : '',
				]
			) . ';',
			'before'
		);
	}

	/**
	 * Registers on init.
	 */
	public function onInit() {
		register_block_type( BPSMB_DIR_PATH . 'build' );

		wp_set_script_translations( 'bpsmb-smart-modal-block-editor-script', 'smart-modal', BPSMB_DIR_PATH . 'languages' );
		wp_add_inline_script( 'bpsmb-smart-modal-block-view-script', 'window.bpsmbView = ' . wp_json_encode( [ 'googleFonts' => BPSMB_SModal\BPSMB_Google_Fonts::isOn() ] ) . ';', 'before' );

		wp_set_script_translations( 'bpsmb-smart-modal-block-view-script', 'smart-modal', BPSMB_DIR_PATH . 'languages' );
	}
}
