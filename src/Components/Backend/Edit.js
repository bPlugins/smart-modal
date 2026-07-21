import { useState, useEffect } from 'react';
import { useBlockProps, InnerBlocks } from '@wordpress/block-editor';
import { tabController } from '../../../../bpl-tools/utils/functions';

import '../../editor.scss';
import Settings from './Settings/Settings';
import Style from '../Common/Style';

import Button from '../Common/Button';

const Edit = props => {
	const { attributes, setAttributes, clientId, isSelected } = props;
	const { contentSource = 'classic' } = attributes;
	const isBlocks = 'blocks' === contentSource;

	useEffect(() => tabController(), [isSelected]);
	const [activeIndex, setActiveIndex] = useState(0);

	const id = `bpsmb_smart_modal_block-${clientId}`;
	return <>
		<Settings {...{ attributes, setAttributes, activeIndex, setActiveIndex }} />

		<div {...useBlockProps()} id={id}>
			{/* Shield the trigger from clicks when the block isn't selected so the
			    first click selects the block; a second click opens the preview. */}
			{!isSelected && <div style={{ width: '100%', height: '100%', position: 'absolute' }}></div>}
			<Style attributes={attributes} EleId={id} />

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
