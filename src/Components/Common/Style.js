
import { getTypoCSS, getColorsCSS, getMultiShadowCSS, getBorderBoxCSS } from '../../../../bpl-tools/utils/getCSS'
import { getBoxValue } from '../../../../bpl-tools/utils/functions';

const Style = ({ attributes, EleId }) => {

	const { button, modal, title, closeIcon, advanced, layout = {} } = attributes;
	const { typo, colors, hoverColors, padding, radius, shadow, hShadow, borders, isFullWidth, align, type: btnType } = button;
	const mainEle = `#${EleId}`;
	const { width, maxHeight, zIndex } = modal;
	const { desktop, tablet, mobile } = width;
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
	let boxRadius = `${modal?.radius}px`;
	if ('bar' === displayMode) { boxWidth = '100%'; boxRadius = '0'; }
	if ('fullscreen' === displayMode) { boxWidth = '100%'; boxMaxH = '100vh'; boxRadius = '0'; }

	const isFloatless = 'slidein' === displayMode || 'bar' === displayMode;

	const isLink = 'link' === btnType;
	const isImage = 'image' === btnType;
	const isPlainBtn = !isLink && !isImage;

	return <style dangerouslySetInnerHTML={{
		__html: `

		${getTypoCSS('', title?.typo)?.googleFontLink}
		${getTypoCSS('', typo)?.googleFontLink}

		${!title?.hide ? getTypoCSS(`${mainEle} .bpsmb_modal_plugin .modal_area .title`, title?.typo)?.styles : ''}
		${!isImage ? getTypoCSS(`${mainEle} .bpsmb_modal_plugin .bpsmb_button_area .btn`, typo)?.styles : ''}

		${mainEle} .bpsmb_modal_plugin .bpsmb_button_area {
			text-align:${align};
		}

		${mainEle} .bpsmb_modal_plugin .bpsmb_button_area .btn {
			${isLink ? `color:${colors?.color};text-decoration:underline;background:none;` : isImage ? '' : getColorsCSS(colors)};
			${!isImage ? `padding:${getBoxValue(padding)};` : ''}
			${isPlainBtn ? `border-radius:${radius}px;` : ''}
			${isPlainBtn ? `box-shadow: ${getMultiShadowCSS(shadow)};` : ''}
			${isPlainBtn ? getBorderBoxCSS(borders) : ''}
			width:${isFullWidth && isPlainBtn ? '100%' : 'auto'};
		}

		${mainEle} .bpsmb_modal_plugin .bpsmb_button_area .btn:hover {
			${isPlainBtn ? `box-shadow: ${getMultiShadowCSS(hShadow)};` : ''}
			${isLink ? `color:${hoverColors?.color || colors?.color};` : isImage ? '' : `${hoverColors?.color ? `color:${hoverColors.color};` : ''}${hoverColors?.bg ? `background:${hoverColors.bg};` : ''}`}
		}

		${mainEle} .bpsmb_modal_plugin .bpsmb_modal_main_area {
			background:${isFloatless ? 'transparent' : modal?.outSColor};
			${isFloatless ? 'pointer-events:none;' : ''}
			z-index:${zIndex || 9999};
		}

		${mainEle} .bpsmb_modal_plugin .modal_area {
			pointer-events:auto;
		}

		${mainEle} .bpsmb_modal_plugin .modal_area {
			width: ${boxWidth};
			max-height: ${boxMaxH};
			overflow-y: auto;
			${getBorderBoxCSS(modal?.borders)};
			border-radius:${boxRadius};
			padding:${getBoxValue(modal?.padding)};
			background:${modal?.inSColor};
			z-index:${(zIndex || 9999) + 1};
		}

		${mainEle} .bpsmb_modal_plugin .modal_area svg {
			width:${closeIcon?.size || 20}px;
			height:${closeIcon?.size || 20}px;
			fill:${closeIcon?.color};
		}

		${mainEle} .bpsmb_modal_plugin .modal_area svg:hover {
			fill:${closeIcon?.hColor};
		}

		${mainEle} .bpsmb_modal_plugin .modal_area .title {
			color:${title?.color};
		}

		${mainEle} .bpsmb_modal_plugin .modal_area .desc {
			margin-top:${title?.hide ? 0 : (title?.spacing ?? 10)}px;
		}

		${isResponsiveBox ? `
		@media (max-width: 768px) {
			${mainEle} .bpsmb_modal_plugin .modal_area {
				width: ${tablet};
				max-height: ${maxH?.tablet || '90vh'};
			}
		}

		@media (max-width: 576px) {
			${mainEle} .bpsmb_modal_plugin .modal_area {
				width: ${mobile};
				max-height: ${maxH?.mobile || '90vh'};
			}
		}` : ''}

		${advanced?.customCSS || ''}

	`}} />;
}
export default Style;
