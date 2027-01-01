import { useState } from 'react';
import { __ } from '@wordpress/i18n';
import { produce } from 'immer';
import { Button, __experimentalBoxControl as BoxControl, RangeControl, __experimentalUnitControl as UnitControl, PanelRow, __experimentalBorderBoxControl as BorderBoxControl, SelectControl, ToggleControl } from '@wordpress/components';
import { PanelBody } from '../Panel/AccordionPanel';
import { Typography, ColorsControl, ShadowControl, Label, ColorControl } from '../../../../../../bpl-tools/Components';
import { BDevice } from '../../../../../../bpl-tools/Components/Deprecated';
import { pxUnit, emUnit, perUnit } from '../../../../../../bpl-tools/utils/options';
import { titleTag, stylePresets } from '../../../../utils/options';

const Style = ({ attributes, updateObject, setAttributes }) => {

    const [device, setDevice] = useState('desktop');
    const { button, modal, title, closeIcon } = attributes;
    const { typo, colors, hoverColors, padding, radius, shadow, hShadow, borders } = button;
    const { width, maxHeight } = modal;

    const applyPreset = preset => setAttributes({
        button: { ...button, colors: preset.button.colors, hoverColors: preset.button.hoverColors, borders: preset.button.borders },
        modal: { ...modal, outSColor: preset.modal.outSColor, inSColor: preset.modal.inSColor, borders: preset.modal.borders },
        title: { ...title, color: preset.title.color },
        closeIcon: { ...closeIcon, color: preset.closeIcon.color, hColor: preset.closeIcon.hColor }
    });

    return <>
        <PanelBody className='bPlPanelBody bpsmbPanelBody' title={__('Presets', 'smart-modal')} initialOpen={false}>
            <PanelRow>
                <Button variant='secondary' onClick={() => applyPreset(stylePresets.light)}>{__('Light', 'smart-modal')}</Button>
                <Button variant='secondary' onClick={() => applyPreset(stylePresets.dark)}>{__('Dark', 'smart-modal')}</Button>
                <Button variant='secondary' onClick={() => applyPreset(stylePresets.brand)}>{__('Brand', 'smart-modal')}</Button>
            </PanelRow>
        </PanelBody>

        <PanelBody className='bPlPanelBody bpsmbPanelBody' title={__('Button', 'smart-modal')} initialOpen={true}>

            <Typography className='bPlMT10' label={__('Typography', 'smart-modal')} value={typo} onChange={val => updateObject("button", "typo", val)} produce={produce} />

            <ColorsControl className='bPlMB20' label={__('Colors', 'smart-modal')} value={colors} onChange={val => updateObject("button", "colors", val)} />

            <ColorControl className="bPlMT20" label={__('Hover Text Color', 'smart-modal')} value={hoverColors?.color} onChange={val => updateObject("button", "hoverColors", { ...hoverColors, color: val })} />

            <ColorControl className="bPlMT20" label={__('Hover Background Color', 'smart-modal')} value={hoverColors?.bg} onChange={val => updateObject("button", "hoverColors", { ...hoverColors, bg: val })} />

            <BorderBoxControl label={__('Borders', 'smart-modal')} onChange={val => updateObject("button", "borders", val)} value={borders} />

            <BoxControl label={__('Padding', 'smart-modal')} values={padding} onChange={val => updateObject("button", "padding", val)} resetValues={{ top: "16px", right: "16px", bottom: "16px", left: "16px" }} units={[pxUnit(3), emUnit(2)]} />

            <RangeControl label={__('Radius', 'smart-modal')} value={radius} onChange={(val) => updateObject("button", "radius", val)} min={1} />

            <ShadowControl className="bPlMT20" label={__('Shadow:', 'smart-modal')} value={shadow} onChange={val => updateObject("button", "shadow", val)} produce={produce} />

            <ShadowControl className="bPlMT20" label={__('Hover Shadow:', 'smart-modal')} value={hShadow} onChange={val => updateObject("button", "hShadow", val)} produce={produce} />

        </PanelBody>

        <PanelBody className='bPlPanelBody bpsmbPanelBody' title={__('Modal', 'smart-modal')} initialOpen={false}>

            {/* Height define option  */}
            <PanelRow className='bPlMT0'>
                <Label className=''>{__('Responsive', 'smart-modal')}</Label>
                <BDevice device={device} onChange={val => setDevice(val)} />
            </PanelRow>

            <UnitControl className='bPlMB20' label={__('Width', 'smart-modal')} labelPosition='left' value={width[device]} onChange={val => { setAttributes({ modal: { ...modal, width: { ...width, [device]: val } } }) }} units={[pxUnit(500), perUnit(50)]} isResetValueOnUnitChange={true} beforeIcon='grid-view' />

            <UnitControl className='bPlMB20' label={__('Max Height', 'smart-modal')} labelPosition='left' value={maxHeight?.[device]} onChange={val => { setAttributes({ modal: { ...modal, maxHeight: { ...maxHeight, [device]: val } } }) }} units={[pxUnit(1000), { value: 'vh', label: 'vh', default: 90 }]} isResetValueOnUnitChange={true} beforeIcon='grid-view' />

            <BorderBoxControl label={__('Borders', 'smart-modal')} onChange={val => updateObject("modal", "borders", val)} value={modal?.borders} />

            <RangeControl label={__('Radius', 'smart-modal')} value={modal?.radius} onChange={(val) => updateObject("modal", "radius", val)} min={1} />

            <BoxControl label={__('Padding', 'smart-modal')} values={modal?.padding} onChange={val => updateObject("modal", "padding", val)} resetValues={{ top: "20px", right: "20px", bottom: "20px", left: "20px" }} units={[pxUnit(3), emUnit(2)]} />

            <ColorControl className="bPlMT20" label={__('Out Side Color', 'smart-modal')} value={modal?.outSColor} onChange={val => updateObject("modal", "outSColor", val)} />

            <ColorControl className="bPlMT20" label={__('In Side Color', 'smart-modal')} value={modal?.inSColor} onChange={val => updateObject("modal", "inSColor", val)} />

            <RangeControl label={__('Close Icon Size', 'smart-modal')} value={closeIcon?.size} onChange={(val) => updateObject("closeIcon", "size", val)} min={12} max={60} />

            <ColorControl className="bPlMT20" label={__('Close Icon Color', 'smart-modal')} value={closeIcon?.color} onChange={val => updateObject("closeIcon", "color", val)} />

            <ColorControl className="bPlMT20" label={__('Hover Close Icon Color', 'smart-modal')} value={closeIcon?.hColor} onChange={val => updateObject("closeIcon", "hColor", val)} />

        </PanelBody>

        <PanelBody className='bPlPanelBody bpsmbPanelBody' title={__('Title', 'smart-modal')} initialOpen={false}>

            <ToggleControl className='bPlMB20' label={__('Hide Title', 'smart-modal')} checked={title?.hide} onChange={val => updateObject('title', 'hide', val)} />

            <SelectControl label={__('Tag', 'smart-modal')} options={titleTag} labelPosition='left' value={title?.tag || 'h2'} onChange={val => updateObject('title', 'tag', val)} />

            <Typography className='bPlMT10' label={__('Typography', 'smart-modal')} value={title?.typo} onChange={val => updateObject("title", "typo", val)} produce={produce} />

            <ColorControl className="bPlMT20" label={__('Color', 'smart-modal')} value={title?.color} onChange={val => updateObject("title", "color", val)} />

            <RangeControl label={__('Spacing Below Title', 'smart-modal')} value={title?.spacing} onChange={(val) => updateObject("title", "spacing", val)} min={0} max={100} />
        </PanelBody>
    </>
}
export default Style;