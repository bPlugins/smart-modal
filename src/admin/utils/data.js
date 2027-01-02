import { __ } from '@wordpress/i18n';
import { gutenbergTabIcon, shortcodeTabIcon, elementorTabIcon, phpTabIcon } from './icons';

const slug = 'smart-modal';
const productId = 35199;
const proPlanId = 57877;

export const dashboardInfo = ({ version, adminUrl = '', imagesUrl = '', googleFonts = false }) => ({
	name: __('Smart Modal', 'smart-modal'),
	displayName: __('Smart Modal – Create Custom Popups with Trigger Options', 'smart-modal'),
	description: __('create modals, slide-ins, notification bars and fullscreen popups with the block editor or a shortcode, with triggers and display rules.', 'smart-modal'),
	slug,
	version,
	displayOurPlugins: true,
	// Shipped with the plugin in assets/images/.
	media: {
		logo: `${imagesUrl}icon.png`,
		thumbnail: `${imagesUrl}welcome.png`,
	},
	pages: {
		org: `https://wordpress.org/plugins/${slug}/`,
		docs: `https://wordpress.org/plugins/${slug}/#faq`,
	},
	freemius: {
		product_id: productId,
		plan_id: proPlanId,
	},
	adminUrl,
	googleFonts,
	startButton: {
		label: __('Create a Modal', 'smart-modal'),
		url: `${adminUrl}post-new.php?post_type=bpsmb`,
	},
});

export const pricingInfo = () => ({
	pluginId: productId,
	planId: proPlanId,
	licenses: [1, 3, null],
	button: {
		label: __('Buy Now', 'smart-modal'),
	},
	featured: {
		selected: 3,
	},
});

// Plan data for the Pricing and Feature Comparison pages, bundled so the dashboard makes no request.
// Ids and prices copied from https://api.bplugins.com/wp-json/bpl/v1/products/35199 on 2027-01-01: refresh them when a
// plan or price changes. The Pro list is the one in readme.txt, word for word.
export const productInfo = () => ({
	id: String(productId),
	plans: [
		{
			id: '57876',
			name: 'free',
			title: __('Free', 'smart-modal'),
			features: [
				{ title: __('Any block inside the modal, or a title and text', 'smart-modal') },
				{ title: __('Open on click, page load, time delay, scroll depth or exit-intent', 'smart-modal') },
				{ title: __('Open on inactivity, element in view, any element click, page views or time on site', 'smart-modal') },
				{ title: __('Display rules: device, new or returning visitors, URL parameter and schedule', 'smart-modal') },
				{ title: __('Frequency capping', 'smart-modal') },
				{ title: __('Centered modal, slide-in, notification bar and fullscreen', 'smart-modal') },
				{ title: __('Fade, slide, zoom, bounce and flip animations', 'smart-modal') },
				{ title: __('Button, text link, image or floating button as the trigger', 'smart-modal') },
				{ title: __('Auto-close with an optional countdown', 'smart-modal') },
				{ title: __('Style controls and Custom CSS for each block', 'smart-modal') },
				{ title: __('Shortcode for posts, pages, widgets, Elementor and PHP templates', 'smart-modal') },
			],
		},
		{
			id: String(proPlanId),
			name: 'pro',
			title: __('Pro', 'smart-modal'),
			pricing: [
				{ licenses: 1, annual: 29.99, lifetime: 49.99 },
				{ licenses: 3, annual: 49.99, lifetime: 149.99 },
				{ licenses: null, annual: 199.99, lifetime: 499 },
			],
			features: [
				{ title: __('<strong>Site-wide Auto-Display</strong>: Show a modal automatically across your whole site — no shortcode or block placement needed.', 'smart-modal') },
				{ title: __('<strong>Page & Post Targeting</strong>: Include or exclude by specific page/post ID, post type, homepage, blog page, search, and 404 — all server-side.', 'smart-modal') },
				{ title: __('<strong>User Targeting</strong>: Show or hide popups by login status (logged-in / logged-out) and by specific user roles.', 'smart-modal') },
				{ title: __('<strong>Combine Multiple Triggers</strong>: Open on ANY of several triggers at once with OR logic (e.g. exit-intent OR 60% scroll).', 'smart-modal') },
				{ title: __('<strong>Countdown Timer</strong>: Add urgency inside the modal — a fixed deadline or an evergreen per-visitor timer.', 'smart-modal') },
				{ title: __('<strong>Custom Close Icon</strong>: Move the close icon to any corner or just outside the box, and use your own image.', 'smart-modal') },
			],
		},
	],
});

