import { getTypoCSS, getColorsCSS, getMultiShadowCSS, getBorderBoxCSS } from '../../../../bpl-tools/utils/getCSS'
import { sanitizeCSSValue as css } from '../../../../bpl-tools/utils/common';

// Always top, right, bottom, left: a side that was cleared and set again is saved last.
const box = value => {
	const sides = ['top', 'right', 'bottom', 'left'].map(side => value?.[side] || '');
	return sides.some(Boolean) ? css(sides.map(side => side || '0').join(' ')) : '';
};
const num = (value, fallback = 0) => Number.isFinite(parseFloat(value)) ? parseFloat(value) : fallback;

// Class names up to 1.4.2 had no prefix. Custom CSS saved then still names them, so each one matches the new name too.
const OLD_CLASSES = /\.(btn(?:Text|Icon|Image|Link)?|title|desc|modal_area|closeIcon|isVisible)(?![\w-])/g;
const withNewClasses = customCSS => 'string' === typeof customCSS ?
	customCSS.replace(/[^{};]+(?={)/g, selector => selector.replace(OLD_CLASSES, ':is(.$1, .bpsmb-$1)')) : '';

const Style = ({ attributes, EleId, allowCustomCSS = true }) => {

	const { button = {}, modal = {}, title, closeIcon, advanced, layout = {} } = attributes;
	const { typo, colors, hoverColors, padding, radius, shadow, hShadow, borders, isFullWidth, align, type: btnType } = button;
	const mainEle = `#${EleId}`;
	const { width, maxHeight, zIndex } = modal;
	const { desktop, tablet, mobile } = width || {};
	const maxH = maxHeight || {};

	// Display mode + size preset resolve the modal box dimensions. Defaults
	// (mode "modal", preset "custom") reproduce the original behaviour exactly.
	const displayMode = layout?.displayMode || 'modal';
	const sizeMap = { small: '400px', medium: '600px', large: '800px' };
	const preset = layout?.sizePreset;
	const isModalMode = 'modal' === displayMode;
	const isResponsiveBox = isModalMode || 'slidein' === displayMode;

	let boxWidth = (isModalMode && preset && sizeMap[preset]) ? sizeMap[preset] : desktop;
	let boxMaxH = maxH?.desktop || '90vh';
	let boxRadius = `${num(modal?.radius)}px`;
	if ('bar' === displayMode) { boxWidth = '100%'; boxRadius = '0'; }
	if ('fullscreen' === displayMode) { boxWidth = '100%'; boxMaxH = '100vh'; boxRadius = '0'; }

	const isFloatless = 'slidein' === displayMode || 'bar' === displayMode;

	const isLink = 'link' === btnType;
	const isImage = 'image' === btnType;
	const isPlainBtn = !isLink && !isImage;

	const layer = num(zIndex) || 9999;
	const btnSl = `${mainEle} .bpsmb_modal_plugin .bpsmb_button_area .bpsmb-btn`;
	const areaSl = `${mainEle} .bpsmb_modal_plugin .bpsmb-modal_area`;

	return <style dangerouslySetInnerHTML={{
		__html: `

		${getTypoCSS('', title?.typo)?.googleFontLink}
		${getTypoCSS('', typo)?.googleFontLink}

		${!title?.hide ? getTypoCSS(`${areaSl} .bpsmb-title`, title?.typo)?.styles : ''}
		${!isImage ? getTypoCSS(btnSl, typo)?.styles : ''}

		${mainEle} .bpsmb_modal_plugin .bpsmb_button_area {
			text-align:${css(align)};
		}

		${btnSl} {
			${isLink ? `color:${css(colors?.color)};text-decoration:underline;background:none;` : isImage ? '' : getColorsCSS(colors)};
			${!isImage ? `padding:${box(padding)};` : ''}
			${isPlainBtn ? `border-radius:${num(radius)}px;` : ''}
			${isPlainBtn ? `box-shadow: ${getMultiShadowCSS(shadow)};` : ''}
			${isPlainBtn ? getBorderBoxCSS(borders) : ''}
			width:${isFullWidth && isPlainBtn ? '100%' : 'auto'};
		}

		${btnSl}:hover {
			${isPlainBtn ? `box-shadow: ${getMultiShadowCSS(hShadow)};` : ''}
			${isLink ? `color:${css(hoverColors?.color || colors?.color)};` : isImage ? '' : `${hoverColors?.color ? `color:${css(hoverColors.color)};` : ''}${hoverColors?.bg ? `background:${css(hoverColors.bg)};` : ''}`}
		}

		${mainEle} .bpsmb_modal_plugin .bpsmb_modal_main_area {
			background:${isFloatless ? 'transparent' : css(modal?.outSColor)};
			${isFloatless ? 'pointer-events:none;' : ''}
			z-index:${layer};
		}

		${areaSl} {
			pointer-events:auto;
		}

		${areaSl} {
			width: ${css(boxWidth)};
			max-height: ${css(boxMaxH)};
			overflow-y: auto;
			${getBorderBoxCSS(modal?.borders)};
			border-radius:${boxRadius};
			padding:${box(modal?.padding)};
			background:${css(modal?.inSColor)};
			z-index:${layer + 1};
		}

		${areaSl} .bpsmb-closeIcon svg {
			width:${num(closeIcon?.size) || 20}px;
			height:${num(closeIcon?.size) || 20}px;
			fill:${css(closeIcon?.color)};
		}

		${areaSl} .bpsmb-closeIcon svg:hover {
			fill:${css(closeIcon?.hColor)};
		}

		${areaSl} .bpsmb-title {
			color:${css(title?.color)};
		}

		${areaSl} .bpsmb-desc {
			margin-top:${title?.hide ? 0 : num(title?.spacing, 10)}px;
		}

		${isResponsiveBox ? `
		@media (max-width: 768px) {
			${areaSl} {
				width: ${css(tablet)};
				max-height: ${css(maxH?.tablet || '90vh')};
			}
		}

		@media (max-width: 576px) {
			${areaSl} {
				width: ${css(mobile)};
				max-height: ${css(maxH?.mobile || '90vh')};
			}
		}` : ''}

		${allowCustomCSS ? withNewClasses(advanced?.customCSS) : ''}

	`}} />;
}
export default Style;
