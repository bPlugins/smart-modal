import { useEffect, useRef, useState } from 'react';
import { __ } from '@wordpress/i18n';

/**
 * Marketing countdown timer shown inside the modal (Pro).
 *
 * mode 'fixed'    → counts down to a shared deadline (config.datetime).
 * mode 'evergreen' → per-visitor timer of config.minutes; the start time is
 *                    stored in localStorage keyed by EleId so it resumes and
 *                    stays personal to each visitor.
 *
 * @param {object}   props
 * @param {object}   props.config  - { mode, datetime, minutes, endText }
 * @param {string}   props.EleId   - Block instance id (evergreen storage key).
 * @param {boolean}  props.isEditor
 * @param {Function} [props.onEnd] - Called once when the timer reaches zero.
 */
const pad = (n) => String(n).padStart(2, '0');

const getTarget = (config, EleId, isEditor) => {
	if ('fixed' === config?.mode) {
		const t = config?.datetime ? new Date(config.datetime).getTime() : 0;
		return Number.isNaN(t) ? 0 : t;
	}

	// Evergreen: minutes from the visitor's first view.
	const minutes = Math.max(1, parseInt(config?.minutes, 10) || 10);
	const span = minutes * 60 * 1000;
	if (isEditor) return Date.now() + span; // preview only, never persist.

	const key = `bpsmb_cd_${EleId || 'bpsmb'}`;
	let start = parseInt(localStorage.getItem(key) || '0', 10) || 0;
	if (!start) {
		start = Date.now();
		try { localStorage.setItem(key, String(start)); } catch (e) { /* storage disabled */ }
	}
	return start + span;
};

const Countdown = ({ config = {}, EleId, isEditor = false, onEnd }) => {
	const targetRef = useRef(getTarget(config, EleId, isEditor));
	const endedRef = useRef(false);
	const [remaining, setRemaining] = useState(Math.max(0, targetRef.current - Date.now()));

	useEffect(() => {
		const tick = () => {
			const left = Math.max(0, targetRef.current - Date.now());
			setRemaining(left);
			if (left <= 0 && !endedRef.current) {
				endedRef.current = true;
				clearInterval(iv);
				if (onEnd) onEnd();
			}
		};
		const iv = setInterval(tick, 1000);
		return () => clearInterval(iv);
	}, []);

	if (remaining <= 0) {
		return <div className="bpsmbTimer bpsmbTimer-ended">{config?.endText || __('This offer has expired.', 'smart-modal')}</div>;
	}

	const totalSec = Math.floor(remaining / 1000);
	const days = Math.floor(totalSec / 86400);
	const hours = Math.floor((totalSec % 86400) / 3600);
	const mins = Math.floor((totalSec % 3600) / 60);
	const secs = totalSec % 60;

	const units = [
		{ v: days, l: __('Days', 'smart-modal') },
		{ v: hours, l: __('Hrs', 'smart-modal') },
		{ v: mins, l: __('Min', 'smart-modal') },
		{ v: secs, l: __('Sec', 'smart-modal') },
	];

	return <div className="bpsmbTimer">
		{units.map((u, i) => <span className="bpsmbTimerUnit" key={i}>
			<span className="bpsmbTimerNum">{pad(u.v)}</span>
			<span className="bpsmbTimerLabel">{u.l}</span>
		</span>)}
	</div>;
};
export default Countdown;
