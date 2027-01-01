// Copies a modal's shortcode from the Smart Modal list.
function bpsmbHandleShortcode(id) {
	const box = document.getElementById('bpsmbFrontShortcode-' + id);
	const input = box.querySelector('input');
	const tooltip = box.querySelector('.bpsmbTooltip');
	input.select();
	input.setSelectionRange(0, input.value.length);

	const showCopied = () => {
		tooltip.textContent = wp.i18n.__('Copied Successfully!', 'smart-modal');
		setTimeout(() => {
			tooltip.textContent = wp.i18n.__('Copy To Clipboard', 'smart-modal');
		}, 1500);
	};
	const copySelection = () => {
		document.execCommand('copy');
		showCopied();
	};

	if (navigator.clipboard && navigator.clipboard.writeText) {
		navigator.clipboard.writeText(input.value).then(showCopied, copySelection);
	} else {
		copySelection();
	}
}

// The name used up to 1.4.2, kept for one release.
window.bsbHandleShortcode = bpsmbHandleShortcode;
