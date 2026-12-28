import { useState, useEffect, useRef } from 'react';
import Modal from './Modal';
import { btnIconMap } from '../../utils/icons';
import { setupTrigger } from '../../utils/triggers';
import { canDisplay, recordImpression } from '../../utils/displayRules';

const Button = ({ attributes, EleId, storeKey = EleId, innerContent = null, isEditor = false, editorChildren = null }) => {
	const [modal, setModal] = useState(false);
	const { content = {}, button = {}, trigger = {}, displayRules = {}, layout = {} } = attributes;
	const { btnText } = content;

	const storageKey = `bpsmb_shown_${storeKey || 'bpsmb'}`;

	// Evaluate targeting / display rules exactly once (canDisplay has a
	// one-time "mark visited" side effect, so it must not run every render).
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
		if (trigger?.showOnce && sessionStorage.getItem(storageKey)) return;
		open();
		if (trigger?.showOnce) sessionStorage.setItem(storageKey, '1');
	}

	// Auto triggers (page load, delay, scroll, exit-intent, inactivity, in-view,
	// custom selector, page-view count, time-on-site). Pro: `trigger.combine` adds
	// extra trigger types so ANY of them (OR logic) opens the modal. Disabled in
	// the editor so authoring never opens the modal unexpectedly.
	useEffect(() => {
		if (isEditor || !allowed) return;

		const extra = Array.isArray(trigger?.combine) ? trigger.combine : [];
		const types = [...new Set([trigger?.type || 'click', ...extra])].filter(t => t && 'click' !== t);
		if (!types.length) return;

		const cleanups = types.map(t => setupTrigger({ ...trigger, type: t }, openModal));
		return () => cleanups.forEach(fn => fn && fn());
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
	const iconEl = icon && <span className='btnIcon'>{icon}</span>;

	const triggerContent = <>
		{icon && 'left' === button?.icon?.position && iconEl}
		<span className='btnText'>{btnText}</span>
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
				(button?.image?.url && <img src={button.image.url} alt={button.image.alt || ''} className='btn btnImage' onClick={open} role='button' tabIndex={0} onKeyDown={(e) => { if ('Enter' === e.key || ' ' === e.key) { e.preventDefault(); open(); } }} />)
				: 'link' === button?.type ?
					<a href='#' className='btn btnLink' onClick={(e) => { e.preventDefault(); open(); }}>{triggerContent}</a>
					: <button onClick={open} className='btn'>{triggerContent}</button>
			}
		</div>}

		{/* Modal */}
		{modal && <Modal attributes={attributes} EleId={EleId} setModal={setModal} innerContent={innerContent} isEditor={isEditor} editorChildren={editorChildren} />}

	</div>
}
export default Button;
