import { __ } from '@wordpress/i18n';
import { PanelBody, ToggleControl, SelectControl, TextControl, CheckboxControl } from '@wordpress/components';
import { Label } from '../../../../../../bpl-tools/Components';
import { PremiumPanel } from '../../../../../../bpl-tools/ProControls';

// Post types + roles injected by the plugin (see enqueueBlockEditorAssets).
const editorData = typeof bpsmbEditorData !== 'undefined' ? bpsmbEditorData : { postTypes: [], roles: [] };

const locationRules = [
	{ key: 'entireSite', label: __('Entire site', 'smart-modal') },
	{ key: 'frontPage', label: __('Front page', 'smart-modal') },
	{ key: 'blogPage', label: __('Blog / Posts page', 'smart-modal') },
	{ key: 'allPosts', label: __('All posts', 'smart-modal') },
	{ key: 'allPages', label: __('All pages', 'smart-modal') },
	{ key: 'search', label: __('Search results', 'smart-modal') },
	{ key: 'notFound', label: __('404 page', 'smart-modal') },
];

const matchOpt = [
	{ label: __('Show on these locations', 'smart-modal'), value: 'include' },
	{ label: __('Show everywhere EXCEPT these', 'smart-modal'), value: 'exclude' },
];

const userStatusOpt = [
	{ label: __('Everyone', 'smart-modal'), value: 'all' },
	{ label: __('Logged-in users only', 'smart-modal'), value: 'loggedIn' },
	{ label: __('Logged-out visitors only', 'smart-modal'), value: 'loggedOut' },
];

const Targeting = ({ attributes, setAttributes, premiumProps = {} }) => {
	const { isPremium = false } = premiumProps;

	const targeting = attributes?.targeting || {};
	const location = targeting.location || {};
	const rules = location.rules || {};
	const users = targeting.users || {};

	const setTargeting = next => setAttributes({ targeting: next });
	const setAuto = v => setTargeting({ ...targeting, autoDisplay: v });
	const setMatch = v => setTargeting({ ...targeting, location: { ...location, match: v } });
	const setRule = (key, v) => setTargeting({ ...targeting, location: { ...location, rules: { ...rules, [key]: v } } });
	const setUser = (key, v) => setTargeting({ ...targeting, users: { ...users, [key]: v } });

	const toggleInList = (list, slug) => (list || []).includes(slug) ? (list || []).filter(s => s !== slug) : [...(list || []), slug];

	const title = <>{__('Page & User Targeting', 'smart-modal')} <span className='labelPro'>{__('Pro', 'smart-modal')}</span></>;

	return <PanelBody className='bPlPanelBody bpsmbPanelBody' title={title} initialOpen={false}>

		{!isPremium && <PremiumPanel
			title={__('Auto-display with Page & User Targeting', 'smart-modal')}
			description={__('Show this modal automatically on the pages you choose — by page, post, post type, homepage, archive, 404 — and to the right people by login status and role. No shortcode needed.', 'smart-modal')}
			pricingUrl='https://bplugins.com/products/smart-modal/pricing'
			buttonLabel={__('Get Pro', 'smart-modal')}
		/>}

		{isPremium && <>
			<ToggleControl
				className='mb20'
				label={__('Auto-display on matching pages', 'smart-modal')}
				help={__('When on, this modal loads automatically wherever the rules below match — you do not need to place the shortcode. Leave off to only show it via the shortcode.', 'smart-modal')}
				checked={!!targeting.autoDisplay}
				onChange={setAuto}
			/>

			<Label className='mb5'>{__('Location', 'smart-modal')}</Label>
			<SelectControl value={location.match || 'include'} options={matchOpt} onChange={setMatch} />

			{locationRules.map(rule => <ToggleControl
				key={rule.key}
				className='mb20'
				label={rule.label}
				checked={!!rules[rule.key]}
				onChange={val => setRule(rule.key, val)}
			/>)}

			{!!editorData.postTypes?.length && <>
				<Label className='mb5'>{__('Post types', 'smart-modal')}</Label>
				{editorData.postTypes.map(pt => <CheckboxControl
					key={pt.slug}
					label={pt.label}
					checked={(rules.postTypes || []).includes(pt.slug)}
					onChange={() => setRule('postTypes', toggleInList(rules.postTypes, pt.slug))}
				/>)}
			</>}

			<TextControl
				className='mt20'
				label={__('Specific post/page IDs', 'smart-modal')}
				help={__('Comma-separated IDs, e.g. 12, 45, 99.', 'smart-modal')}
				value={rules.ids || ''}
				onChange={val => setRule('ids', val)}
			/>

			<Label className='mb5'>{__('Users', 'smart-modal')}</Label>
			<SelectControl value={users.status || 'all'} options={userStatusOpt} onChange={val => setUser('status', val)} />

			{'loggedOut' !== (users.status || 'all') && !!editorData.roles?.length && <>
				<Label className='mb5'>{__('Limit to roles (optional)', 'smart-modal')}</Label>
				{editorData.roles.map(role => <CheckboxControl
					key={role.slug}
					label={role.label}
					checked={(users.roles || []).includes(role.slug)}
					onChange={() => setUser('roles', toggleInList(users.roles, role.slug))}
				/>)}
			</>}
		</>}

	</PanelBody>;
};
export default Targeting;
