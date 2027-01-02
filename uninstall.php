<?php
/**
 * Runs when Smart Modal is deleted. Modals and blocks are kept.
 */
if ( ! defined( 'WP_UNINSTALL_PLUGIN' ) ) {
	exit;
}

// Another copy of the plugin, in another folder, is active and uses the same settings: keep them. Every copy sets
// BPSMB_DIR_PATH when it runs. Smart Modal Pro may not, but it has bpsmb_fs().
if ( defined( 'BPSMB_DIR_PATH' ) ? basename( BPSMB_DIR_PATH ) !== dirname( WP_UNINSTALL_PLUGIN ) : function_exists( 'bpsmb_fs' ) ) {
	return;
}

// The opt-in data of versions up to 1.4.4. Entries of other plugins stay.
require_once __DIR__ . '/includes/LegacyData.php';
BPSMB_SModal\BPSMB_Legacy_Data::remove();
delete_option( BPSMB_SModal\BPSMB_Legacy_Data::DONE );

delete_option( 'bpsmb_google_fonts' );

// Written by the sale notice of 1.4.1 and 1.4.2.
delete_metadata( 'user', 0, 'bpsmb_bfcm_2026_dismissed', '', true );
