import { __ } from '@wordpress/i18n';
import { TextControl, ToggleControl, SelectControl } from '@wordpress/components';
import { PanelBody } from '../Panel/AccordionPanel';
import { TinyEditor } from '../Panel/TinyEditor/TinyEditor';
import { InlineDetailMediaUpload } from '../../../../../../bpl-tools/Components';
import { btnAlignOpt, btnTypeOpt, iconPositionOpt, btnIconOpt, contentSourceOpt } from '../../../../utils/options';
import { produce } from 'immer';
import { useEffect, useState } from 'react'


const General = ({ attributes, updateObj, updateObject, setAttributes }) => {
    const { content, button, contentSource = 'classic' } = attributes;
    const { btnText, title, desc } = content;
    const [description, setDescription] = useState(desc);
    const isBlocks = 'blocks' === contentSource;

    useEffect(() => {
        const newDesc = produce(content, draft => {
            draft.desc = description;
        })
        setAttributes({ content: newDesc });
    }, [description])


    return <>
        <PanelBody className='bPlPanelBody' title={__('Settings', 'smart-modal')} initialOpen={true}>
            <TextControl label={__('Button Title', 'smart-modal')} value={btnText} onChange={(val) => updateObj('content', val, 'btnText')} />

            <SelectControl label={__('Modal Content', 'smart-modal')} labelPosition='side' value={contentSource} options={contentSourceOpt} onChange={val => setAttributes({ contentSource: val })} help={isBlocks ? __('Add any Gutenberg blocks inside the modal in the editor canvas.', 'smart-modal') : __('Use the built-in title and rich-text description.', 'smart-modal')} />

            {!isBlocks && <>
                <TextControl label={__('Title', 'smart-modal')} value={title} onChange={(val) => updateObj('content', val, 'title')} />

                <TinyEditor value={desc} onChange={(val) => { setDescription(val); }} />
            </>}

        </PanelBody>


        <PanelBody className='bPlPanelBody bpsmbPanelBody' title={__('Button', 'smart-modal')} initialOpen={false}>
            <SelectControl label={__('Trigger Type', 'smart-modal')} labelPosition='side' value={button?.type} options={btnTypeOpt} onChange={val => updateObject("button", "type", val)} />

            {'image' === button?.type && <InlineDetailMediaUpload className='mb20' label={__('Trigger Image', 'smart-modal')} value={button?.image} onChange={val => updateObject("button", "image", val)} />}

            {'image' !== button?.type && <ToggleControl className='mb20' label={__('Full width', 'smart-modal')} checked={button?.isFullWidth} onChange={val => updateObject("button", "isFullWidth", val)} />}

            {
                !button?.isFullWidth && <SelectControl label={__('Position', 'smart-modal')} labelPosition='side' value={button?.align} options={btnAlignOpt} onChange={(val) => updateObject("button", "align", val)} />
            }

            {'image' !== button?.type && <>
                <ToggleControl className='mb20' label={__('Show Icon', 'smart-modal')} checked={button?.icon?.enable} onChange={val => updateObject("button", "icon", { ...button?.icon, enable: val })} />

                {button?.icon?.enable && <>
                    <SelectControl label={__('Icon Position', 'smart-modal')} labelPosition='side' value={button?.icon?.position} options={iconPositionOpt} onChange={val => updateObject("button", "icon", { ...button?.icon, position: val })} />

                    <SelectControl label={__('Icon', 'smart-modal')} labelPosition='side' value={button?.icon?.name} options={btnIconOpt} onChange={val => updateObject("button", "icon", { ...button?.icon, name: val })} />
                </>}
            </>}

        </PanelBody>
    </>
}
export default General;