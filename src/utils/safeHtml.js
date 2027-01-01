// Cleans the modal description before it goes into innerHTML. PHP already runs wp_kses_post() on it; this is the same
// idea in the browser, for the editor preview and as a second check. Parsed in an inert <template>: nothing runs or loads.
import { sanitizeURL } from '../../../bpl-tools/utils/common';

const TAGS = 'a abbr address article aside audio b bdo big blockquote br caption cite code col colgroup dd del details dfn div dl dt em figcaption figure font footer h1 h2 h3 h4 h5 h6 header hgroup hr i img ins kbd li main mark nav ol p picture pre q s samp section small source span strike strong sub summary sup table tbody td tfoot th thead time tr track tt u ul var video wbr'.split(' ');

// Removed with their content. Any other tag goes, but its text stays.
const DROP = 'script style iframe frame frameset object embed applet template noscript noembed noframes svg math textarea select option button input form link meta base title head xmp plaintext canvas'.split(' ');

const ATTRS = 'align alt autoplay border cellpadding cellspacing cite class color colspan controls datetime dir download face height href id lang loading loop muted open playsinline poster preload rel reversed role rowspan scope size sizes span src srcset start style target title type valign value width'.split(' ');

const URLS = ['href', 'src', 'poster', 'cite'];

const clean = parent => [...parent.childNodes].forEach(node => {
	if (Node.TEXT_NODE === node.nodeType) return;
	if (Node.ELEMENT_NODE !== node.nodeType) {
		node.remove();
		return;
	}

	clean(node);

	const tag = node.tagName.toLowerCase();
	if (!TAGS.includes(tag)) {
		node.replaceWith(...node.childNodes);
		return;
	}

	[...node.attributes].forEach(({ name, value }) => {
		if (!ATTRS.includes(name) && !/^(aria|data)-[\w-]+$/.test(name)) {
			node.removeAttribute(name);
		} else if (URLS.includes(name) && !sanitizeURL(value)) {
			node.removeAttribute(name);
		}
	});
});

export const safeHtml = html => {
	const template = document.createElement('template');
	template.innerHTML = 'string' === typeof html ? html : '';

	template.content.querySelectorAll(DROP.join()).forEach(node => node.remove());
	clean(template.content);

	return template.innerHTML;
};
