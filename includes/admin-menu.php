<?php
namespace BPSMB_SModal;

if ( !defined( 'ABSPATH' ) ) { exit; }

if ( !class_exists( __NAMESPACE__ . '\BPSMB_Dashboard' ) ) {

	class BPSMB_Dashboard {

		public function __construct() {
			add_action( 'admin_enqueue_scripts', [ $this, 'adminEnqueueScripts' ] );
			add_action( 'admin_menu', [ $this, 'adminMenu' ] );
		}

		public function adminEnqueueScripts( $hook ) {
			if ( false !== strpos( $hook, 'smart-modal' ) ) {
				$asset_file = BPSMB_DIR_PATH . 'build/admin-dashboard.asset.php';
				$asset      = file_exists( $asset_file ) ? require $asset_file : [ 'dependencies' => [], 'version' => BPSMB_VERSION ];

				wp_enqueue_style( 'bpsmb-admin-dashboard', BPSMB_DIR_URL . 'build/admin-dashboard.css', [], BPSMB_VERSION );
				wp_enqueue_script( 'bpsmb-admin-dashboard', BPSMB_DIR_URL . 'build/admin-dashboard.js', $asset['dependencies'], BPSMB_VERSION, true );
				wp_set_script_translations( 'bpsmb-admin-dashboard', 'smart-modal', BPSMB_DIR_PATH . 'languages' );
			}
		}

		public function adminMenu() {
			add_submenu_page(
				'edit.php?post_type=bpsmb',
				__( 'Dashboard', 'smart-modal' ),
				__( 'Dashboard', 'smart-modal' ),
				'manage_options',
				'smart-modal',
				[ $this, 'dashboardPage' ]
			);
		}

		public function dashboardPage() {
			$is_premium = function_exists( 'bpsmb_fs' ) && bpsmb_fs()->is_premium();
			?>
			<div
				id='bpsmbDashboard'
				data-info='<?php echo esc_attr( wp_json_encode( [
					'version'   => BPSMB_VERSION,
					'adminUrl'  => admin_url(),
					'isPremium' => (bool) $is_premium,
					'hasPro'    => (bool) $is_premium,
				] ) ); ?>'
			></div>
			<?php
		}
	}
}
