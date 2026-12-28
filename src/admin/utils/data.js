import { __, sprintf } from '@wordpress/i18n';
import { gutenbergTabIcon, shortcodeTabIcon, elementorTabIcon, phpTabIcon, modalDemoIcon, barDemoIcon, slideInDemoIcon, fullscreenDemoIcon } from './icons';

const slug = 'smart-modal';
const productId = 35199;
const proPlanId = 57877;
const publicKey = 'pk_3ed3e27c148a113d40ea2716cde79';

export const dashboardInfo = (info) => {
	const { version, isPremium, hasPro, adminUrl, licenseActiveNonce, deleteDataOnUninstall = false, uninstallNonce = '', bfcm } = info;

	const proSuffix = isPremium ? ' Pro' : '';

	return {
		name: `Smart Modal${proSuffix}`,
		displayName: `Smart Modal${proSuffix} - Popup, Modal & Notification Bar Builder`,
		description: 'Smart Modal is a WordPress popup builder that lets you create modals, slide-ins, notification bars, and fullscreen popups using the Gutenberg block & shortcode — with advanced triggers and display rules.',
		slug,
		version,
		isPremium,
		hasPro,
		bfcm,
		displayOurPlugins: true,
		media: {
			logo: `https://ps.w.org/${slug}/assets/icon-256x256.png`,
			banner: `https://ps.w.org/${slug}/assets/banner-772x250.png`,
			thumbnail: `https://bplugins.com/wp-content/themes/b-technologies/assets/images/products/${slug}.png`,
		},
		pages: {
			org: `https://wordpress.org/plugins/${slug}/`,
			docs: `https://bplugins.com/docs/${slug}/`,
			pricing: `https://bplugins.com/products/${slug}/pricing`,
		},
		freemius: {
			product_id: productId,
			plan_id: proPlanId,
			public_key: publicKey,
		},
		adminUrl,
		licenseActiveNonce,
		deleteDataOnUninstall,
		uninstallNonce,
		startButton: {
			label: 'Create a Modal',
			url: `${adminUrl}post-new.php?post_type=bpsmb`,
		},
	};
};

// Sale page (the "Black Friday" submenu); dates, discount and coupon come from PHP (BPSMB_SModal\Deal)
export const dealPageInfo = (info) => {
	const { version, endTime = 0, discount = 0, upTo = 0, coupon = '', dashboardUrl = '' } = info;
	const { media, freemius } = dashboardInfo({ version });
	const utm = 'utm_source=admin&utm_medium=deal-page&utm_campaign=bfcm2026';

	const endDate = new Date(endTime).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

	return {
		name: 'Smart Modal',
		version,
		media,
		freemius,
		deal: {
			endTime,
			discount,
			upTo,
			coupon,
			label: __('Black Friday · Cyber Monday', 'smart-modal'),
			licenses: [1, 3, null],
			featured: 'unlimited',
			hero: {
				description: __('You are on the free version. Upgrade at our lowest price of the year and unlock site-wide auto-display, page and user targeting, countdown timers and WooCommerce triggers.', 'smart-modal')
			},
			spotlight: {
				licenses: 1,
				cycle: 'lifetime',
				items: [
					{ title: __('Site-wide auto-display', 'smart-modal'), description: __('Show a popup on the pages you pick, no shortcode needed', 'smart-modal') },
					{ title: __('Page targeting', 'smart-modal'), description: __('Include or exclude the homepage, posts, pages, post types, search, 404 or IDs', 'smart-modal') },
					{ title: __('User targeting', 'smart-modal'), description: __('Show it by login status and user role', 'smart-modal') },
					{ title: __('Countdown timer', 'smart-modal'), description: __('A fixed deadline, or an evergreen timer for each visitor', 'smart-modal') },
					{ title: __('WooCommerce triggers', 'smart-modal'), description: __('Open on cart total, add to cart, or when leaving the cart', 'smart-modal') },
					{ title: __('Email list sync', 'smart-modal'), description: __('Send sign-ups to Mailchimp, MailerLite, Brevo or ConvertKit', 'smart-modal') }
				]
			},
			pricingUrl: `https://checkout.freemius.com/plugin/${productId}/plan/${proPlanId}/?${utm}`,
			supportUrl: 'https://bplugins.com/support/',
			dashboardUrl,
			terms: sprintf(
				/* translators: %s: Last day of the sale. */
				__('Sale ends %s. Prices are in USD.', 'smart-modal'),
				endDate
			)
		}
	};
};

