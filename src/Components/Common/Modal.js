import { createElement, useEffect, useRef, useState } from 'react';
import { closeIcon as closeIconSvg } from '../../utils/icons';
import Countdown from './Countdown';

const Modal = ({ attributes, EleId, setModal, innerContent = null, editorChildren = null, isEditor = false }) => {
    const { content = {}, title = {}, modal: modalCfg = {}, closeIcon = {}, advanced = {}, contentSource = 'classic', layout = {}, countdown = {} } = attributes;
    const isBlocks = 'blocks' === contentSource;
    const displayMode = layout?.displayMode || 'modal';
    const isOverlayMode = 'modal' === displayMode || 'fullscreen' === displayMode;
    const modalRef = useRef(null);
    const contentRef = useRef(null);
    const [visible, setVisible] = useState(false);
    const [autoCloseLeft, setAutoCloseLeft] = useState(advanced?.autoCloseSec || 0);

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

    // Focus modal + lock body scroll while open. Slide-in / notification-bar
    // modes are non-blocking, so the page must stay scrollable there.
    useEffect(() => {
        modalRef.current?.focus();
        if (isEditor || !isOverlayMode) return;
        const original = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => { document.body.style.overflow = original; }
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
            className={`bpsmb_modal_main_area ${modeClass} ${visible ? 'isVisible' : ''}`}
            style={mainStyle}
            onClick={(e) => {
                if (!isEditor && false !== advanced?.closeOnOverlay && isOverlayMode && e.target.classList.contains('bpsmb_modal_main_area')) {
                    close();
                }
            }}
        >
            <div className={`modal_area ${animClass}`} role="dialog" aria-modal="true" aria-label={content?.title || ''} tabIndex={-1} ref={modalRef}>
                {/* Close Icon — Pro: custom image + corner position + place outside */}
                {false !== closeIcon?.show && (
                    <div
                        className={`closeIcon closePos-${closeIcon?.position || 'tr'}${closeIcon?.outside ? ' closeOutside' : ''}`}
                        onClick={close}
                        onKeyDown={(e) => { if ('Enter' === e.key || ' ' === e.key) { e.preventDefault(); close(); } }}
                        role="button"
                        aria-label="Close Modal"
                        tabIndex={0}
                    >
                        {'image' === closeIcon?.source && closeIcon?.image?.url
                            ? <img className="closeImg" src={closeIcon.image.url} alt={closeIcon.image.alt || 'Close'} />
                            : closeIconSvg}
                    </div>
                )}

                {/* Classic content: title + rich-text description */}
                {!isBlocks && !title?.hide && title?.tag &&
                    createElement(title?.tag, { className: 'title' }, content?.title)}

                {!isBlocks && content?.desc && (
                    <div className="desc" dangerouslySetInnerHTML={{ __html: content.desc }}></div>
                )}

                {/* Blocks content: live InnerBlocks in the editor, re-parented DOM node on the front end */}
                {isBlocks && (isEditor
                    ? <div className="bpsmb_inner_content">{editorChildren}</div>
                    : <div className="bpsmb_inner_content" ref={contentRef}></div>)}

                {/* Marketing countdown timer inside the modal (Pro) */}
                {countdown?.enable && (
                    <Countdown config={countdown} EleId={EleId} isEditor={isEditor} onEnd={countdown?.closeOnEnd ? close : undefined} />
                )}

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
