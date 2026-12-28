<?php
if ( ! defined( 'ABSPATH' ) ) exit;
$id = wp_unique_id( 'bpsmb_smart_modal_block-' );

// Description is authored via TinyMCE and rendered client-side with innerHTML;
// sanitize it the same way WP sanitizes post content for users without unfiltered_html.
if ( isset( $attributes['content']['desc'] ) ) {
    $attributes['content']['desc'] = wp_kses_post( $attributes['content']['desc'] );
}

// Custom CSS is free text injected into a raw <style> tag client-side; strip anything
// that could break out of the style context or smuggle a script/import.
if ( isset( $attributes['advanced']['customCSS'] ) ) {
    $css = wp_strip_all_tags( (string) $attributes['advanced']['customCSS'] );
    $css = preg_replace( '/@import\b|expression\s*\(|javascript\s*:/i', '', $css );
    $attributes['advanced']['customCSS'] = $css;
}
// Pro-only settings are ignored in the free build so they can never take effect
// there. Existing free features are untouched. In the premium build nothing is
// clamped (bpsmb_is_premium() is true).
if ( ! ( function_exists( 'bpsmb_is_premium' ) && bpsmb_is_premium() ) ) {
    if ( isset( $attributes['trigger'] ) && is_array( $attributes['trigger'] ) ) {
        $attributes['trigger']['combine'] = [];
    }
    if ( isset( $attributes['closeIcon'] ) && is_array( $attributes['closeIcon'] ) ) {
        $attributes['closeIcon']['position'] = 'tr';
        $attributes['closeIcon']['outside']  = false;
        $attributes['closeIcon']['source']   = 'default';
    }
    if ( isset( $attributes['countdown'] ) && is_array( $attributes['countdown'] ) ) {
        $attributes['countdown']['enable'] = false;
    }
}

// Stable browser-storage key (frequency cap, show-once). The DOM id above is a
// per-request counter, so a modal from the Smart Modal post type uses its post ID.
$store_key = ! empty( $GLOBALS['bpsmb_current_modal_id'] ) ? 'bpsmb-modal-' . (int) $GLOBALS['bpsmb_current_modal_id'] : $id;

$content_source = isset( $attributes['contentSource'] ) ? $attributes['contentSource'] : 'classic';
?>
<div
    <?php echo wp_kses_post( get_block_wrapper_attributes() ); ?>
    id="<?php echo esc_attr( $id ); ?>"
    data-store-key="<?php echo esc_attr( $store_key ); ?>"
    data-attributes="<?php echo esc_attr( wp_json_encode( $attributes ) ); ?>">
    <?php
    // In "blocks" mode the modal content is authored with InnerBlocks and rendered
    // server-side here. view.js detaches this node and re-parents it into the modal
    // when it opens (moving the real DOM keeps inner-block scripts, e.g. forms, working).
    if ( 'blocks' === $content_source && ! empty( $content ) ) {
        printf( '<div class="bpsmb-inner-blocks-content" style="display:none">%s</div>', $content ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- $content is core-rendered inner block HTML.
    }
    ?>
</div>
