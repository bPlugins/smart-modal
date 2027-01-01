// bpl-tools strings get this plugin's text domain, and every JS string goes to languages/smart-modal-js.pot while it builds
// (see ../bpl-tools/i18n/readme.md).
require('fs').mkdirSync(require('path').join(__dirname, 'languages'), { recursive: true });

module.exports = {
	presets: ['@wordpress/babel-preset-default'],
	plugins: [
		['../bpl-tools/i18n/babel-plugin-text-domain', { domain: 'smart-modal' }],
		['@wordpress/babel-plugin-makepot', { output: 'languages/smart-modal-js.pot' }]
	]
};
