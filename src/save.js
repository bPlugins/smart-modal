import { InnerBlocks } from '@wordpress/block-editor';

/**
 * The block is dynamic (rendered by render.php on the front end), so `save`
 * only needs to persist the InnerBlocks markup. When the user is on the
 * "classic" content source and has added no inner blocks, this outputs an
 * empty string — identical to the old (save: () => null) markup, which keeps
 * existing blocks valid.
 */
const save = () => <InnerBlocks.Content />;

export default save;
