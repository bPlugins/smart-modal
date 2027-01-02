<?php
namespace BPSMB_SModal;

if ( ! defined( 'ABSPATH' ) ) {
	exit; }

/**
 * Checks the block's saved settings before render.php hands them to the view script.
 *
 * Every role that can edit a post can save any value, so each one is checked against what its control can produce.
 * A wrong value is replaced with the block.json default. A missing one stays missing, so a block saved by an older
 * version renders as it did. Only the settings listed here reach the page: those of Smart Modal Pro do not.
 * The saved post is never changed.
 */
class BPSMB_Attributes {
	const COLOR_FUNCTION = '(?:rgb|hsl)a?|hwb|lab|lch|oklab|oklch|color|color-mix|light-dark|var|calc';
	const LENGTH_UNIT    = 'px|em|rem|%|vh|vw|vmin|vmax|svh|lvh|dvh|svw|lvw|dvw|vi|vb|ch|ex|pt|pc|cm|mm|in';

	/**
	 * The block's settings, checked and ready to print.
	 *
	 * @param array $attributes The block's attributes.
	 * @param array $defaults   The block.json defaults, by attribute name.
	 */
	public static function prepare( $attributes, $defaults ) {
		$clean = self::fields( is_array( $attributes ) ? $attributes : [], self::schema(), $defaults );

		if ( isset( $clean['advanced']['customCSS'] ) && ! BPSMB_Custom_CSS::isAllowed() ) {
			$clean['advanced']['customCSS'] = '';
		}

		// The block.json texts are English. They are translated here as long as nobody changed them.
		$texts = [
			'btnText' => __( 'Open Modal', 'smart-modal' ),
			'title'   => __( 'Modal Title', 'smart-modal' ),
		];
		foreach ( $texts as $key => $text ) {
			if ( isset( $clean['content'][ $key ], $defaults['content'][ $key ] ) && $clean['content'][ $key ] === $defaults['content'][ $key ] ) {
				$clean['content'][ $key ] = $text;
			}
		}

		return $clean;
	}

	/**
	 * JSON for a <script> element in the content. < > & and quotes are written as \uXXXX, and so is a [ inside a text:
	 * the_content runs do_shortcode() after the blocks, which would otherwise replace a [shortcode] in the JSON.
	 *
	 * @param array $settings Checked settings.
	 */
	public static function toJson( $settings ) {
		$bracket = "\u{E05B}"; // A private-use character, written by wp_json_encode() as \ue05b.
		array_walk_recursive(
			$settings,
			static function ( &$value ) use ( $bracket ) {
				if ( is_string( $value ) ) {
					$value = str_replace( '[', $bracket, str_replace( $bracket, '', $value ) );
				}
			}
		);
		$json = wp_json_encode( $settings, JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT );

		return preg_replace( '/(?<!\\\\)((?:\\\\\\\\)*)\\\\ue05b/', '$1\\\\u005b', (string) $json );
	}