export const demoInfo = {
	allInOneLabel: 'See All Demos',
	allInOneLink: `https://bplugins.com/products/${slug}/#demos`,
	demos: [
		{
			icon: modalDemoIcon,
			title: 'Popup Modal',
			children: [
				{ title: 'Centered Modal', type: 'iframe', url: 'https://smart-modal.bplugins.com/demo/centered-modal/' },
				{ title: 'On Page Load', type: 'iframe', url: 'https://smart-modal.bplugins.com/demo/on-page-load/' },
				{ title: 'On Button Click', type: 'iframe', url: 'https://smart-modal.bplugins.com/demo/on-button-click/' },
				{ title: 'Exit Intent', type: 'iframe', url: 'https://smart-modal.bplugins.com/demo/exit-intent/' },
				{ title: 'With Inner Blocks', type: 'iframe', url: 'https://smart-modal.bplugins.com/demo/inner-blocks/' },
			],
		},
		{
			icon: barDemoIcon,
			title: 'Notification Bar',
			children: [
				{ title: 'Top Bar', type: 'iframe', url: 'https://smart-modal.bplugins.com/demo/top-bar/' },
				{ title: 'Bottom Bar', type: 'iframe', url: 'https://smart-modal.bplugins.com/demo/bottom-bar/' },
				{ title: 'Countdown Bar', type: 'iframe', url: 'https://smart-modal.bplugins.com/demo/countdown-bar/' },
			],
		},
		{
			icon: slideInDemoIcon,
			title: 'Slide-in Popup',
			children: [
				{ title: 'Bottom Right', type: 'iframe', url: 'https://smart-modal.bplugins.com/demo/slide-in-bottom-right/' },
				{ title: 'Bottom Left', type: 'iframe', url: 'https://smart-modal.bplugins.com/demo/slide-in-bottom-left/' },
				{ title: 'On Scroll Depth', type: 'iframe', url: 'https://smart-modal.bplugins.com/demo/slide-in-scroll/' },
			],
		},
		{
			icon: fullscreenDemoIcon,
			title: 'Fullscreen',
			children: [
				{ title: 'Fullscreen Overlay', type: 'iframe', url: 'https://smart-modal.bplugins.com/demo/fullscreen-overlay/' },
				{ title: 'With Blur Background', type: 'iframe', url: 'https://smart-modal.bplugins.com/demo/fullscreen-blur/' },
			],
		},
	],
};

export const pricingInfo = {
	logo: `https://ps.w.org/${slug}/assets/icon-256x256.png`,
	pluginId: productId,
	planId: proPlanId,
	licenses: [1, 3, null],
	button: {
		label: 'Buy Now ➜',
	},
	featured: {
		selected: 3,
	},
};

