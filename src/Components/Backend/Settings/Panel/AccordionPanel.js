import { createContext, useContext, useMemo, useRef, useState } from '@wordpress/element';
import { PanelBody as WPPanelBody } from '@wordpress/components';

// Panels that open one at a time. `PanelBody` is a drop-in for WordPress's —
// inside an `AccordionGroup` opening one panel closes the one that was open;
// anywhere else it behaves exactly like the core component.
const AccordionContext = createContext( null );

// Nothing clicked yet: panels still follow their own `initialOpen`.
const UNTOUCHED = undefined;

export const AccordionGroup = ( { children } ) => {
	const [ openKey, setOpenKey ] = useState( UNTOUCHED );
	const group = useMemo( () => ( { openKey, setOpenKey } ), [ openKey ] );

	return <AccordionContext.Provider value={group}>{children}</AccordionContext.Provider>;
};

export const PanelBody = ( { initialOpen, onToggle, opened, ...props } ) => {
	const group = useContext( AccordionContext );
	const key = useRef( {} ).current;

	if ( !group || opened !== undefined ) {
		return <WPPanelBody initialOpen={initialOpen} onToggle={onToggle} opened={opened} {...props} />;
	}

	const isOpened = group.openKey === UNTOUCHED ? Boolean( initialOpen ) : group.openKey === key;

	return <WPPanelBody
		{...props}
		opened={isOpened}
		onToggle={next => {
			group.setOpenKey( next ? key : null );
			onToggle?.( next );
		}}
	/>;
};
