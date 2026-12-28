import { __ } from '@wordpress/i18n';
import { ToggleControl, SelectControl, RangeControl, TextControl, CheckboxControl } from '@wordpress/components';
import { PanelBody } from '../Panel/AccordionPanel';
import { CustomCodeEditor, Label, InlineDetailMediaUpload } from '../../../../../../bpl-tools/Components';
import { triggerTypeOpt, animationTypeOpt, modalPositionOpt, visitorOpt, urlParamModeOpt, displayModeOpt, cornerOpt, barPositionOpt, sizePresetOpt, closePositionOpt, closeSourceOpt, countdownModeOpt } from '../../../../utils/options';
import Targeting from '../Targeting/Targeting';
import ProPanel, { ProNotice } from '../Panel/ProPanel';

const Trigger = ({ attributes, setAttributes, updateObject, updateObj, premiumProps = {} }) => {
	const { trigger, advanced, modal, content, displayRules = {}, layout = {}, closeIcon = {}, countdown = {} } = attributes;
	const devices = displayRules?.devices || {};
	const schedule = displayRules?.schedule || {};

	const { isPremium = false } = premiumProps;

	// Multiple-trigger (OR) options: every automatic type except the primary one.
	const primaryTrigger = trigger?.type || 'click';
	const combined = trigger?.combine || [];
	const combineOpts = triggerTypeOpt.filter(o => 'click' !== o.value && o.value !== primaryTrigger);
	const toggleCombine = val => updateObject('trigger', 'combine', combined.includes(val) ? combined.filter(v => v !== val) : [...combined, val]);

	const proTag = <span className='labelPro'>{__('Pro', 'smart-modal')}</span>;

	return <>
		<PanelBody className='bPlPanelBody bpsmbPanelBody' title={__('Trigger', 'smart-modal')} initialOpen={true}>

			<SelectControl label={__('Open Modal', 'smart-modal')} labelPosition='side' value={trigger?.type} options={triggerTypeOpt} onChange={val => updateObject('trigger', 'type', val)} help={__('Controls WHEN the modal opens. Choose an automatic type (Page Load, Time Delay, Scroll, etc.) if you want it to open without a click — Display Rules below only filter WHO sees it, they never open the modal by themselves.', 'smart-modal')} />

			{'delay' === trigger?.type && <RangeControl label={__('Delay (seconds)', 'smart-modal')} value={trigger?.delay} onChange={val => updateObject('trigger', 'delay', val)} min={1} max={60} />}

			{'scroll' === trigger?.type && <RangeControl label={__('Scroll Depth (%)', 'smart-modal')} value={trigger?.scrollDepth ?? 50} onChange={val => updateObject('trigger', 'scrollDepth', val)} min={1} max={100} />}

			{'inactivity' === trigger?.type && <RangeControl label={__('Idle Time (seconds)', 'smart-modal')} value={trigger?.idleSec ?? 30} onChange={val => updateObject('trigger', 'idleSec', val)} min={1} max={300} />}

			{'inview' === trigger?.type && <TextControl label={__('Element Selector', 'smart-modal')} help={__('CSS selector to watch, e.g. #footer or .pricing-table', 'smart-modal')} value={trigger?.viewSelector || ''} onChange={val => updateObject('trigger', 'viewSelector', val)} />}

			{'selector' === trigger?.type && <TextControl label={__('Click Target Selector', 'smart-modal')} help={__('Any existing element opens the modal, e.g. .menu-item-42 a or #buy-now', 'smart-modal')} value={trigger?.clickSelector || ''} onChange={val => updateObject('trigger', 'clickSelector', val)} />}

			{'pageCount' === trigger?.type && <RangeControl label={__('Show After N Page Views', 'smart-modal')} value={trigger?.pageCount ?? 3} onChange={val => updateObject('trigger', 'pageCount', val)} min={1} max={50} />}

			{'siteTime' === trigger?.type && <RangeControl label={__('Time on Site (seconds)', 'smart-modal')} value={trigger?.siteTimeSec ?? 60} onChange={val => updateObject('trigger', 'siteTimeSec', val)} min={5} max={1800} step={5} />}

			{'exit' === trigger?.type && <p className='bpsmbHelp'>{__('The modal opens when the visitor moves the mouse to leave through the top of the page (desktop).', 'smart-modal')}</p>}

			{'click' !== trigger?.type && <ToggleControl className='mb20' label={__('Show only once per session', 'smart-modal')} help={__('Applies to automatic triggers only. Shows once per browser tab session; closing the tab resets it. Manual clicks and #hash links always open.', 'smart-modal')} checked={trigger?.showOnce} onChange={val => updateObject('trigger', 'showOnce', val)} />}

			{'click' !== trigger?.type && <ToggleControl className='mb20' label={__('Hide trigger element', 'smart-modal')} help={__('Hide the button/link/image — modal will only open automatically.', 'smart-modal')} checked={trigger?.hideTriggerEl} onChange={val => updateObject('trigger', 'hideTriggerEl', val)} />}

			<TextControl label={__('URL Hash ID', 'smart-modal')} help={__('Optional deep-link. e.g. "offer" opens this modal when the URL ends with #offer (the hash, not a ?query). This is different from the URL Parameter rule below.', 'smart-modal')} value={trigger?.hashId} onChange={val => updateObject('trigger', 'hashId', val)} />

			<Label className='mb5'>{isPremium ? __('Also open on (combine — OR)', 'smart-modal') : <>{__('Combine multiple triggers', 'smart-modal')} {proTag}</>}</Label>
			{isPremium
				? <>
					<p className='bpsmbHelp'>{__('The modal opens as soon as ANY selected trigger fires (in addition to the primary one above).', 'smart-modal')}</p>
					{combineOpts.map(o => <CheckboxControl key={o.value} label={o.label} checked={combined.includes(o.value)} onChange={() => toggleCombine(o.value)} />)}
				</>
				: <ProNotice>{__('Combine several triggers with OR logic (e.g. exit-intent OR 60% scroll) in the Pro version.', 'smart-modal')}</ProNotice>}

		</PanelBody>

		<PanelBody className='bPlPanelBody bpsmbPanelBody' title={__('Animation & Position', 'smart-modal')} initialOpen={false}>

			<SelectControl label={__('Animation', 'smart-modal')} labelPosition='side' value={advanced?.animationType} options={animationTypeOpt} onChange={val => updateObject('advanced', 'animationType', val)} />

			{'none' !== advanced?.animationType && <RangeControl label={__('Animation Duration (ms)', 'smart-modal')} value={advanced?.animationDuration} onChange={val => updateObject('advanced', 'animationDuration', val)} min={100} max={2000} step={50} />}

			<SelectControl label={__('Modal Position', 'smart-modal')} labelPosition='side' value={modal?.position} options={modalPositionOpt} onChange={val => updateObject('modal', 'position', val)} />

		</PanelBody>

		<PanelBody className='bPlPanelBody bpsmbPanelBody' title={__('Close Behavior', 'smart-modal')} initialOpen={false}>

			<ToggleControl className='mb20' label={__('Show close icon', 'smart-modal')} checked={closeIcon?.show} onChange={val => updateObject('closeIcon', 'show', val)} />

			{false !== closeIcon?.show && <>
				<Label className='mb5'>{isPremium ? __('Close icon — position & style', 'smart-modal') : <>{__('Custom close icon & position', 'smart-modal')} {proTag}</>}</Label>
				{isPremium
					? <>
						<SelectControl label={__('Position', 'smart-modal')} labelPosition='side' value={closeIcon?.position || 'tr'} options={closePositionOpt} onChange={val => updateObject('closeIcon', 'position', val)} />
						<ToggleControl className='mb20' label={__('Place just outside the modal', 'smart-modal')} checked={!!closeIcon?.outside} onChange={val => updateObject('closeIcon', 'outside', val)} />
						<SelectControl label={__('Icon source', 'smart-modal')} labelPosition='side' value={closeIcon?.source || 'default'} options={closeSourceOpt} onChange={val => updateObject('closeIcon', 'source', val)} />
						{'image' === closeIcon?.source && <InlineDetailMediaUpload className='mb20' label={__('Close image', 'smart-modal')} value={closeIcon?.image} onChange={val => updateObject('closeIcon', 'image', val)} />}
					</>
					: <ProNotice>{__('Move the close icon to any corner (or outside the box) and use your own image in the Pro version.', 'smart-modal')}</ProNotice>}
			</>}

			<ToggleControl className='mb20' label={__('Close on overlay click', 'smart-modal')} checked={advanced?.closeOnOverlay} onChange={val => updateObject('advanced', 'closeOnOverlay', val)} />

			<ToggleControl className='mb20' label={__('Close on ESC key', 'smart-modal')} checked={advanced?.closeOnEsc} onChange={val => updateObject('advanced', 'closeOnEsc', val)} />

			<RangeControl label={__('Auto Close (seconds, 0 = off)', 'smart-modal')} value={advanced?.autoCloseSec} onChange={val => updateObject('advanced', 'autoCloseSec', val)} min={0} max={120} />

			{advanced?.autoCloseSec > 0 && <ToggleControl className='mb20' label={__('Show countdown', 'smart-modal')} checked={advanced?.showCountdown} onChange={val => updateObject('advanced', 'showCountdown', val)} />}

			<TextControl label={__('Secondary Dismiss Button Text', 'smart-modal')} help={__('Optional. e.g. "No, thanks" — leave empty to hide.', 'smart-modal')} value={content?.secondaryText} onChange={val => updateObj('content', val, 'secondaryText')} />

		</PanelBody>

		<PanelBody className='bPlPanelBody bpsmbPanelBody' title={__('Layout & Display Mode', 'smart-modal')} initialOpen={false}>

			<SelectControl label={__('Display Mode', 'smart-modal')} labelPosition='side' value={layout?.displayMode || 'modal'} options={displayModeOpt} onChange={val => updateObject('layout', 'displayMode', val)} />

			{'slidein' === layout?.displayMode && <SelectControl label={__('Corner', 'smart-modal')} labelPosition='side' value={layout?.slideCorner || 'br'} options={cornerOpt} onChange={val => updateObject('layout', 'slideCorner', val)} />}

			{'bar' === layout?.displayMode && <SelectControl label={__('Bar Position', 'smart-modal')} labelPosition='side' value={layout?.barPosition || 'top'} options={barPositionOpt} onChange={val => updateObject('layout', 'barPosition', val)} />}

			{('modal' === (layout?.displayMode || 'modal')) && <SelectControl label={__('Size Preset', 'smart-modal')} labelPosition='side' value={layout?.sizePreset || 'custom'} options={sizePresetOpt} onChange={val => updateObject('layout', 'sizePreset', val)} />}

			<RangeControl label={__('Overlay Blur (px)', 'smart-modal')} value={layout?.overlayBlur ?? 0} onChange={val => updateObject('layout', 'overlayBlur', val)} min={0} max={20} />

			<ToggleControl className='mb20' label={__('Floating trigger button', 'smart-modal')} help={__('Pin the trigger button to a screen corner.', 'smart-modal')} checked={!!layout?.floatEnable} onChange={val => updateObject('layout', 'floatEnable', val)} />

			{layout?.floatEnable && <SelectControl label={__('Float Position', 'smart-modal')} labelPosition='side' value={layout?.floatPosition || 'br'} options={cornerOpt} onChange={val => updateObject('layout', 'floatPosition', val)} />}

		</PanelBody>

		<PanelBody className='bPlPanelBody bpsmbPanelBody' title={__('Display Rules', 'smart-modal')} initialOpen={false}>

			<Label className='mb5'>{__('Show on devices', 'smart-modal')}</Label>
			<ToggleControl className='mb20' label={__('Desktop', 'smart-modal')} checked={false !== devices.desktop} onChange={val => updateObject('displayRules', 'devices', { ...devices, desktop: val })} />
			<ToggleControl className='mb20' label={__('Tablet', 'smart-modal')} checked={false !== devices.tablet} onChange={val => updateObject('displayRules', 'devices', { ...devices, tablet: val })} />
			<ToggleControl className='mb20' label={__('Mobile', 'smart-modal')} checked={false !== devices.mobile} onChange={val => updateObject('displayRules', 'devices', { ...devices, mobile: val })} />

			<SelectControl label={__('Visitor', 'smart-modal')} labelPosition='side' value={displayRules?.visitor || 'all'} options={visitorOpt} onChange={val => updateObject('displayRules', 'visitor', val)} />

			<ToggleControl className='mb20' label={__('Limit how often it shows', 'smart-modal')} help={__('Frequency cap. Counts how many times each visitor has seen the modal and pauses it after the limit. Stored in the browser — clearing site data or using a new browser resets the count.', 'smart-modal')} checked={!!displayRules?.capEnable} onChange={val => updateObject('displayRules', 'capEnable', val)} />

			{displayRules?.capEnable && <>
				<RangeControl label={__('Max times to show', 'smart-modal')} value={displayRules?.capCount ?? 1} onChange={val => updateObject('displayRules', 'capCount', val)} min={1} max={20} />
				<RangeControl label={__('Then pause for (days)', 'smart-modal')} value={displayRules?.capDays ?? 7} onChange={val => updateObject('displayRules', 'capDays', val)} min={1} max={365} />
			</>}

			<TextControl label={__('URL Parameter', 'smart-modal')} help={
				<span className='bpsmbUrlParamHelp'>
					{__('Works together with “Open Modal” above — that decides WHEN the modal opens, this only decides WHO gets to see it. So keep an automatic Open Modal type (Page Load, Time Delay, Scroll…); this box never opens the modal on its own.', 'smart-modal')}
					<br /><br />
					<strong>{__('Matches against the URL query string (the ?key=value part). Values that work:', 'smart-modal')}</strong>
					<br />• {__('Empty — show to everyone (no filter).', 'smart-modal')}
					<br />• <code>utm_source</code> — {__('show only if this parameter exists, any value.', 'smart-modal')}
					<br />• <code>utm_source=facebook</code> — {__('show only when the value is exactly “facebook”.', 'smart-modal')}
					<br /><br />
					{__('Note: this reads the ?query string, not the #hash (that is the separate “URL Hash ID” field).', 'smart-modal')}
				</span>
			} value={displayRules?.urlParam || ''} onChange={val => updateObject('displayRules', 'urlParam', val)} />

			{displayRules?.urlParam && <SelectControl label={__('When matched', 'smart-modal')} labelPosition='side' value={displayRules?.urlParamMode || 'show'} options={urlParamModeOpt} onChange={val => updateObject('displayRules', 'urlParamMode', val)} />}

			<ToggleControl className='mb20' label={__('Schedule (campaign window)', 'smart-modal')} help={__('Only show the modal between a start and end time. Must be toggled ON for the dates to take effect. Times use the visitor’s local browser time, not server time.', 'smart-modal')} checked={!!schedule.enable} onChange={val => updateObject('displayRules', 'schedule', { ...schedule, enable: val })} />

			{schedule.enable && <>
				<TextControl type='datetime-local' label={__('Start', 'smart-modal')} value={schedule.start || ''} onChange={val => updateObject('displayRules', 'schedule', { ...schedule, start: val })} />
				<TextControl type='datetime-local' label={__('End', 'smart-modal')} value={schedule.end || ''} onChange={val => updateObject('displayRules', 'schedule', { ...schedule, end: val })} />
			</>}

		</PanelBody>

		{isPremium ? <PanelBody className='bPlPanelBody bpsmbPanelBody' title={__('Countdown Timer', 'smart-modal')} initialOpen={false}>
			<ToggleControl className='mb20' label={__('Show countdown timer inside the modal', 'smart-modal')} checked={!!countdown?.enable} onChange={val => updateObject('countdown', 'enable', val)} />

			{countdown?.enable && <>
				<SelectControl label={__('Mode', 'smart-modal')} labelPosition='side' value={countdown?.mode || 'evergreen'} options={countdownModeOpt} onChange={val => updateObject('countdown', 'mode', val)} />

				{'fixed' === (countdown?.mode || 'evergreen')
					? <TextControl type='datetime-local' label={__('Deadline', 'smart-modal')} help={__('Everyone sees the same end time.', 'smart-modal')} value={countdown?.datetime || ''} onChange={val => updateObject('countdown', 'datetime', val)} />
					: <RangeControl label={__('Minutes per visitor', 'smart-modal')} help={__('A personal timer that starts on each visitor\'s first view.', 'smart-modal')} value={countdown?.minutes ?? 10} onChange={val => updateObject('countdown', 'minutes', val)} min={1} max={1440} />}

				<TextControl label={__('Expired message', 'smart-modal')} value={countdown?.endText || ''} onChange={val => updateObject('countdown', 'endText', val)} />

				<ToggleControl className='mb20' label={__('Close modal when the timer ends', 'smart-modal')} checked={!!countdown?.closeOnEnd} onChange={val => updateObject('countdown', 'closeOnEnd', val)} />
			</>}
		</PanelBody> : <ProPanel
			title={__('Countdown Timer', 'smart-modal')}
			proTitle={__('Countdown Timer for Urgency', 'smart-modal')}
			description={__('Add an urgency countdown inside the modal — a fixed deadline everyone shares, or an evergreen timer that starts on each visitor’s first view. Show a custom message or close the modal when time runs out.', 'smart-modal')}
		/>}

		<Targeting attributes={attributes} setAttributes={setAttributes} premiumProps={premiumProps} />

		<PanelBody className='bPlPanelBody bpsmbPanelBody' title={__('Advanced', 'smart-modal')} initialOpen={false}>

			<RangeControl label={__('Z-Index', 'smart-modal')} value={modal?.zIndex} onChange={val => updateObject('modal', 'zIndex', val)} min={1} max={999999} />

			<Label className='mb5'>{__('Custom CSS', 'smart-modal')}</Label>
			<CustomCodeEditor height='200px' value={advanced?.customCSS} onChange={val => updateObject('advanced', 'customCSS', val)} />

		</PanelBody>
	</>
}
export default Trigger;
