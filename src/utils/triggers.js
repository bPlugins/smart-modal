/**
 * Front-end trigger engine for Smart Modal.
 *
 * setupTrigger(trigger, open) wires up the listener(s) for the selected trigger
 * type and returns a cleanup function. `open` is the block's guarded opener
 * (it already respects "show once per session"). The 'click' type is handled by
 * the trigger element itself, so it is a no-op here.
 *
 * Page-view and cumulative site-time counters are shared across every modal on
 * the page via module-level guards, so N modals never inflate the counts.
 */

import { local, session } from './storage';

// --- shared page-view counter (localStorage, persists across visits) ---
let pvCounted = false;
const getPageViews = () => {
	const key = 'bpsmb_page_views';
	let n = parseInt(local.get(key) || '0', 10) || 0;
	if (!pvCounted) {
		n += 1;
		local.set(key, String(n));
		pvCounted = true;
	}
	return n;
};

// --- shared cumulative time-on-site ticker (sessionStorage, this session) ---
let siteTimerStarted = false;
const siteTimeKey = 'bpsmb_site_seconds';
const startSiteTimer = () => {
	if (siteTimerStarted) return;
	siteTimerStarted = true;
	setInterval(() => {
		const n = (parseInt(session.get(siteTimeKey) || '0', 10) || 0) + 1;
		session.set(siteTimeKey, String(n));
	}, 1000);
};
const getSiteSeconds = () => parseInt(session.get(siteTimeKey) || '0', 10) || 0;

export const setupTrigger = (trigger = {}, open) => {
	const type = trigger?.type || 'click';
	const cleanups = [];
	const on = (target, ev, fn, opts) => {
		target.addEventListener(ev, fn, opts);
		cleanups.push(() => target.removeEventListener(ev, fn, opts));
	};

	// Scroll, exit, inactivity and in-view fire again and again: they open the modal once per page view, so a visitor
	// who closed it is left alone and counts once. A click on the chosen element always opens it.
	if ('selector' !== type) {
		const show = open;
		let isDone = false;
		open = () => {
			if (isDone) return;
			isDone = true;
			show();
		};
	}

	switch (type) {
		case 'load':
			open();
			break;

		case 'delay': {
			const t = setTimeout(open, (trigger?.delay || 0) * 1000);
			cleanups.push(() => clearTimeout(t));
			break;
		}

		case 'scroll': {
			const target = trigger?.scrollDepth || 50;
			const onScroll = () => {
				const el = document.documentElement;
				const scrolled = el.scrollTop || document.body.scrollTop || 0;
				const height = el.scrollHeight - el.clientHeight;
				const percent = height > 0 ? (scrolled / height) * 100 : 100;
				if (percent >= target) open();
			};
			on(window, 'scroll', onScroll, { passive: true });
			onScroll();
			break;
		}

		case 'exit': {
			// Desktop exit-intent: pointer leaves through the top of the viewport.
			const onLeave = (e) => { if (e.clientY <= 0) open(); };
			on(document, 'mouseout', onLeave);
			break;
		}

		case 'inactivity': {
			const sec = trigger?.idleSec || 30;
			let timer;
			const reset = () => {
				clearTimeout(timer);
				timer = setTimeout(open, sec * 1000);
			};
			['mousemove', 'keydown', 'scroll', 'touchstart', 'click'].forEach(ev => on(window, ev, reset, { passive: true }));
			reset();
			cleanups.push(() => clearTimeout(timer));
			break;
		}

		case 'inview': {
			const sel = (trigger?.viewSelector || '').trim();
			if (sel && 'IntersectionObserver' in window) {
				let targets = [];
				try { targets = document.querySelectorAll(sel); } catch (e) { targets = []; }
				if (targets.length) {
					const io = new IntersectionObserver(entries => {
						entries.forEach(entry => { if (entry.isIntersecting) open(); });
					}, { threshold: 0.1 });
					targets.forEach(t => io.observe(t));
					cleanups.push(() => io.disconnect());
				}
			}
			break;
		}

		case 'selector': {
			const sel = (trigger?.clickSelector || '').trim();
			if (sel) {
				const onClick = (e) => {
					let match = false;
					try { match = e.target.closest(sel); } catch (err) { match = false; }
					if (match) { e.preventDefault(); open(); }
				};
				on(document, 'click', onClick);
			}
			break;
		}

		case 'pageCount':
			if (getPageViews() >= (trigger?.pageCount || 3)) open();
			break;

		case 'siteTime': {
			const need = trigger?.siteTimeSec || 60;
			startSiteTimer();
			if (getSiteSeconds() >= need) { open(); break; }
			const iv = setInterval(() => {
				if (getSiteSeconds() >= need) { clearInterval(iv); open(); }
			}, 1000);
			cleanups.push(() => clearInterval(iv));
			break;
		}

		default:
			break; // 'click' — handled by the trigger element
	}

	return () => cleanups.forEach(fn => fn());
};
