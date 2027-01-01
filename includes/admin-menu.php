<?php
namespace BPSMB_SModal;

if ( ! defined( 'ABSPATH' ) ) {
	exit; }

/**
 * The dashboard page.
 */
class BPSMB_Dashboard {
	/**
	 * Hook suffix of the dashboard page.
	 *
	 * @var mixed
	 */
	private $hook = '';

	/**
	 * Adds the hooks.
	 */
	public function __construct() {
		add_action( 'admin_enqueue_scripts', [ $this, 'adminEnqueueScripts' ] );
		add_action( 'admin_menu', [ $this, 'adminMenu' ] );
	}

	/**
	 * A URL with an allowed protocol.
	 */
	public static function url() {
		return admin_url( 'edit.php?post_type=bpsmb&page=smart-modal' );
	}

	/**
	 * Loads admin assets on the screens that use them.
	 *
	 * @param string $hook Hook suffix of the screen.
	 */
	public function adminEnqueueScripts( $hook ) {
		if ( ! $this->hook || $this->hook !== $hook ) {
			return;
		}

		$asset_file = BPSMB_DIR_PATH . 'build/admin-dashboard.asset.php';
		$asset      = file_exists( $asset_file ) ? require $asset_file : [
			'dependencies' => [],
			'version' => BPSMB_VERSION,
		];

		wp_enqueue_style( 'bpsmb-admin-dashboard', BPSMB_DIR_URL . 'build/admin-dashboard.css', [], $asset['version'] );
		wp_enqueue_script( 'bpsmb-admin-dashboard', BPSMB_DIR_URL . 'build/admin-dashboard.js', $asset['dependencies'], $asset['version'], true );
		wp_set_script_translations( 'bpsmb-admin-dashboard', 'smart-modal', BPSMB_DIR_PATH . 'languages' );
	}

	/**
	 * Adds the Dashboard page.
	 */
	public function adminMenu() {
		$this->hook = (string) add_submenu_page(
			'edit.php?post_type=bpsmb',
			__( 'Dashboard', 'smart-modal' ),
			__( 'Dashboard', 'smart-modal' ),
			'manage_options',
			'smart-modal',
			[ $this, 'dashboardPage' ]
		);
	}

	/**
	 * Prints the element the dashboard renders in.
	 */
	public function dashboardPage() {
		$info = [
			'version'     => BPSMB_VERSION,
			'adminUrl'    => admin_url(),
			'imagesUrl'   => BPSMB_DIR_URL . 'assets/images/',
			'googleFonts' => BPSMB_Google_Fonts::isOn(),
		];
		?>
		<div id="bpsmbDashboard" data-info="<?php echo esc_attr( wp_json_encode( $info ) ); ?>"></div>
		<?php
	}
}
