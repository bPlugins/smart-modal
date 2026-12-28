import { useState, useEffect } from 'react';
import iconSvg from './icon.svg';
import './BFCMBanner.scss';

/**
 * BFCM 2026 Banner Component for Smart Modal
 * Follows Design #5: Dual-Tone Asymmetric Ribbon with Feature Badges.
 */
const BFCMBanner = ({ bfcm, isPremium }) => {
    const [isDismissed, setIsDismissed] = useState(false);

    useEffect(() => {
        if (localStorage.getItem('bpsmb_bfcm_2026_dismissed')) {
            setIsDismissed(true);
        }
    }, []);

    // Ends with the sale page (BPSMB_SModal\Deal)
    const isExpired = !bfcm?.endTime || Date.now() > bfcm.endTime;

    // Do not show if expired, dismissed, or already premium
    if (isExpired || isDismissed || isPremium || (bfcm && bfcm.show === false)) {
        return null;
    }

    const pricingUrl = bfcm?.pricingUrl || 'https://checkout.freemius.com/plugin/35199/plan/57877/?utm_source=plugin_dashboard&utm_medium=bfcm_banner&utm_campaign=bfcm2026';

    const handleDismiss = () => {
        setIsDismissed(true);
        localStorage.setItem('bpsmb_bfcm_2026_dismissed', '1');

        if (bfcm?.ajaxUrl && bfcm?.nonce && window.jQuery) {
            window.jQuery.post(bfcm.ajaxUrl, {
                action: 'bpsmb_dismiss_bfcm_notice',
                nonce: bfcm.nonce
            });
        }
    };

    return (
        <div className='bpsmbBfcmBanner'>
            {/* Left Dual-Tone Ribbon */}
            <div className='bpsmbBfcmRibbon'>
                <div className='bpsmbBfcmRibbonIconWrap'>
                    <img src={iconSvg} alt='Smart Modal' className='bpsmbBfcmRibbonIcon' />
                </div>
                <span className='bpsmbBfcmRibbonTitle'>SMART MODAL</span>
            </div>

            {/* Main Content Area */}
            <div className='bpsmbBfcmContent'>
                <div className='bpsmbBfcmHeaderRow'>
                    <h3 className='bpsmbBfcmTitle'>{`Smart Modal's Biggest Black Friday Sale is Live – Save ${bfcm?.offText || '45%'}!`}</h3>
                </div>

                <p className='bpsmbBfcmDesc'>
                    The biggest deal of the year just arrived early! This is your once-a-year opportunity to upgrade to Smart Modal Pro at an exclusive price. Unlock advanced page targeting, site-wide popups, exit-intent triggers, and everything you need to boost conversions!
                </p>

                <div className='bpsmbBfcmFeaturesRow'>
                    <span className='bpsmbBfcmFeatureItem'>
                        <span className='bpsmbBfcmCheckmark'>✓</span> Page & User Targeting
                    </span>
                    <span className='bpsmbBfcmFeatureItem'>
                        <span className='bpsmbBfcmCheckmark'>✓</span> Site-wide Auto-Display
                    </span>
                    <span className='bpsmbBfcmFeatureItem'>
                        <span className='bpsmbBfcmCheckmark'>✓</span> Exit-Intent & Multi-Triggers
                    </span>
                    <span className='bpsmbBfcmFeatureItem'>
                        <span className='bpsmbBfcmCheckmark'>✓</span> Countdown Urgency Timers
                    </span>
                </div>
            </div>

            {/* Right Action CTA */}
            <div className='bpsmbBfcmAction'>
                <button
                    type='button'
                    className='bpsmbBfcmCloseBtn'
                    onClick={handleDismiss}
                    aria-label='Dismiss banner'
                    title='Dismiss'
                >
                    &times;
                </button>
                <a
                    href={pricingUrl}
                    className='bpsmbBfcmCtaBtn'
                >
                    Unlock PRO Features &rarr;
                </a>
            </div>
        </div>
    );
};

export default BFCMBanner;

