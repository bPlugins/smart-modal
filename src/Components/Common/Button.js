import { useState, useEffect, useRef } from 'react';
import Modal from './Modal';
import { btnIconMap } from '../../utils/icons';
import { setupTrigger } from '../../utils/triggers';
import { canDisplay, recordImpression } from '../../utils/displayRules';
import { session } from '../../utils/storage';

const Button = ({ attributes, EleId, storeKey = EleId, innerContent = null, isEditor = false, editorChildren = null }) => {
	const [modal, setModal] = useState(false);
	const { content = {}, button = {}, trigger = {}, displayRules = {}, layout = {} } = attributes;
	const { btnText } = content;

	const storageKey = `bpsmb_shown_${storeKey || 'bpsmb'}`;

	// Evaluate the display rules exactly once (canDisplay may have a one-time
	// "mark visited" side effect, so it must not run every render).
	const allowedRef = useRef(null);
	if (null === allowedRef.current) {
		allowedRef.current = isEditor ? true : canDisplay(displayRules, storeKey);
	}
	const allowed = allowedRef.current;

	// Any open records an impression (for frequency capping) on the front end.
	const open = () => {
		setModal(true);
		if (!isEditor) recordImpression(displayRules, storeKey);
	}

	// Auto-trigger opener, additionally honouring "show once per session".
	const openModal = () => {
		if (trigger?.showOnce && session.get(storageKey)) return;
		open();
		if (trigger?.showOnce) session.set(storageKey, '1');
	}

	// Auto triggers (page load, delay, scroll, exit-intent, inactivity, in-view,
	// custom selector, page-view count, time-on-site). Disabled in the editor so
	// authoring never opens the modal unexpectedly.
	useEffect(() => {
		if (isEditor || !allowed) return;

		return setupTrigger(trigger, openModal);
	}, []);

	// URL hash deep-link trigger (independent of trigger type)
	useEffect(() => {
		if (isEditor || !allowed || !trigger?.hashId) return;

		const checkHash = () => {
			if (window.location.hash === `#${trigger.hashId}`) open();
		}
		checkHash();
		window.addEventListener('hashchange', checkHash);
		return () => window.removeEventListener('hashchange', checkHash);
	}, []);

	// Targeting / display rules gate (front end only).
	if (!allowed) return null;

	const icon = button?.icon?.enable && btnIconMap[button?.icon?.name];
	const iconEl = icon && <span className='bpsmb-btnIcon'>{icon}</span>;

	const triggerContent = <>
		{icon && 'left' === button?.icon?.position && iconEl}
		<span className='bpsmb-btnText'>{btnText}</span>
		{icon && 'right' === button?.icon?.position && iconEl}
	</>;

	// Keep the trigger element visible in the editor even when "hide trigger
	// element" is on, so authors can still open the preview.
	const showTrigger = isEditor || !trigger?.hideTriggerEl;
	const floatClass = layout?.floatEnable ? ` bpsmbFloat bpsmbFloat-${layout?.floatPosition || 'br'}` : '';

	return <div className='bpsmb_modal_plugin'>
		{/* Trigger element */}
		{showTrigger && <div className={`bpsmb_button_area${floatClass}`}>
			{'image' === button?.type ?
				(button?.image?.url && <img src={button.image.url} alt={button.image.alt || ''} className='bpsmb-btn bpsmb-btnImage' onClick={open} role='button' tabIndex={0} onKeyDown={(e) => { if ('Enter' === e.key || ' ' === e.key) { e.preventDefault(); open(); } }} />)
				: 'link' === button?.type ?
					<a href='#' className='bpsmb-btn bpsmb-btnLink' onClick={(e) => { e.preventDefault(); open(); }}>{triggerContent}</a>
					: <button type='button' onClick={open} className='bpsmb-btn'>{triggerContent}</button>
			}
		</div>}

		{/* Modal */}
		{modal && <Modal attributes={attributes} setModal={setModal} innerContent={innerContent} isEditor={isEditor} editorChildren={editorChildren} />}

	</div>
}
export default Button;
