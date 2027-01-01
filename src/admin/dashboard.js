import { createRoot } from '@wordpress/element';
// Registers the core store: the Our Plugins tab reads the installed plugins from it, and WordPress 6.5 does not load it by itself.
import '@wordpress/core-data';

import './dashboard.scss';
import App from './Components/App';
import { dashboardInfo } from './utils/data';

document.addEventListener('DOMContentLoaded', () => {
	const el = document.getElementById('bpsmbDashboard');
	if (!el) return;

	let info = {};
	try {
		info = JSON.parse(el.dataset.info || '{}');
	} catch (e) {
		// Invalid data: the dashboard opens with its defaults.
	}
	el.removeAttribute('data-info');

	createRoot(el).render(<App {...dashboardInfo(info)} />);
});
