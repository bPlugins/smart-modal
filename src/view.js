import { createRoot } from '@wordpress/element';
import './style.scss';

import { setGoogleFonts } from '../../bpl-tools/utils/googleFonts';
import Style from './Components/Common/Style';
import Button from './Components/Common/Button';

const mount = el => {
	// Printed by render.php. An element without it was typed by hand and is not a modal.
	const settings = el.querySelector(':scope > script.bpsmb-settings[type="application/json"]');
	if (!settings) return;

	let attributes;
	try {
		attributes = JSON.parse(settings.textContent);
	} catch (e) {
		return; // This one cannot open; the others on the page still do.
	}
	settings.remove();

	// Server-rendered InnerBlocks content (blocks mode). Left in the DOM (hidden)
	// so inner-block view scripts initialise normally; Modal re-parents it on open.
	const innerContent = el.querySelector(':scope > .bpsmb-inner-blocks-content') || null;

	// Mount the React app in its own child node so it never wipes the inner content.
	const appRoot = document.createElement('div');
	appRoot.className = 'bpsmb-app-root';
	el.appendChild(appRoot);

	createRoot(appRoot).render(<>
		<Style attributes={attributes} EleId={el.id} />
		<Button attributes={attributes} EleId={el.id} storeKey={el.dataset.storeKey || el.id} innerContent={innerContent} />
	</>);
};

const start = () => {
	setGoogleFonts(true === window.bpsmbView?.googleFonts);

	document.querySelectorAll('.wp-block-bpsmb-smart-modal-block').forEach(mount);
};

// A speed plugin can run this file after the page is ready; the event never comes then.
if ('loading' === document.readyState) {
	document.addEventListener('DOMContentLoaded', start);
} else {
	start();
}
