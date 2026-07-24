import { __ } from '@wordpress/i18n';

export const titleTag = [
	{ label: __('H1', 'smart-modal'), value: 'h1' },
	{ label: __('H2', 'smart-modal'), value: 'h2' },
	{ label: __('H3', 'smart-modal'), value: 'h3' },
	{ label: __('H4', 'smart-modal'), value: 'h4' },
	{ label: __('H5', 'smart-modal'), value: 'h5' },
	{ label: __('H6', 'smart-modal'), value: 'h6' },
	{ label: __('P', 'smart-modal'), value: 'p' },
	{ label: __('Div', 'smart-modal'), value: 'div' }
]

export const btnAlignOpt = [
	{ label: __('Left', 'smart-modal'), value: 'left' },
	{ label: __('Center', 'smart-modal'), value: 'center' },
	{ label: __('Right', 'smart-modal'), value: 'right' }
];

export const generalStyleTabs = [
	{ name: 'general', title: __('General', 'smart-modal') },
	{ name: 'trigger', title: __('Trigger', 'smart-modal') },
	{ name: 'style', title: __('Style', 'smart-modal') }
];

export const contentSourceOpt = [
	{ label: __('Classic (Title & Text)', 'smart-modal'), value: 'classic' },
	{ label: __('Block Editor (any blocks)', 'smart-modal'), value: 'blocks' }
];

export const btnTypeOpt = [
	{ label: __('Button', 'smart-modal'), value: 'button' },
	{ label: __('Text Link', 'smart-modal'), value: 'link' },
	{ label: __('Image', 'smart-modal'), value: 'image' }
];

export const iconPositionOpt = [
	{ label: __('Left', 'smart-modal'), value: 'left' },
	{ label: __('Right', 'smart-modal'), value: 'right' }
];

export const btnIconOpt = [
	{ label: __('Arrow Right', 'smart-modal'), value: 'arrow' },
	{ label: __('External Link', 'smart-modal'), value: 'external' },
	{ label: __('Plus', 'smart-modal'), value: 'plus' }
];

export const triggerTypeOpt = [
	{ label: __('On Click', 'smart-modal'), value: 'click' },
	{ label: __('On Page Load', 'smart-modal'), value: 'load' },
	{ label: __('On Time Delay', 'smart-modal'), value: 'delay' },
	{ label: __('On Scroll Depth', 'smart-modal'), value: 'scroll' },
	{ label: __('On Exit Intent', 'smart-modal'), value: 'exit' },
	{ label: __('On Inactivity', 'smart-modal'), value: 'inactivity' },
	{ label: __('When Element In View', 'smart-modal'), value: 'inview' },
	{ label: __('On Click of Any Element', 'smart-modal'), value: 'selector' },
	{ label: __('After N Page Views', 'smart-modal'), value: 'pageCount' },
	{ label: __('After Time on Site', 'smart-modal'), value: 'siteTime' }
];

export const animationTypeOpt = [
	{ label: __('None', 'smart-modal'), value: 'none' },
	{ label: __('Fade', 'smart-modal'), value: 'fade' },
	{ label: __('Slide Up', 'smart-modal'), value: 'slideUp' },
	{ label: __('Slide Down', 'smart-modal'), value: 'slideDown' },
	{ label: __('Slide Left', 'smart-modal'), value: 'slideLeft' },
	{ label: __('Slide Right', 'smart-modal'), value: 'slideRight' },
	{ label: __('Zoom', 'smart-modal'), value: 'zoom' },
	{ label: __('Bounce', 'smart-modal'), value: 'bounce' },
	{ label: __('Flip', 'smart-modal'), value: 'flip' }
];

export const modalPositionOpt = [
	{ label: __('Center', 'smart-modal'), value: 'center' },
	{ label: __('Top', 'smart-modal'), value: 'top' },
	{ label: __('Bottom', 'smart-modal'), value: 'bottom' }
];