	/**
	 * The settings that may be printed and the check each one gets.
	 */
	private static function schema() {
		$box    = [
			'top'    => 'length',
			'right'  => 'length',
			'bottom' => 'length',
			'left'   => 'length',
		];
		$device = [
			'desktop' => 'length',
			'tablet'  => 'length',
			'mobile'  => 'length',
		];
		$typo   = [
			'fontFamily'     => 'font',
			'fontCategory'   => 'keyword',
			'fontVariant'    => 'keyword',
			'fontWeight'     => 'keyword',
			'isUploadFont'   => 'bool',
			'fontSize'       => 'font_size',
			'fontStyle'      => 'keyword',
			'textTransform'  => 'keyword',
			'textDecoration' => 'keyword',
			'lineHeight'     => 'length',
			'letterSpace'    => 'length',
		];

		return [
			'align'         => [ '', 'wide', 'full' ],
			'contentSource' => [ 'classic', 'blocks' ],
			'content'       => [
				'btnText'       => 'text',
				'title'         => 'text',
				'desc'          => 'html',
				'secondaryText' => 'text',
			],
			'button'        => [
				'type'        => [ 'button', 'link', 'image' ],
				'isFullWidth' => 'bool',
				'align'       => [ 'left', 'center', 'right' ],
				'image'       => [
					'url' => 'url',
					'alt' => 'text',
				],
				'hoverColors' => [
					'color' => 'color',
					'bg'    => 'color',
				],
				'icon'        => [
					'enable'   => 'bool',
					'position' => [ 'left', 'right' ],
					'name'     => [ 'arrow', 'external', 'plus' ],
				],
				'typo'        => $typo,
				'colors'      => [
					'color'    => 'color',
					'bgType'   => [ 'solid', 'gradient' ],
					'bg'       => 'color',
					'gradient' => 'gradient',
				],
				'padding'     => $box,
				'radius'      => 'number',
				'shadow'      => 'shadows',
				'hShadow'     => 'shadows',
				'borders'     => 'borders',
			],
			'modal'         => [
				'width'     => $device,
				'maxHeight' => $device,
				'position'  => [ 'center', 'top', 'bottom' ],
				'zIndex'    => 'integer',
				'borders'   => 'borders',
				'radius'    => 'number',
				'padding'   => $box,
				'outSColor' => 'color',
				'inSColor'  => 'color',
			],
			'closeIcon'     => [
				'show'   => 'bool',
				'size'   => 'number',
				'color'  => 'color',
				'hColor' => 'color',
			],
			'title'         => [
				'tag'     => [ 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'div', 'span' ],
				'hide'    => 'bool',
				'spacing' => 'number',
				'typo'    => $typo,
				'color'   => 'color',
			],
			'trigger'       => [
				'type'          => [ 'click', 'load', 'delay', 'scroll', 'exit', 'inactivity', 'inview', 'selector', 'pageCount', 'siteTime' ],
				'delay'         => 'number',
				'showOnce'      => 'bool',
				'hideTriggerEl' => 'bool',
				'hashId'        => 'text',
				'scrollDepth'   => 'number',
				'idleSec'       => 'number',
				'viewSelector'  => 'text',
				'clickSelector' => 'text',
				'pageCount'     => 'number',
				'siteTimeSec'   => 'number',
			],
			'advanced'      => [
				'animationType'     => [ 'none', 'fade', 'slideUp', 'slideDown', 'slideLeft', 'slideRight', 'zoom', 'bounce', 'flip' ],
				'animationDuration' => 'number',
				'closeOnOverlay'    => 'bool',
				'closeOnEsc'        => 'bool',
				'autoCloseSec'      => 'number',
				'showCountdown'     => 'bool',
				'customCSS'         => 'css',
			],
			'displayRules'  => [
				'capEnable'    => 'bool',
				'capCount'     => 'number',
				'capDays'      => 'number',
				'visitor'      => [ 'all', 'new', 'returning' ],
				'devices'      => [
					'desktop' => 'bool',
					'tablet'  => 'bool',
					'mobile'  => 'bool',
				],
				'schedule'     => [
					'enable' => 'bool',
					'start'  => 'text',
					'end'    => 'text',
				],
				'urlParam'     => 'text',
				'urlParamMode' => [ 'show', 'hide' ],
			],
			'layout'        => [
				'displayMode'   => [ 'modal', 'slidein', 'bar', 'fullscreen' ],
				'slideCorner'   => [ 'br', 'bl', 'tr', 'tl' ],
				'barPosition'   => [ 'top', 'bottom' ],
				'sizePreset'    => [ 'custom', 'small', 'medium', 'large' ],
				'overlayBlur'   => 'number',
				'floatEnable'   => 'bool',
				'floatPosition' => [ 'br', 'bl', 'tr', 'tl' ],
			],
		];
	}

