import { registerBlockType } from '@wordpress/blocks';

import './editor.scss';
import metadata from './block.json';
import Edit from './Components/Backend/Edit';
import save from './save';
import { blockIcon } from './utils/icons';

registerBlockType(metadata, {
	icon: blockIcon,
	edit: Edit,
	save,
	// v1.1.0 and earlier were dynamic-only (save returned null). Old blocks were
	// saved as a self-closing comment with no inner HTML. This deprecation lets
	// them validate/migrate silently now that InnerBlocks.Content is persisted.
	deprecated: [
		{
			attributes: metadata.attributes,
			supports: metadata.supports,
			save: () => null
		}
	]
});