export const welcomeInfo = (adminUrl) => ({
	keywords: [__('Popup', 'smart-modal'), __('Notification Bar', 'smart-modal'), __('Slide-in', 'smart-modal'), __('Fullscreen', 'smart-modal')],
	keywordsLabel: __('Popup Types', 'smart-modal'),
	gettingStarted: {
		tabs: [
			{
				key: 'gutenberg',
				label: __('Gutenberg', 'smart-modal'),
				icon: gutenbergTabIcon,
				steps: [
					{
						num: 1,
						title: __('Add a New Modal', 'smart-modal'),
						body: __('Go to <strong>Smart Modal &rsaquo; Add New Modal</strong>. A modal post opens with the <strong>Smart Modal</strong> block ready to configure.', 'smart-modal'),
						link: { url: `${adminUrl}post-new.php?post_type=bpsmb`, label: __('Add New Modal', 'smart-modal') },
					},
					{
						num: 2,
						title: __('Choose Content & Type', 'smart-modal'),
						body: __('Set your content mode (<strong>Title & Text</strong> or <strong>Block Editor</strong>) and pick a display type — <strong>modal</strong>, <strong>notification bar</strong>, <strong>slide-in</strong>, or <strong>fullscreen</strong>.', 'smart-modal'),
					},
					{
						num: 3,
						title: __('Set Triggers & Rules', 'smart-modal'),
						body: __('Choose when the popup opens (<strong>click</strong>, <strong>page load</strong>, <strong>scroll depth</strong>, <strong>exit-intent</strong>, <strong>inactivity</strong>) and add display rules for targeting and frequency capping.', 'smart-modal'),
					},
					{
						num: 4,
						title: __('Publish', 'smart-modal'),
						body: __('Click <strong>Publish</strong>. Your modal is now live on the front end according to the triggers and display rules you configured.', 'smart-modal'),
					},
				],
			},
			{
				key: 'shortcode',
				label: __('ShortCode', 'smart-modal'),
				icon: shortcodeTabIcon,
				steps: [
					{
						num: 1,
						title: __('Create a Modal', 'smart-modal'),
						body: __('Go to <strong>Smart Modal &rsaquo; Add New Modal</strong>, configure your popup, then publish.', 'smart-modal'),
						link: { url: `${adminUrl}edit.php?post_type=bpsmb`, label: __('All Modals', 'smart-modal') },
					},
					{
						num: 2,
						title: __('Copy the Shortcode', 'smart-modal'),
						body: __('In the <strong>Smart Modal</strong> list table, the shortcode <code>[bpsmb-smart-modal id=POST_ID]</code> is shown for each modal. Click it to copy to clipboard.', 'smart-modal'),
					},
					{
						num: 3,
						title: __('Paste Anywhere', 'smart-modal'),
						body: __('Paste the shortcode (e.g. <code>[bpsmb-smart-modal id=123]</code>) into any post, page, or widget area using the <strong>Shortcode</strong> block.', 'smart-modal'),
					},
				],
			},
			{
				key: 'elementor',
				label: __('Elementor', 'smart-modal'),
				icon: elementorTabIcon,
				steps: [
					{
						num: 1,
						title: __('Create a Modal', 'smart-modal'),
						body: __('Go to <strong>Smart Modal &rsaquo; Add New Modal</strong>, configure and publish. Copy the shortcode from the list table.', 'smart-modal'),
						link: { url: `${adminUrl}edit.php?post_type=bpsmb`, label: __('All Modals', 'smart-modal') },
					},
					{
						num: 2,
						title: __('Add a Shortcode Widget', 'smart-modal'),
						body: __('Open the Elementor editor, search for the <strong>Shortcode</strong> widget, and drag it onto the canvas.', 'smart-modal'),
					},
					{
						num: 3,
						title: __('Enter & Preview', 'smart-modal'),
						body: __('Type <code>[bpsmb-smart-modal id=123]</code> into the widget field (replace <em>123</em> with your modal ID) and click <strong>Preview</strong>.', 'smart-modal'),
					},
				],
			},
			{
				key: 'php',
				label: __('Theme / PHP', 'smart-modal'),
				icon: phpTabIcon,
				steps: [
					{
						num: 1,
						title: __('Create a Modal', 'smart-modal'),
						body: __('Go to <strong>Smart Modal &rsaquo; Add New Modal</strong>, configure and publish. Note the modal ID shown in the list table.', 'smart-modal'),
						link: { url: `${adminUrl}edit.php?post_type=bpsmb`, label: __('All Modals', 'smart-modal') },
					},
					{
						num: 2,
						title: __('Open Your Template', 'smart-modal'),
						body: __('Open the theme template file where you want the popup to load — for example <code>header.php</code> or <code>footer.php</code>.', 'smart-modal'),
					},
					{
						num: 3,
						title: __('Render via do_shortcode', 'smart-modal'),
						body: __('Add <code>&lt;?php echo do_shortcode(\'[bpsmb-smart-modal id=123]\'); ?&gt;</code> in your template (replace <em>123</em> with your modal ID).', 'smart-modal'),
					},
				],
			},
		],
	},
	changelogs: [
		{
			version: '1.4.5 - 2 January, 2027',
			type: 'update',
			list: [__('<strong>Remove</strong> The opt-in screen and the data it stored. The plugin no longer asks for usage data.', 'smart-modal')],
		},
		{
			version: '1.4.4 - 2 January, 2027',
			type: 'security',
			list: [
				__('<strong>Security</strong> Only users who may edit modals can read them through the REST API.', 'smart-modal'),
				__('<strong>Fix</strong> A modal opens once per page view, also with scroll, exit-intent, inactivity and element in view.', 'smart-modal'),
				__('<strong>Fix</strong> Shortcodes and embeds work inside a modal shown by its shortcode.', 'smart-modal'),
				__('<strong>Fix</strong> Icons inside a modal keep their own size and color, and padding stays on its side.', 'smart-modal'),
				__('<strong>Improved</strong> The Tab key stays inside an open modal, and focus returns to the button.', 'smart-modal'),
			],
		},
		{
			version: '1.4.3 - 1 January, 2027',
			type: 'security',
			list: [
				__('<strong>Security</strong> Modal descriptions and style values saved by any role are checked before they reach visitors.', 'smart-modal'),
				__('<strong>Update</strong> Google Fonts are off until an administrator turns them on in Settings.', 'smart-modal'),
				__('<strong>Fix</strong> The editor no longer crashes when the block is added in the Site Editor.', 'smart-modal'),
				__('<strong>Remove</strong> Sale banners, the deal page and the Pro panels in the block settings.', 'smart-modal'),
			],
		},
		{
			version: '1.4.2 - 2 December, 2026',
			type: 'update',
			list: [__('<strong>Update</strong> Sale page for the 2026 Black Friday sale (removed in 1.4.3).', 'smart-modal')],
		},
		{
			version: '1.4.0 - 30 October, 2026',
			type: 'update',
			list: [
				__('<strong>Fix</strong> Modal not opening on the front end due to a React version conflict.', 'smart-modal'),
				__('<strong>Fix</strong> Fatal error when Smart Modal Pro is activated alongside the free version.', 'smart-modal'),
				__('<strong>Fix</strong> Frequency cap and show-once limits now persist across pages for modals added via shortcode.', 'smart-modal'),
			],
		},
		{
			version: '1.3.0 - 23 July, 2026',
			type: 'new',
			list: [
				__('<strong>New</strong> Modern admin dashboard — welcome page, getting-started guide and changelog.', 'smart-modal'),
				__('<strong>New</strong> One-click access to documentation and support from the dashboard.', 'smart-modal'),
				__('<strong>New</strong> "Go Pro!" and "Dashboard" quick links on the Plugins page.', 'smart-modal'),
			],
		},
		{
			version: '1.2.0 - 21 July, 2026',
			type: 'new',
			list: [
				__('<strong>New</strong> InnerBlocks support — add any Gutenberg blocks inside the popup.', 'smart-modal'),
				__('<strong>New</strong> Advanced triggers — scroll depth, exit-intent, inactivity, element-in-view, and more.', 'smart-modal'),
				__('<strong>New</strong> Display rules / targeting — device visibility, new vs returning visitor, frequency capping, URL targeting, and scheduling.', 'smart-modal'),
				__('<strong>New</strong> Display modes — slide-in, notification bar, and fullscreen, plus size presets and overlay blur.', 'smart-modal'),
				__('<strong>New</strong> Animation library — slide, zoom, bounce, and flip.', 'smart-modal'),
			],
		},
		{
			version: '1.1.0 - 20 July, 2026',
			type: 'new',
			list: [
				__('<strong>New</strong> Trigger options — open on click, page load, or time delay.', 'smart-modal'),
				__('<strong>New</strong> Fade / slide-up entrance animation with duration control.', 'smart-modal'),
				__('<strong>New</strong> Modal position, max-height with scroll, and z-index control.', 'smart-modal'),
				__('<strong>Improved</strong> Accessibility — ARIA dialog attributes, focus handling, keyboard support.', 'smart-modal'),
			],
		},
		{
			version: '1.0.5 - 25 April, 2025',
			type: 'update',
			list: [__('<strong>Update</strong> Compatible with WordPress 6.8.', 'smart-modal')],
		},
		{
			version: '1.0.4 - 12 April, 2025',
			type: 'update',
			list: [__('<strong>Update</strong> Changed the default text and block title.', 'smart-modal')],
		},
		{
			version: '1.0.3 - 28 Jan, 2025',
			type: 'update',
			list: [__('<strong>Update</strong> Close icon problem solved.', 'smart-modal')],
		},
	],
	changelogsLimit: 5,
	changelogsReadMoreLabel: __('View More Changelogs', 'smart-modal'),
});