	/**
	 * A rule is a list of allowed values, a check's name, or a group of rules by key.
	 *
	 * @param array $values   Saved values.
	 * @param array $rules    Checks by key.
	 * @param array $defaults Default values.
	 */
	private static function fields( $values, $rules, $defaults ) {
		$clean = [];

		foreach ( $values as $key => $value ) {
			if ( ! isset( $rules[ $key ] ) ) {
				continue;
			}
			if ( null === $value ) {
				$clean[ $key ] = null;
				continue;
			}

			$rule    = $rules[ $key ];
			$default = is_array( $defaults ) && isset( $defaults[ $key ] ) ? $defaults[ $key ] : null;

			if ( is_array( $rule ) && ! isset( $rule[0] ) ) {
				$result = is_array( $value ) ? self::fields( $value, $rule, $default ) : null;
			} elseif ( is_array( $rule ) ) {
				$result = in_array( $value, $rule, true ) ? $value : null;
			} else {
				$result = self::{ $rule }( $value );
			}

			$result = null === $result ? $default : $result;
			if ( null !== $result ) {
				$clean[ $key ] = $result;
			}
		}

		return $clean;
	}

	/*
	 * The checks. Each returns the value to use, or null when it is not valid.
	 */

	/**
	 * Plain text, shown as text. WordPress saves & < > as entities for authors without unfiltered_html: one level is decoded.
	 *
	 * @param mixed $value Saved value.
	 */
	private static function text( $value ) {
		return is_scalar( $value ) ? html_entity_decode( (string) $value, ENT_QUOTES | ENT_HTML5, 'UTF-8' ) : null;
	}

	/**
	 * HTML allowed in post content.
	 *
	 * @param mixed $value Saved value.
	 */
	private static function html( $value ) {
		return is_string( $value ) ? wp_kses_post( $value ) : null;
	}

	/**
	 * A URL with an allowed protocol.
	 *
	 * @param mixed $value Saved value.
	 */
	private static function url( $value ) {
		return is_string( $value ) ? esc_url_raw( self::text( $value ) ) : null;
	}

	/**
	 * A true or false value.
	 *
	 * @param mixed $value Saved value.
	 */
	private static function bool( $value ) {
		return is_scalar( $value ) ? rest_sanitize_boolean( $value ) : null;
	}

	/**
	 * A number.
	 *
	 * @param mixed $value Saved value.
	 */
	private static function number( $value ) {
		return is_numeric( $value ) && is_finite( $value + 0 ) ? $value + 0 : ( '' === $value ? '' : null );
	}

	/**
	 * A whole number.
	 *
	 * @param mixed $value Saved value.
	 */
	private static function integer( $value ) {
		return is_numeric( $value ) ? absint( $value ) : null;
	}

	/**
	 * One of a list of words.
	 *
	 * @param mixed $value Saved value.
	 */
	private static function keyword( $value ) {
		return is_int( $value ) || ( is_string( $value ) && preg_match( '/^[a-z0-9 -]*$/iD', $value ) ) ? $value : null;
	}

	/**
	 * A font family name.
	 *
	 * @param mixed $value Saved value.
	 */
	private static function font( $value ) {
		return is_string( $value ) && preg_match( '/^[\p{L}\p{N} _-]*$/uD', $value ) ? $value : null;
	}

	/**
	 * A CSS color.
	 *
	 * @param mixed $value Saved value.
	 */
	private static function color( $value ) {
		if ( ! is_string( $value ) ) {
			return null;
		}
		$value = trim( $value );

		return preg_match( '/^(?:|#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})|[a-z]+)$/iD', $value )
			|| self::isFunction( $value, self::COLOR_FUNCTION, self::COLOR_FUNCTION ) ? $value : null;
	}

	/**
	 * A CSS gradient.
	 *
	 * @param mixed $value Saved value.
	 */
	private static function gradient( $value ) {
		if ( ! is_string( $value ) ) {
			return null;
		}
		$value = trim( $value );

		return '' === $value || self::isFunction( $value, '(?:repeating-)?(?:linear|radial|conic)-gradient|var', self::COLOR_FUNCTION ) ? $value : null;
	}

