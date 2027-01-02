<?php
namespace BPSMB_SModal;

if ( ! defined( 'ABSPATH' ) ) {
	exit;}

/**
 * The modal post type, its list and its shortcode.
 */
class BPSMB_Admin_Menu {

	/**
	 * Post type name.
	 *
	 * @var mixed
	 */
	public $post_type = 'bpsmb';

	/**
	 * Adds the hooks.
	 */
	public function __construct() {
		add_action( 'init', [ $this, 'onInit' ], 20 );
		add_shortcode( 'bpsmb-smart-modal', [ $this, 'onAddShortcode' ], 20 );
		add_filter( 'manage_bpsmb_posts_columns', [ $this, 'manageLPBPostsColumns' ], 10 );
		add_action( 'manage_bpsmb_posts_custom_column', [ $this, 'manageBSBPostsCustomColumns' ], 10, 2 );
		add_action( 'use_block_editor_for_post', [ $this, 'useBlockEditorForPost' ], 999, 2 );
	}

	/**
	 * Registers on init.
	 */
	public function onInit() {
		$menuIcon = "<svg xmlns='http://www.w3.org/2000/svg' width='20px' height='20px' fill='#fff' viewBox='0 0 20 20'><path d='M16 2H7.979C6.88 2 6 2.88 6 3.98V12c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 10H8V4h8v8zM4 10H2v6c0 1.1.9 2 2 2h6v-2H4v-6z' /></svg>";

		register_post_type(
			$this->post_type,
			[
				'labels'				=> [
					'name'			=> __( 'Smart Modal', 'smart-modal' ),
					'singular_name'	=> __( 'Smart Modal', 'smart-modal' ),
					'add_new'		=> __( 'Add New Modal', 'smart-modal' ),
					'add_new_item'	=> __( 'Add New Modal', 'smart-modal' ),
					'edit_item'		=> __( 'Edit', 'smart-modal' ),
					'new_item'		=> __( 'New', 'smart-modal' ),
					'view_item'		=> __( 'View', 'smart-modal' ),
					'item_published' => __( 'Publish Modal', 'smart-modal' ),
					'item_updated'	=> __( 'Update Modal', 'smart-modal' ),
					'item_trashed'  => __( 'Modal trashed', 'smart-modal' ),
					'search_items'	=> __( 'Search', 'smart-modal' ),
					'not_found'		=> __( 'Sorry, we couldn\'t find the modal you are looking for.', 'smart-modal' ),
				],
				'public'				=> false,
				'show_ui'				=> true,
				'show_in_rest'			=> true,
				'rest_controller_class'	=> BPSMB_REST_Controller::class,
				'publicly_queryable'	=> false,
				'exclude_from_search'	=> true,
				'menu_icon'				=> 'data:image/svg+xml;base64,' . base64_encode( $menuIcon ), // phpcs:ignore WordPress.PHP.DiscouragedPHPFunctions.obfuscation_base64_encode -- the menu icon, an SVG data URI.
				'has_archive'			=> false,
				'hierarchical'			=> false,
				'capability_type'		=> 'page',
				'rewrite'				=> [ 'slug' => 'bpsmb' ],
				'supports'				=> [ 'title', 'editor' ],
				'template'				=> [ [ 'bpsmb/smart-modal-block' ] ],
			]
		); // Register Post Type
	}

	/**
	 * Renders the shortcode if the visitor may see the modal.
	 *
	 * @param array|string $atts Shortcode attributes.
	 */
	public function onAddShortcode( $atts ) {
		$atts = shortcode_atts( [ 'id' => 0 ], $atts, 'bpsmb-smart-modal' );
		$post_id = absint( $atts['id'] );
		if ( ! $post_id ) {
			return '';
		}
		$post = get_post( $post_id );
		if ( ! $post || $this->post_type !== $post->post_type ) {
			return '';
		}
		if ( post_password_required( $post ) ) {
			return get_the_password_form( $post );
		}
		switch ( $post->post_status ) {
			case 'publish':
				return $this->displayContent( $post );
			case 'private':
				if ( current_user_can( 'read_post', $post_id ) ) {
					return $this->displayContent( $post );
				}
				return '';
			case 'draft':
			case 'pending':
			case 'future':
				if ( current_user_can( 'edit_post', $post_id ) ) {
					return $this->displayContent( $post );
				}
				return '';
			default:
				return '';
		}
	}

	/**
	 * Renders the blocks of a modal.
	 *
	 * @param WP_Post $post Post.
	 */
	public function displayContent( $post ) {
		// A modal that holds its own shortcode stops here.
		static $open = [];
		if ( isset( $open[ $post->ID ] ) ) {
			return '';
		}
		$open[ $post->ID ] = true;

		// Lets render.php give this modal a stable browser-storage key (its post ID).
		$previous = isset( $GLOBALS['bpsmb_current_modal_id'] ) ? $GLOBALS['bpsmb_current_modal_id'] : 0;
		$GLOBALS['bpsmb_current_modal_id'] = (int) $post->ID;
		BPSMB_Custom_CSS::push( $post->ID );

		// Embeds and shortcodes, in the order WordPress runs them for a post.
		$embed  = $GLOBALS['wp_embed'];
		$blocks = parse_blocks( $embed->autoembed( $embed->run_shortcode( $post->post_content ) ) );
		$output = '';
		foreach ( $blocks as $block ) {
			if ( ! empty( $block['blockName'] ) ) {
				$output .= render_block( $block );
			}
		}
		$output = do_shortcode( shortcode_unautop( $output ) );

		unset( $open[ $post->ID ] );
		BPSMB_Custom_CSS::pop();
		$GLOBALS['bpsmb_current_modal_id'] = $previous;
		return $output;
	}

	/**
	 * Adds the Shortcode column.
	 *
	 * @param array $defaults Default values.
	 */
	public function manageLPBPostsColumns( $defaults ) {
		unset( $defaults['date'] );
		$defaults['shortcode'] = esc_html__( 'Shortcode', 'smart-modal' );
		$defaults['date'] = esc_html__( 'Date', 'smart-modal' );
		return $defaults;
	}

	/**
	 * Prints the shortcode to copy.
	 *
	 * @param string $column_name Column.
	 * @param int    $post_ID     Post ID.
	 */
	public function manageBSBPostsCustomColumns( $column_name, $post_ID ) {
		if ( 'shortcode' === $column_name ) {
			printf(
				'<div class="bpsmbFrontShortcode" id="bpsmbFrontShortcode-%1$d">
					<input readonly value="%2$s" onclick="bpsmbHandleShortcode(%1$d)">
					<span class="bpsmbTooltip">%3$s</span>
				</div>',
				absint( $post_ID ),
				esc_attr( '[bpsmb-smart-modal id=' . absint( $post_ID ) . ']' ),
				esc_html__( 'Copy To Clipboard', 'smart-modal' )
			);
		}
	}

	/**
	 * Keeps modals in the block editor.
	 *
	 * @param bool    $use_editor  Whether to use the block editor.
	 * @param WP_Post $post Post.
	 */
	public function useBlockEditorForPost( $use_editor, $post ) {
		if ( $this->post_type === $post->post_type ) {
			return true;
		}
		return $use_editor;
	}
}
