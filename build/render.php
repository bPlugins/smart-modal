<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$bpsmb_id       = wp_unique_id( 'bpsmb_smart_modal_block-' );
$bpsmb_defaults = wp_list_pluck(
	array_filter(
		(array) $block->block_type->attributes,
		static function ( $attribute ) {
			return isset( $attribute['default'] );
		}
	),
	'default'
);
$bpsmb_settings = BPSMB_SModal\BPSMB_Attributes::prepare( $attributes, $bpsmb_defaults );

// Stable browser-storage key (frequency cap, show-once). The DOM id above is a
// per-request counter, so a modal from the Smart Modal post type uses its post ID, and a block
// in a page or template uses its settings: the same modal has the same key on every page.
$bpsmb_store_key = ! empty( $GLOBALS['bpsmb_current_modal_id'] ) ? 'bpsmb-modal-' . (int) $GLOBALS['bpsmb_current_modal_id'] : 'bpsmb-block-' . substr( md5( (string) wp_json_encode( $attributes ) ), 0, 12 );
$bpsmb_wrapper   = get_block_wrapper_attributes(
	[
		'id'             => $bpsmb_id,
		'data-store-key' => $bpsmb_store_key,
	]
);
?>
<div <?php echo $bpsmb_wrapper; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- core escapes each attribute. ?>>
	<?php
	// The settings for view.js. A <script> element and not a data attribute: WordPress removes it from the content of
	// authors who may not post unfiltered HTML, so view.js only ever reads settings printed here. toJson() keeps
	// < > & and quotes out of it.
	?>
	<script type="application/json" class="bpsmb-settings"><?php echo BPSMB_SModal\BPSMB_Attributes::toJson( $bpsmb_settings ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- JSON with < > & and quotes escaped. ?></script>
	<?php
	// In "blocks" mode the modal content is authored with InnerBlocks and rendered
	// server-side here. view.js detaches this node and re-parents it into the modal
	// when it opens (moving the real DOM keeps inner-block scripts, e.g. forms, working).
	if ( 'blocks' === ( $bpsmb_settings['contentSource'] ?? 'classic' ) && ! empty( $content ) ) {
		printf( '<div class="bpsmb-inner-blocks-content" style="display:none">%s</div>', $content ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- $content is core-rendered inner block HTML.
	}
	?>
</div>
