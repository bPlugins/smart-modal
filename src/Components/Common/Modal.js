import { createElement, useEffect, useMemo, useRef, useState } from 'react';
import { __ } from '@wordpress/i18n';
import { closeIcon as closeIconSvg } from '../../utils/icons';
import { safeHtml } from '../../utils/safeHtml';

const TITLE_TAGS = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'div', 'span'];

// The page scrolls again when the last open modal is closed, in whatever order they close.
let openModals = 0;
let pageOverflow = '';
const lockPage = () => {
    if (!openModals) {
        pageOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
    }
    openModals++;
    return () => {
        openModals--;
        if (!openModals) document.body.style.overflow = pageOverflow;
    };
};

const Modal = ({ attributes, setModal, innerContent = null, editorChildren = null, isEditor = false }) => {
    const { content = {}, title = {}, modal: modalCfg = {}, closeIcon = {}, advanced = {}, contentSource = 'classic', layout = {} } = attributes;
    const isBlocks = 'blocks' === contentSource;
    const displayMode = layout?.displayMode || 'modal';
    const isOverlayMode = 'modal' === displayMode || 'fullscreen' === displayMode;
    const modalRef = useRef(null);
    const contentRef = useRef(null);
    const [visible, setVisible] = useState(false);
    const [autoCloseLeft, setAutoCloseLeft] = useState(advanced?.autoCloseSec || 0);

    const desc = useMemo(() => safeHtml(content?.desc), [content?.desc]);

    const close = () => setModal(false);

    // Blocks mode (front end only): move the server-rendered InnerBlocks node into
    // the modal on open, and return it to its (hidden) home on close. In the editor
    // the blocks are rendered live via editorChildren instead.
    useEffect(() => {
        if (isEditor || !isBlocks || !innerContent || !contentRef.current) return;

        const node = innerContent;
        const home = node.parentNode;
        node.style.display = '';
        contentRef.current.appendChild(node);

        return () => {
            node.style.display = 'none';
            if (home) home.appendChild(node);
        }
    }, []);

    // Entrance animation trigger (mount then flip class so CSS transition runs)
    useEffect(() => {
        const raf = requestAnimationFrame(() => setVisible(true));
        return () => cancelAnimationFrame(raf);
    }, []);

    // Give the focus back to what opened the modal
    useEffect(() => {
        if (isEditor) return;
        const opener = document.activeElement;
        return () => { if (document.body === document.activeElement) opener?.focus?.({ preventScroll: true }); }
    }, []);

    // Tab stays inside a modal that covers the page
    const keepFocus = e => {
        if ('Tab' !== e.key || isEditor || !isOverlayMode) return;
        const items = [...modalRef.current.querySelectorAll('a[href], button, input, select, textarea, iframe, summary, audio[controls], video[controls], [tabindex]')].filter(el => !el.disabled && el.tabIndex >= 0 && el.getClientRects().length);
        const last = items[items.length - 1];
        const active = document.activeElement;
        if (!items.length) {
            e.preventDefault();
        } else if (e.shiftKey && (active === items[0] || active === modalRef.current)) {
            e.preventDefault();
            last.focus();
        } else if (!e.shiftKey && active === last) {
            e.preventDefault();
            items[0].focus();
        }
    };

    // Focus modal + lock body scroll while open. Slide-in / notification-bar
    // modes are non-blocking, so the page must stay scrollable there.
    useEffect(() => {
        modalRef.current?.focus();
        if (isEditor || !isOverlayMode) return;
        return lockPage();
    }, []);

    // Close on ESC key (front end only — ESC is used to deselect blocks in the editor)
    useEffect(() => {
        if (isEditor || false === advanced?.closeOnEsc) return;

        const onKeyDown = (e) => { if ('Escape' === e.key) close(); }
        document.addEventListener('keydown', onKeyDown);
        return () => document.removeEventListener('keydown', onKeyDown);
    }, []);

    // Auto close + countdown (front end only — never auto-close the editor preview)
    useEffect(() => {
        if (isEditor || !advanced?.autoCloseSec) return;

        setAutoCloseLeft(advanced.autoCloseSec);
        const interval = setInterval(() => {
            setAutoCloseLeft((c) => {
                if (c <= 1) {
                    clearInterval(interval);
                    close();
                    return 0;
                }
                return c - 1;
            });
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    const animClass = 'none' === advanced?.animationType ? '' : `bpsmbAnim-${advanced?.animationType || 'fade'}`;

    const modeClass = 'slidein' === displayMode ? `bpsmbMode-slidein bpsmbCorner-${layout?.slideCorner || 'br'}`
        : 'bar' === displayMode ? `bpsmbMode-bar bpsmbBar-${layout?.barPosition || 'top'}`
            : 'fullscreen' === displayMode ? 'bpsmbMode-fullscreen'
                : `bpsmbPos-${modalCfg?.position || 'center'}`;

    const overlayBlur = layout?.overlayBlur || 0;
    const mainStyle = { '--bpsmbAnimDuration': `${advanced?.animationDuration || 300}ms` };
    if (overlayBlur > 0 && isOverlayMode) {
        mainStyle.backdropFilter = `blur(${overlayBlur}px)`;
        mainStyle.WebkitBackdropFilter = `blur(${overlayBlur}px)`;
    }

    return (
        <div
            className={`bpsmb_modal_main_area ${modeClass} ${visible ? 'bpsmb-isVisible' : ''}`}
            style={mainStyle}
            onClick={(e) => {
                if (!isEditor && false !== advanced?.closeOnOverlay && isOverlayMode && e.target.classList.contains('bpsmb_modal_main_area')) {
                    close();
                }
            }}
        >
            <div className={`bpsmb-modal_area ${animClass}`} role="dialog" aria-modal={isOverlayMode ? 'true' : undefined} aria-label={content?.title || ''} tabIndex={-1} ref={modalRef} onKeyDown={keepFocus}>
                {/* Close Icon */}
                {false !== closeIcon?.show && (
                    <div
                        className="bpsmb-closeIcon"
                        onClick={close}
                        onKeyDown={(e) => { if ('Enter' === e.key || ' ' === e.key) { e.preventDefault(); close(); } }}
                        role="button"
                        aria-label={__('Close Modal', 'smart-modal')}
                        tabIndex={0}
                    >
                        {closeIconSvg}
                    </div>
                )}

                {/* Classic content: title + rich-text description */}
                {!isBlocks && !title?.hide && title?.tag &&
                    createElement(TITLE_TAGS.includes(title.tag) ? title.tag : 'h2', { className: 'bpsmb-title' }, content?.title)}

                {!isBlocks && desc && (
                    <div className="bpsmb-desc" dangerouslySetInnerHTML={{ __html: desc }}></div>
                )}

                {/* Blocks content: live InnerBlocks in the editor, re-parented DOM node on the front end */}
                {isBlocks && (isEditor
                    ? <div className="bpsmb_inner_content">{editorChildren}</div>
                    : <div className="bpsmb_inner_content" ref={contentRef}></div>)}

                {/* Auto-close countdown */}
                {advanced?.autoCloseSec > 0 && advanced?.showCountdown && (
                    <div className="bpsmbCountdown">{autoCloseLeft}s</div>
                )}

                {/* Secondary dismiss button */}
                {content?.secondaryText && (
                    <button type="button" className="bpsmbSecondaryBtn" onClick={close}>{content.secondaryText}</button>
                )}
            </div>
        </div>
    );
};

export default Modal;
