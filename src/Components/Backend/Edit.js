import { useState } from 'react';
import { useBlockProps, InnerBlocks } from '@wordpress/block-editor';
import { setGoogleFonts } from '../../../../bpl-tools/utils/googleFonts';

import '../../editor.scss';
import Settings from './Settings/Settings';
import Style from '../Common/Style';

import Button from '../Common/Button';
import { editorData } from '../../utils/functions';

// Fonts picked in Typography load from Google only after an administrator turned that on.
setGoogleFonts({ enabled: true === editorData().googleFonts, settingsUrl: editorData().settingsUrl });

const Edit = props => {
	const { attributes, setAttributes, clientId, isSelected } = props;
	const { contentSource = 'classic' } = attributes;
	const isBlocks = 'blocks' === contentSource;

	const [activeIndex, setActiveIndex] = useState(0);

	const id = `bpsmb_smart_modal_block-${clientId}`;
	return <>
		<Settings {...{ attributes, setAttributes, activeIndex, setActiveIndex }} />

		<div {...useBlockProps()} id={id}>
			{/* Shield the trigger from clicks when the block isn't selected so the
			    first click selects the block; a second click opens the preview. */}
			{!isSelected && <div style={{ width: '100%', height: '100%', position: 'absolute' }}></div>}
			<Style attributes={attributes} EleId={id} allowCustomCSS={false !== editorData().customCSS} />

			{/* Clicking the trigger opens the modal preview right here in the editor.
			    In blocks mode the modal shows a live Gutenberg editor (InnerBlocks);
			    in classic mode it previews the title + description. */}
			<Button
				attributes={attributes}
				EleId={id}
				isEditor={true}
				editorChildren={isBlocks ? <InnerBlocks templateLock={false} /> : null}
			/>
		</div>
	</>;
}
export default Edit;
