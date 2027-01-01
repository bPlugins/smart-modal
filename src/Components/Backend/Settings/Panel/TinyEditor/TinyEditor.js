import { __ } from '@wordpress/i18n';
import { TextareaControl } from '@wordpress/components';

import ClassicEditor from '../../../../../../../bpl-tools/Components/TinyEditor/TinyEditor';

// WordPress does not load TinyMCE in the Site Editor: the description is edited as HTML there.
export const TinyEditor = ({ value = '', onChange }) => {
	const hasTinyMCE = !!window.tinymce && 'function' === typeof window.wp?.editor?.initialize;

	return hasTinyMCE
		? <ClassicEditor value={value} onChange={onChange} />
		: <TextareaControl
			label={__('Description', 'smart-modal')}
			help={__('The text editor is not available on this screen. You can use HTML here.', 'smart-modal')}
			rows={8}
			value={value}
			onChange={onChange}
		/>;
};
