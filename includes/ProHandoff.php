<?php
namespace BPSMB_SModal;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * What bpsmb_fs() returns in this plugin. See smart-modal.php.
 */
class BPSMB_Pro_Handoff {
	/**
	 * Called by Smart Modal Pro when it is activated while this plugin is active. Both stay active, so there is nothing to do.
	 */
	public function set_basename() {}
}
