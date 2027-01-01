import { useState } from '@wordpress/element';
import apiFetch from '@wordpress/api-fetch';
import { __ } from '@wordpress/i18n';

import '../../../../bpl-tools/Admin/Settings/style.scss';

// Kept outside the component, so the tab shows the saved value again after another tab was open.
let saved = null;

const Settings = ({ googleFonts }) => {
	const [enabled, setEnabled] = useState(null === saved ? true === googleFonts : saved);
	const [isSaving, setIsSaving] = useState(false);
	const [error, setError] = useState('');

	const toggle = async () => {
		setIsSaving(true);
		setError('');
		try {
			// Core's settings endpoint: needs manage_options.
			const res = await apiFetch({ path: '/wp/v2/settings', method: 'POST', data: { bpsmb_google_fonts: !enabled } });
			saved = true === res.bpsmb_google_fonts;
			setEnabled(saved);
		} catch (e) {
			setError(e?.message || __('The setting could not be saved.', 'smart-modal'));
		}
		setIsSaving(false);
	};

	return <div className='bPlDashboardSettings'>
		<section className='settingsCard'>
			<header className='settingsCardHead'>
				<div>
					<h2>{__('Load Google Fonts', 'smart-modal')}</h2>
					<p>{__('When this is on, a font picked in a modal’s Typography settings is loaded from fonts.googleapis.com and fonts.gstatic.com. Google then receives the IP address and browser details of each visitor who opens a page with that modal. When it is off, nothing is loaded and the modal uses the font only if your theme or the visitor’s device has it.', 'smart-modal')}</p>
				</div>
			</header>

			<footer className='settingsCardFoot'>
				<div className='toggleRow'>
					<label className='settingsToggle'>
						<input type='checkbox' checked={enabled} onChange={toggle} disabled={isSaving} aria-label={__('Load Google Fonts', 'smart-modal')} />
						<span className='toggleSlider' />
					</label>

					<div className='toggleLabel'>
						<strong>{enabled ? __('On', 'smart-modal') : __('Off', 'smart-modal')}</strong>
						{error && <span role='alert'>{error}</span>}
					</div>
				</div>

				{isSaving && <span className='settingsSaving'>{__('Saving…', 'smart-modal')}</span>}
			</footer>
		</section>
	</div>;
};
export default Settings;
