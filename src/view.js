import { createRoot } from '@wordpress/element';
import './style.scss';

import Style from './Components/Common/Style';
import Button from './Components/Common/Button';

document.addEventListener('DOMContentLoaded', () => {
	const bpsmbModalBlockEls = document.querySelectorAll('.wp-block-bpsmb-smart-modal-block');

	bpsmbModalBlockEls.forEach(bpsmbModalBlockEl => {
		const attributes = JSON.parse(bpsmbModalBlockEl.dataset.attributes);

		// Server-rendered InnerBlocks content (blocks mode). Left in the DOM (hidden)
		// so inner-block view scripts initialise normally; Modal re-parents it on open.
		const innerContent = bpsmbModalBlockEl.querySelector(':scope > .bpsmb-inner-blocks-content') || null;

		// Mount the React app in its own child node so it never wipes the inner content.
		const appRoot = document.createElement('div');
		appRoot.className = 'bpsmb-app-root';
		bpsmbModalBlockEl.appendChild(appRoot);

		createRoot(appRoot).render(<>
			<Style attributes={attributes} EleId={bpsmbModalBlockEl.id} />
			<Button attributes={attributes} EleId={bpsmbModalBlockEl.id} storeKey={bpsmbModalBlockEl.dataset.storeKey || bpsmbModalBlockEl.id} innerContent={innerContent} />
		</>);

		bpsmbModalBlockEl?.removeAttribute('data-attributes');
	});
});
