// Webpack plugins for this plugin's build. bpl-tools (shared code, next to this folder) is not changed by them.
const postcss = require('postcss');

const onAssets = (compiler, name, stage, test, change) => {
	const { Compilation, sources } = compiler.webpack;
	compiler.hooks.thisCompilation.tap(name, compilation => {
		compilation.hooks.processAssets.tap({ name, stage: Compilation[stage] + 1 }, assets => {
			Object.keys(assets).filter(file => test.test(file)).forEach(file => {
				const before = assets[file].source().toString();
				const after = change(before, file, assets);
				if (after !== before) compilation.updateAsset(file, new sources.RawSource(after));
			});
		});
	});
};

// Each *.asset.php starts with the ABSPATH check, so opening one directly does nothing. It still returns its array.
class AssetGuard {
	apply(compiler) {
		const guard = "<?php if ( ! defined( 'ABSPATH' ) ) { exit; } ";
		onAssets(compiler, 'BpsmbAssetGuard', 'PROCESS_ASSETS_STAGE_ANALYSE', /\.asset\.php$/, php => php.startsWith('<?php ') && !php.startsWith(guard) ? guard + php.slice(6) : php);
	}
}

// Keeps the editor and dashboard CSS to what this plugin shows: rules with a class the script next to the CSS file never
// uses are dropped, and a rule that would reach other blocks or WordPress screens is limited to this plugin's own panels.
const OWN = ':where(.bPlTabPanel, .bPlPanelBody, .bPlDropdownPopover, .wp-block-bpsmb-smart-modal-block)';
const LIBRARY_CLASS = /^(bPl|bpl|fc[A-Z]|pricing|settings)/;

class SharedCss {
	apply(compiler) {
		onAssets(compiler, 'BpsmbSharedCss', 'PROCESS_ASSETS_STAGE_OPTIMIZE_SIZE', /^(index|admin-dashboard)\.css$/, (css, file, assets) => {
			const js = assets[file.replace('.css', '.js')]?.source().toString() || '';
			const editor = 'index.css' === file;
			const used = new Map();
			const isUsed = cls => {
				if (!used.has(cls)) used.set(cls, new RegExp(`(^|[^\\w-])${cls}(?![\\w-])`).test(js));
				return used.get(cls);
			};
			// fcPlanFree and fcPlanPro are put together at run time.
			const isDead = selector => [...selector.matchAll(/\.([A-Za-z][\w-]*)/g)].some(([, cls]) => LIBRARY_CLASS.test(cls) && !/^fcPlan(Free|Pro)$/.test(cls) && !isUsed(cls));
			const inKeyframes = rule => 'atrule' === rule.parent?.type && /keyframes$/i.test(rule.parent.name);

			const root = postcss.parse(css);
			root.walkRules(rule => {
				if (inKeyframes(rule)) return;
				const selectors = rule.selectors.map(s => s.trim()).filter(s => !isDead(s) && !/\.css-[a-z0-9]+-|\.editor-styles-wrapper|svg\.bPlBlockIcon/.test(s)).map(s => {
					if (!editor || /bpsmb|\.bPl[A-Z]/.test(s)) return s;
					return `${OWN} ${s}`;
				});
				if (selectors.length) rule.selectors = selectors;
				else rule.remove();
			});

			const rest = root.toString();
			root.walkAtRules(/keyframes$/i, atRule => {
				const name = atRule.params.trim();
				if (!new RegExp(`animation(-name)?\\s*:[^;}]*(?<![\\w-])${name}(?![\\w-])`).test(rest) && !isUsed(name)) {
					atRule.remove();
				} else if (!name.startsWith('bpsmb')) {
					atRule.params = `bpsmb-${name}`;
					root.walkDecls(/^(-webkit-)?animation(-name)?$/i, decl => {
						decl.value = decl.value.replace(new RegExp(`(?<![\\w-])${name}(?![\\w-])`, 'g'), `bpsmb-${name}`);
					});
				}
			});
			root.walkAtRules(atRule => {
				if (atRule.nodes && !atRule.nodes.length) atRule.remove();
			});
			return root.toString();
		});
	}
}

module.exports = { AssetGuard, SharedCss };
