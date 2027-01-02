/**
 * Client-side display/targeting rules for Smart Modal.
 *
 * canDisplay(rules, EleId) decides whether a modal is allowed to show for the
 * current visitor/request. recordImpression(rules, EleId) is called when the
 * modal actually opens so frequency capping and new/returning detection work.
 *
 * All checks are storage/DOM based (no server round-trip). Storage failures
 * (private mode, disabled cookies) degrade gracefully to "allowed".
 */

const capKey = EleId => `bpsmb_cap_${EleId || 'bpsmb'}`;
const VISITED_KEY = 'bpsmb_visited';

let visitedMarked = false;

// Read once, before this page marks the browser: every modal on the page gets the same answer.
let hadVisited = null;
const hasVisitedBefore = () => {
	if (null === hadVisited) {
		try { hadVisited = !!localStorage.getItem(VISITED_KEY); } catch (e) { hadVisited = false; }
	}
	return hadVisited;
};

// Mark the browser as a returning visitor for future page loads, once per page.
const rememberVisit = () => {
	hasVisitedBefore();
	if (visitedMarked) return;
	visitedMarked = true;
	try { localStorage.setItem(VISITED_KEY, '1'); } catch (e) { /* storage disabled */ }
};

const currentDevice = () => {
	const w = window.innerWidth;
	if (w <= 576) return 'mobile';
	if (w <= 768) return 'tablet';
	return 'desktop';
};

const matchUrlParam = param => {
	const usp = new URLSearchParams(window.location.search);
	if (param.includes('=')) {
		const idx = param.indexOf('=');
		const key = param.slice(0, idx).trim();
		const val = param.slice(idx + 1).trim();
		return usp.get(key) === val;
	}
	return usp.has(param);
};

const readCap = EleId => {
	try {
		const raw = JSON.parse(localStorage.getItem(capKey(EleId)) || '{}');
		if (raw.resetAt && Date.now() >= raw.resetAt) return { shown: 0 };
		return { shown: raw.shown || 0, resetAt: raw.resetAt };
	} catch (e) {
		return { shown: 0 };
	}
};

export const canDisplay = (rules = {}, EleId) => {
	// The browser is only marked as visited for a modal that uses the visitor rule.
	const visitor = rules?.visitor || 'all';
	const markVisited = pass => {
		if ('all' !== visitor) rememberVisit();
		return pass;
	};

	// Device visibility
	const devices = rules?.devices || {};
	if (false === devices[currentDevice()]) return markVisited(false);

	// Scheduling window
	const sch = rules?.schedule || {};
	if (sch.enable) {
		const now = Date.now();
		if (sch.start && now < new Date(sch.start).getTime()) return markVisited(false);
		if (sch.end && now > new Date(sch.end).getTime()) return markVisited(false);
	}

	// New vs returning visitor (read before marking)
	if ('all' !== visitor) {
		const hasVisited = hasVisitedBefore();
		if ('new' === visitor && hasVisited) return markVisited(false);
		if ('returning' === visitor && !hasVisited) return markVisited(false);
	}

	// URL parameter / referrer targeting
	const param = (rules?.urlParam || '').trim();
	if (param) {
		const present = matchUrlParam(param);
		const mode = rules?.urlParamMode || 'show';
		if ('show' === mode && !present) return markVisited(false);
		if ('hide' === mode && present) return markVisited(false);
	}

	// Frequency capping
	if (rules?.capEnable && readCap(EleId).shown >= (rules?.capCount || 1)) return markVisited(false);

	return markVisited(true);
};

export const recordImpression = (rules = {}, EleId) => {
	if (!rules?.capEnable) return;
	const state = readCap(EleId);
	const shown = state.shown + 1;
	const data = { shown };
	if (shown >= (rules?.capCount || 1)) data.resetAt = Date.now() + (rules?.capDays || 7) * 86400000;
	else if (state.resetAt) data.resetAt = state.resetAt;
	try { localStorage.setItem(capKey(EleId), JSON.stringify(data)); } catch (e) { /* storage disabled */ }
};
