<?php
namespace BPSMB_SModal;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Modals in the REST API: only for users who may edit modals. The block editor needs the routes; visitors get a modal
 * from the page that shows it.
 */
class BPSMB_REST_Controller extends \WP_REST_Posts_Controller {
	/**
	 * Whether the list may be read.
	 *
	 * @param WP_REST_Request $request Request.
	 */
	public function get_items_permissions_check( $request ) {
		return $this->mayRead() ? parent::get_items_permissions_check( $request ) : $this->refuse();
	}

	/**
	 * Whether one modal may be read.
	 *
	 * @param WP_REST_Request $request Request.
	 */
	public function get_item_permissions_check( $request ) {
		return $this->mayRead() ? parent::get_item_permissions_check( $request ) : $this->refuse();
	}

	/**
	 * Whether the user may edit modals.
	 */
	private function mayRead() {
		return current_user_can( get_post_type_object( $this->post_type )->cap->edit_posts );
	}

	/**
	 * The answer for everybody else.
	 */
	private function refuse() {
		return new \WP_Error( 'rest_forbidden', __( 'Sorry, you are not allowed to view modals.', 'smart-modal' ), [ 'status' => rest_authorization_required_code() ] );
	}
}