export const welcomeInfo = (adminUrl) => ({
	keywords: ['Popup', 'Notification Bar', 'Slide-in', 'Fullscreen'],
	keywordsLabel: 'Popup Types',
	gettingStarted: {
		tabs: [
			{
				key: 'gutenberg',
				label: 'Gutenberg',
				icon: gutenbergTabIcon,
				steps: [
					{
						num: 1,
						title: 'Add a New Modal',
						body: 'Go to <strong>Smart Modal &rsaquo; Add New Modal</strong>. A modal post opens with the <strong>Smart Modal</strong> block ready to configure.',
						link: { url: `${adminUrl}post-new.php?post_type=bpsmb`, label: 'Add New Modal' },
					},
					{
						num: 2,
						title: 'Choose Content & Type',
						body: 'Set your content mode (<strong>Title & Text</strong> or <strong>Block Editor</strong>) and pick a display type — <strong>modal</strong>, <strong>notification bar</strong>, <strong>slide-in</strong>, or <strong>fullscreen</strong>.',
					},
					{
						num: 3,
						title: 'Set Triggers & Rules',
						body: 'Choose when the popup opens (<strong>click</strong>, <strong>page load</strong>, <strong>scroll depth</strong>, <strong>exit-intent</strong>, <strong>inactivity</strong>) and add display rules for targeting and frequency capping.',
					},
					{
						num: 4,
						title: 'Publish',
						body: 'Click <strong>Publish</strong>. Your modal is now live on the front end according to the triggers and display rules you configured.',
					},
				],
			},
			{
				key: 'shortcode',
				label: 'ShortCode',
				icon: shortcodeTabIcon,
				steps: [
					{
						num: 1,
						title: 'Create a Modal',
						body: 'Go to <strong>Smart Modal &rsaquo; Add New Modal</strong>, configure your popup, then publish.',
						link: { url: `${adminUrl}edit.php?post_type=bpsmb`, label: 'All Modals' },
					},
					{
						num: 2,
						title: 'Copy the Shortcode',
						body: 'In the <strong>Smart Modal</strong> list table, the shortcode <code>[bpsmb-smart-modal id=POST_ID]</code> is shown for each modal. Click it to copy to clipboard.',
					},
					{
						num: 3,
						title: 'Paste Anywhere',
						body: 'Paste the shortcode (e.g. <code>[bpsmb-smart-modal id=123]</code>) into any post, page, or widget area using the <strong>Shortcode</strong> block.',
					},
				],
			},
			{
				key: 'elementor',
				label: 'Elementor',
				icon: elementorTabIcon,
				steps: [
					{
						num: 1,
						title: 'Create a Modal',
						body: 'Go to <strong>Smart Modal &rsaquo; Add New Modal</strong>, configure and publish. Copy the shortcode from the list table.',
						link: { url: `${adminUrl}edit.php?post_type=bpsmb`, label: 'All Modals' },
					},
					{
						num: 2,
						title: 'Add a Shortcode Widget',
						body: 'Open the Elementor editor, search for the <strong>Shortcode</strong> widget, and drag it onto the canvas.',
					},
					{
						num: 3,
						title: 'Enter & Preview',
						body: 'Type <code>[bpsmb-smart-modal id=123]</code> into the widget field (replace <em>123</em> with your modal ID) and click <strong>Preview</strong>.',
					},
				],
			},
			{
				key: 'php',
				label: 'Theme / PHP',
				icon: phpTabIcon,
				steps: [
					{
						num: 1,
						title: 'Create a Modal',
						body: 'Go to <strong>Smart Modal &rsaquo; Add New Modal</strong>, configure and publish. Note the modal ID shown in the list table.',
						link: { url: `${adminUrl}edit.php?post_type=bpsmb`, label: 'All Modals' },
					},
					{
						num: 2,
						title: 'Open Your Template',
						body: 'Open the theme template file where you want the popup to load — for example <code>header.php</code> or <code>footer.php</code>.',
					},
					{
						num: 3,
						title: 'Render via do_shortcode',
						body: 'Add <code>&lt;?php echo do_shortcode(\'[bpsmb-smart-modal id=123]\'); ?&gt;</code> in your template (replace <em>123</em> with your modal ID).',
					},
				],
			},
		],
	},
	changelogs: [
		{
			version: '1.4.2 - 2 December, 2026',
			type: 'update',
			list: [
				'<strong>New</strong> Black Friday deal page under the Smart Modal menu, with live sale prices and a countdown.',
				'<strong>Update</strong> The Black Friday banners and the link on the Plugins page now open the deal page.',
			],
		},
		{
			version: '1.4.1 - 17 November, 2026',
			type: 'update',
			list: [
				'<strong>New</strong> Added Black Friday / Cyber Monday promotional banner and dashboard notifications.',
				'<strong>Update</strong> Added Black Friday special discount action link and UI enhancements.',
			],
		},
		{
			version: '1.4.0 - 30 October, 2026',
			type: 'update',
			list: [
				'<strong>Fix</strong> Modal not opening on the front end due to a React version conflict.',
				'<strong>Fix</strong> Fatal error when Smart Modal Pro is activated alongside the free version.',
				'<strong>Fix</strong> Frequency cap and show-once limits now persist across pages for modals added via shortcode.',
			],
		},
		{
			version: '1.3.0 - 23 July, 2026',
			type: 'new',
			list: [
				'<strong>New</strong> Modern admin dashboard — welcome page, getting-started guide, live demos and changelog.',
				'<strong>New</strong> One-click access to documentation and support from the dashboard.',
				'<strong>New</strong> "Go Pro!" and "Dashboard" quick links on the Plugins page, plus Docs & Demos row links.',
			],
		},
		{
			version: '1.2.0 - 21 July, 2026',
			type: 'new',
			list: [
				'<strong>New</strong> InnerBlocks support — add any Gutenberg blocks inside the popup.',
				'<strong>New</strong> Advanced triggers — scroll depth, exit-intent, inactivity, element-in-view, and more.',
				'<strong>New</strong> Display rules / targeting — device visibility, new vs returning visitor, frequency capping, URL targeting, and scheduling.',
				'<strong>New</strong> Display modes — slide-in, notification bar, and fullscreen, plus size presets and overlay blur.',
				'<strong>New</strong> Animation library — slide, zoom, bounce, and flip.',
			],
		},
		{
			version: '1.1.0 - 20 July, 2026',
			type: 'new',
			list: [
				'<strong>New</strong> Trigger options — open on click, page load, or time delay.',
				'<strong>New</strong> Fade / slide-up entrance animation with duration control.',
				'<strong>New</strong> Modal position, max-height with scroll, and z-index control.',
				'<strong>Improved</strong> Accessibility — ARIA dialog attributes, focus handling, keyboard support.',
			],
		},
		{
			version: '1.0.5 - 25 April, 2025',
			type: 'update',
			list: ['<strong>Update</strong> Compatible with WordPress 6.8.'],
		},
		{
			version: '1.0.4 - 12 April, 2025',
			type: 'update',
			list: ['<strong>Update</strong> Changed the default text and block title.'],
		},
		{
			version: '1.0.3 - 28 Jan, 2025',
			type: 'update',
			list: ['<strong>Update</strong> Close icon problem solved.'],
		},
	],
	changelogsLimit: 5,
	changelogsReadMoreLabel: 'View More Changelogs',
	proFeatures: [
		'Site-wide Auto-Display: Show popups automatically across your whole site — no shortcode or block placement needed.',
		'Page & Post Targeting: Include or exclude specific pages, posts, post types, categories, tags, and archives.',
		'User Targeting: Show or hide popups by login status (logged-in / logged-out) and by specific user roles.',
	],
});
