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

// The opt-in data Freemius Lite stored for this plugin. Entries of other plugins stay.
require_once __DIR__ . '/vendor/freemius-lite/inc/Uninstall.php';
fs_lite_uninstall( 'smart-modal' );

delete_option( 'bpsmb_google_fonts' );

// Written by the sale notice of 1.4.1 and 1.4.2.
delete_metadata( 'user', 0, 'bpsmb_bfcm_2026_dismissed', '', true );