export const visitorOpt = [
	{ label: __('All Visitors', 'smart-modal'), value: 'all' },
	{ label: __('New Visitors Only', 'smart-modal'), value: 'new' },
	{ label: __('Returning Visitors Only', 'smart-modal'), value: 'returning' }
];

export const urlParamModeOpt = [
	{ label: __('Show when matched', 'smart-modal'), value: 'show' },
	{ label: __('Hide when matched', 'smart-modal'), value: 'hide' }
];

export const displayModeOpt = [
	{ label: __('Modal (centered)', 'smart-modal'), value: 'modal' },
	{ label: __('Slide-in Corner', 'smart-modal'), value: 'slidein' },
	{ label: __('Notification Bar', 'smart-modal'), value: 'bar' },
	{ label: __('Fullscreen', 'smart-modal'), value: 'fullscreen' }
];

export const cornerOpt = [
	{ label: __('Bottom Right', 'smart-modal'), value: 'br' },
	{ label: __('Bottom Left', 'smart-modal'), value: 'bl' },
	{ label: __('Top Right', 'smart-modal'), value: 'tr' },
	{ label: __('Top Left', 'smart-modal'), value: 'tl' }
];

export const barPositionOpt = [
	{ label: __('Top', 'smart-modal'), value: 'top' },
	{ label: __('Bottom', 'smart-modal'), value: 'bottom' }
];

export const closePositionOpt = [
	{ label: __('Top Right', 'smart-modal'), value: 'tr' },
	{ label: __('Top Left', 'smart-modal'), value: 'tl' },
	{ label: __('Bottom Right', 'smart-modal'), value: 'br' },
	{ label: __('Bottom Left', 'smart-modal'), value: 'bl' }
];

export const closeSourceOpt = [
	{ label: __('Default icon', 'smart-modal'), value: 'default' },
	{ label: __('Custom image', 'smart-modal'), value: 'image' }
];

export const countdownModeOpt = [
	{ label: __('Evergreen (per visitor)', 'smart-modal'), value: 'evergreen' },
	{ label: __('Fixed deadline', 'smart-modal'), value: 'fixed' }
];

export const sizePresetOpt = [
	{ label: __('Custom (use width above)', 'smart-modal'), value: 'custom' },
	{ label: __('Small', 'smart-modal'), value: 'small' },
	{ label: __('Medium', 'smart-modal'), value: 'medium' },
	{ label: __('Large', 'smart-modal'), value: 'large' }
];

export const stylePresets = {
	light: {
		button: { colors: { color: '#000', bg: '#fff' }, hoverColors: { color: '#000', bg: '#f2f2f2' }, borders: { color: '#72aee6', style: 'solid', width: '0px' } },
		modal: { outSColor: '#1e3a8acc', inSColor: '#ffffff', borders: { top: { color: '#2563eb', style: 'solid', width: '3px' } } },
		title: { color: '#000' },
		closeIcon: { color: '#1e3a8a', hColor: '#1d4ed8' }
	},
	dark: {
		button: { colors: { color: '#fff', bg: '#111827' }, hoverColors: { color: '#fff', bg: '#1f2937' }, borders: { color: '#374151', style: 'solid', width: '0px' } },
		modal: { outSColor: '#000000cc', inSColor: '#111827', borders: { top: { color: '#4b5563', style: 'solid', width: '3px' } } },
		title: { color: '#fff' },
		closeIcon: { color: '#e5e7eb', hColor: '#ffffff' }
	},
	brand: {
		button: { colors: { color: '#fff', bg: '#4527a4' }, hoverColors: { color: '#fff', bg: '#341f7a' }, borders: { color: '#4527a4', style: 'solid', width: '0px' } },
		modal: { outSColor: '#4527a4cc', inSColor: '#f5f3ff', borders: { top: { color: '#4527a4', style: 'solid', width: '3px' } } },
		title: { color: '#4527a4' },
		closeIcon: { color: '#4527a4', hColor: '#341f7a' }
	}
};