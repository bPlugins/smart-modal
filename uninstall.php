<?php
/**
 * Runs when Smart Modal is deleted. Modals and blocks are kept.
 */
if ( ! defined( 'WP_UNINSTALL_PLUGIN' ) ) {
	exit;
}

// The opt-in data Freemius Lite stored for this plugin. Entries of other plugins stay.
require_once __DIR__ . '/vendor/freemius-lite/inc/Uninstall.php';
fs_lite_uninstall( 'smart-modal' );

delete_option( 'bpsmb_google_fonts' );

// Written by the sale notice of 1.4.1 and 1.4.2.
delete_metadata( 'user', 0, 'bpsmb_bfcm_2026_dismissed', '', true );
