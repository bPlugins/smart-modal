import { __ } from '@wordpress/i18n';
import { PremiumBadge, PremiumPanel } from '../../../../../../bpl-tools/ProControls';
import { Notice } from '../../../../../../bpl-tools/Components';
import { PanelBody } from './AccordionPanel';
import { pricingUrl, DEMO_URL } from '../../../../utils/functions';

// A panel whose whole contents are Premium — crown badge in the title, upsell card inside.
const ProPanel = ( { title, proTitle, description, initialOpen = false, demoUrl = DEMO_URL } ) => {
	return <PanelBody className='bPlPanelBody bpsmbPanelBody bpsmbProPanel' title={<>{title}<PremiumBadge /></>} initialOpen={initialOpen}>
		<PremiumPanel
			title={proTitle || title}
			description={description}
			pricingUrl={pricingUrl()}
			demoUrl={demoUrl}
			buttonLabel={__( 'Get Pro', 'smart-modal' )}
		/>
	</PanelBody>;
};
export default ProPanel;

// Inline upsell for a single Pro option inside a free panel.
export const ProNotice = ( { children, className = 'mt10' } ) => {
	return <Notice className={`bpsmbProNotice ${className}`} status='premium' isIcon>
		{children}{' '}
		<a href={pricingUrl()} target='_blank' rel='noopener noreferrer'>{__( 'Get Pro', 'smart-modal' )} &rarr;</a>
	</Notice>;
};
