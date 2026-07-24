import { useState } from '@wordpress/element';
import { InspectorControls } from '@wordpress/block-editor';
import { TabPanel } from '@wordpress/components';
import { __ } from '@wordpress/i18n';

// Settings Components
import { tabController, updateData } from '../../../../../bpl-tools/utils/functions';
import { ProModal } from '../../../../../bpl-tools/ProControls';
import { generalStyleTabs } from '../../../utils/options';
import General from './General/General';
import Style from './Style/Style';
import Trigger from './Trigger/Trigger';

// Premium flag injected by the plugin (see enqueueBlockEditorAssets in
// smart-modal.php); false in the auto-generated free build.
const isPremium = typeof bpsmbpipecheck !== 'undefined' ? Boolean( bpsmbpipecheck ) : false;

const Settings = props => {
	const { attributes, setAttributes } = props;

	const [ proModalOpen, setProModalOpen ] = useState( false );
	const premiumProps = { isPremium, setIsProModalOpen: setProModalOpen };

	// update object
	const updateObject = (attr, key, val) => {
		const newAttr = { ...attributes[attr] };
		newAttr[key] = val;
		setAttributes({ [attr]: newAttr })
	}

	const updateObj = (property, val, ...props) => {
		setAttributes({ [property]: updateData(attributes[property], val, ...props) });
	}

	return <>
		<InspectorControls>

			<TabPanel className='bPlTabPanel' activeClass='activeTab' tabs={generalStyleTabs} onSelect={tabController}>{tab => <>
				{'general' === tab.name && <>
					<General {...props} updateObj={updateObj} updateObject={updateObject} />
				</>}

				{'trigger' === tab.name && <>
					<Trigger {...props} updateObj={updateObj} updateObject={updateObject} premiumProps={premiumProps} />
				</>}

				{'style' === tab.name && <>
					<Style {...props} updateObj={updateObj} updateObject={updateObject} />
				</>}
			</>}</TabPanel>

			<ProModal
				isProModalOpen={proModalOpen}
				setIsProModalOpen={setProModalOpen}
				link='https://bplugins.com/products/smart-modal/pricing'
				title={__( 'Unlock More with Smart Modal Pro!', 'smart-modal' )}
				description={__( 'Server-side page & user targeting, auto-display and more Pro features are just a click away.', 'smart-modal' )}
				features={[
					__( 'Auto-display modals site-wide — no shortcode needed', 'smart-modal' ),
					__( 'Target by page, post, post type, homepage & archive', 'smart-modal' ),
					__( 'Include / exclude location rules', 'smart-modal' ),
					__( 'Target by login status and user role', 'smart-modal' ),
					__( 'Priority support from the bPlugins team', 'smart-modal' ),
				]}
			/>
		</InspectorControls>
	</>;
};
export default Settings;
