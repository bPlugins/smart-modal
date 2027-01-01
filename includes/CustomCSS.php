<?php
namespace BPSMB_SModal;

if ( ! defined( 'ABSPATH' ) ) {
	exit; }

/**
 * Decides whether a block's Custom CSS is printed.
 *
 * Custom CSS can restyle the whole page and load files from other sites, so it is printed only when the author of
 * the content that holds the block may post unfiltered HTML. The saved value is never changed.
 *
 * The innermost content being rendered is kept on a stack: a post (the_content), a synced pattern, or a modal shown
 * by the shortcode. Templates, template parts and widgets are not on it: editing those needs edit_theme_options.
 */
class BPSMB_Custom_CSS {
	/**
	 * Post IDs, innermost last.
	 *
	 * @var array
	 */
	private static $sources = [];

	/**
	 * Adds the hooks.
	 */
	public function __construct() {
		add_filter( 'the_content', [ $this, 'enterContent' ], 1 );
		add_filter( 'the_content', [ $this, 'leaveContent' ], PHP_INT_MAX );
		add_filter( 'render_block_data', [ $this, 'enterPattern' ], PHP_INT_MAX );
		add_filter( 'render_block_core/block', [ $this, 'leaveContent' ], PHP_INT_MAX );
	}

	/**
	 * Marks a post as the content being rendered.
	 *
	 * @param int $post_id Post ID.
	 */
	public static function push( $post_id ) {
		self::$sources[] = (int) $post_id;
	}

	/**
	 * Goes back to the content around it.
	 */
	public static function pop() {
		array_pop( self::$sources );
	}

	/**
	 * Marks the post whose content starts.
	 *
	 * @param string $content Post content.
	 */
	public function enterContent( $content ) {
		self::push( get_the_ID() );
		return $content;
	}

	/**
	 * Unmarks the content that ended.
	 *
	 * @param string $content Post content.
	 */
	public function leaveContent( $content ) {
		self::pop();
		return $content;
	}

	/**
	 * Marks a synced pattern that starts.
	 *
	 * @param array $block Parsed block.
	 */
	public function enterPattern( $block ) {
		if ( is_array( $block ) && 'core/block' === ( $block['blockName'] ?? '' ) ) {
			$ref = $block['attrs']['ref'] ?? 0;
			self::push( is_scalar( $ref ) ? $ref : 0 );
		}
		return $block;
	}

	/**
	 * Whether the block being rendered may print its Custom CSS.
	 */
	public static function isAllowed() {
		if ( self::$sources ) {
			return self::authorMayUseCSS( end( self::$sources ) );
		}

		$is_template = ! empty( $GLOBALS['_wp_current_template_id'] ) || doing_filter( 'widget_block_content' ) || doing_filter( 'widget_text' );

		return $is_template || self::authorMayUseCSS( get_the_ID() );
	}

	/**
	 * The same rule for the editor preview, so opening another author's post does not apply CSS visitors never get.
	 */
	public static function isAllowedInEditor() {
		$post = get_post();

		return $post ? self::authorMayUseCSS( $post->ID ) : current_user_can( 'edit_theme_options' );
	}

	/**
	 * Whether the author of a post may use unfiltered HTML.
	 *
	 * @param int $post_id Post ID.
	 */
	private static function authorMayUseCSS( $post_id ) {
		$post = $post_id ? get_post( $post_id ) : null;

		return $post && user_can( (int) $post->post_author, 'unfiltered_html' );
	}
}
