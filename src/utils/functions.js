// Premium flag injected by the plugin (see enqueueBlockEditorAssets in
// smart-modal.php); false in the auto-generated free build.
export const isPremium = typeof bpsmbpipecheck !== 'undefined' ? Boolean( bpsmbpipecheck ) : false;

// Dashboard → Pricing tab. Built from the current admin URL so sites installed
// in a sub-directory (example.com/blog/wp-admin/) land on the right page.
export const pricingUrl = () => {
	const { href, origin } = window.location;
	const adminBase = href.includes( '/wp-admin/' ) ? href.split( '/wp-admin/' )[0] : origin;

	return `${adminBase}/wp-admin/edit.php?post_type=bpsmb&page=smart-modal#/pricing`;
};

// Where every Premium card's title links, to see the feature working.
export const DEMO_URL = 'https://bplugins.com/products/smart-modal/#demos';
