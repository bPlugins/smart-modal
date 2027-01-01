const path = require('path');
const defaultConfig = require('@wordpress/scripts/config/webpack.config');
const ESLintPlugin = require('eslint-webpack-plugin');
const { AssetGuard, SharedCss } = require('./tools/webpack-plugins');

// The packages bpl-tools imports come from this plugin's node_modules, at the versions package-lock.json pins, so the
// build is the same whatever bpl-tools' own node_modules holds.
const SHARED = ['immer', '@dnd-kit/core', '@dnd-kit/sortable', '@dnd-kit/utilities', '@dnd-kit/modifiers', 'react-ace', 'ace-builds'];

const plugins = defaultConfig.plugins.filter(p => {
	if (Object.values(p).length === 2 && Object.values(p)?.[1]['filename'] && Object.values(p)?.[1]['filename'] === '[name]-rtl.css') {
		return false;
	}
	return true;
});

module.exports = {
	...defaultConfig,
	resolve: {
		...defaultConfig.resolve,
		alias: {
			...defaultConfig.resolve?.alias,
			...Object.fromEntries(SHARED.map(pkg => [pkg, path.resolve(__dirname, 'node_modules', pkg)])),
		},
	},
	entry: {
		...defaultConfig.entry(),
		'admin-dashboard': './src/admin/dashboard.js',
	},
	plugins: [
		...plugins,
		new ESLintPlugin(),
		new AssetGuard(),
		new SharedCss(),
	],
	optimization: {
		...defaultConfig.optimization,
		splitChunks: false,
	},
};