	/**
	 * A CSS length.
	 *
	 * @param mixed $value Saved value.
	 */
	private static function length( $value ) {
		if ( is_int( $value ) || is_float( $value ) ) {
			return $value;
		}
		if ( ! is_string( $value ) ) {
			return null;
		}
		$value = trim( $value );

		return preg_match( '/^(?:|[+-]?(?:\d+\.?\d*|\.\d+)(?:' . self::LENGTH_UNIT . ')?|auto|none|normal|inherit|initial|unset|(?:min|max|fit)-content)$/iD', $value )
			|| self::isFunction( $value, 'calc|min|max|clamp|var', 'calc|min|max|clamp|var' ) ? $value : null;
	}

	/**
	 * A size for every device, or (older blocks) one size.
	 *
	 * @param mixed $value Saved value.
	 */
	private static function font_size( $value ) {
		if ( ! is_array( $value ) ) {
			return self::length( $value );
		}

		return self::fields(
			$value,
			[
				'desktop' => 'length',
				'tablet'  => 'length',
				'mobile'  => 'length',
			],
			[]
		);
	}

	/**
	 * A list of box shadows.
	 *
	 * @param mixed $value Saved value.
	 */
	private static function shadows( $value ) {
		if ( ! is_array( $value ) ) {
			return null;
		}

		$rules = [
			'hOffset' => 'length',
			'vOffset' => 'length',
			'blur'    => 'length',
			'spreed'  => 'length',
			'color'   => 'color',
			'isInset' => 'bool',
		];
		$clean = [];
		foreach ( $value as $shadow ) {
			if ( is_array( $shadow ) ) {
				$clean[] = self::fields( $shadow, $rules, [] );
			}
		}

		return $clean;
	}

	/**
	 * One border for all sides, or one for each.
	 *
	 * @param mixed $value Saved value.
	 */
	private static function borders( $value ) {
		if ( ! is_array( $value ) ) {
			return null;
		}

		$border = [
			'color' => 'color',
			'style' => [ 'none', 'hidden', 'solid', 'dashed', 'dotted', 'double', 'groove', 'ridge', 'inset', 'outset' ],
			'width' => 'length',
		];

		return self::fields(
			$value,
			$border + [
				'top'    => $border,
				'right'  => $border,
				'bottom' => $border,
				'left'   => $border,
			],
			[]
		);
	}

	/**
	 * Custom CSS, kept inside its <style> tag. Who may use it at all is decided in BPSMB_Custom_CSS.
	 *
	 * @param mixed $value Saved value.
	 */
	private static function css( $value ) {
		if ( ! is_string( $value ) ) {
			return null;
		}

		$css = preg_replace( '/@import\b|expression\s*\(|javascript\s*:/i', '', self::text( $value ) );

		// The < of a tag goes last, so nothing can end the <style> element. The < of "width <= 600px" stays.
		return preg_replace( '#<+(?=[a-z/!?])#i', ' ', (string) $css );
	}

	/**
	 * Whether a value is one CSS function with balanced brackets that holds only numbers, names and the nested
	 * functions given: no quotes, url(), escapes, comments, or anything that ends the declaration.
	 *
	 * @param mixed $value  Saved value.
	 * @param mixed $outer  Outer value.
	 * @param mixed $nested Nested value.
	 */
	private static function isFunction( $value, $outer, $nested ) {
		if ( ! preg_match( '/^(?:' . $outer . ')(\((?:[^()]++|(?1))*+\))$/iD', $value ) || ! preg_match( '/^[\w\s.,#%()+*\/-]+$/D', $value ) || false !== strpos( $value, '/*' ) ) {
			return false;
		}

		preg_match_all( '/([\w-]*)\s*\(/', substr( $value, strpos( $value, '(' ) + 1 ), $names );
		foreach ( $names[1] as $name ) {
			if ( '' !== $name && ! preg_match( '/^(?:' . $nested . ')$/iD', $name ) ) {
				return false;
			}
		}

		return true;
	}
}
