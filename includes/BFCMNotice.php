<?php
/**
 * BFCM 2026 Banner & Admin Notice for Smart Modal
 *
 * Handles the Black Friday / Cyber Monday 2026 promotion banner and notice.
 *
 * @package SmartModal
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

if ( ! class_exists( 'BPSMB_BFCM_Notice' ) ) {
    class BPSMB_BFCM_Notice {

        private static $instance = null;

        public static function get_instance() {
            if ( null === self::$instance ) {
                self::$instance = new self();
            }
            return self::$instance;
        }

        public function __construct() {
            add_action( 'all_admin_notices', [ $this, 'render_all_modals_banner' ] );
            add_action( 'wp_ajax_bpsmb_dismiss_bfcm_notice', [ $this, 'ajax_dismiss' ] );
        }

        /**
         * Check if promotion is currently active and not dismissed.
         */
        public function is_active() {
            if ( ! \BPSMB_SModal\Deal::isActive() ) {
                return false;
            }

            if ( get_user_meta( get_current_user_id(), 'bpsmb_bfcm_2026_dismissed', true ) ) {
                return false;
            }

            return true;
        }

        /**
         * AJAX handler to persist dismissal for the user.
         */
        public function ajax_dismiss() {
            check_ajax_referer( 'bpsmb_bfcm_dismiss_nonce', 'nonce' );

            if ( ! current_user_can( 'read' ) ) {
                wp_send_json_error( [ 'message' => 'Unauthorized' ] );
            }

            update_user_meta( get_current_user_id(), 'bpsmb_bfcm_2026_dismissed', 1 );
            wp_send_json_success();
        }

        /**
         * Render the BFCM banner on the All Modals list page (edit.php?post_type=bpsmb).
         */
        public function render_all_modals_banner() {
            global $pagenow;

            if ( 'edit.php' !== $pagenow || ! isset( $_GET['post_type'] ) || 'bpsmb' !== $_GET['post_type'] || isset( $_GET['page'] ) ) {
                return;
            }

            $screen = get_current_screen();
            if ( $screen && 'edit-bpsmb' !== $screen->id ) {
                return;
            }

            if ( ! $this->is_active() ) {
                return;
            }

            $nonce       = wp_create_nonce( 'bpsmb_bfcm_dismiss_nonce' );
            ?>
            <div id="bpsmbBfcmBannerWrap" style="display:none;">
                <style>
                    /* ===== BFCM Banner: Full-width with 20px right gap ===== */
                    #bpsmbBfcmBannerWrap {
                        display: none;
                        width: 100%;
                        box-sizing: border-box;
                        padding-right: 20px;
                        margin: 0;
                        clear: both;
                    }
                    #bpsmbBfcmBannerWrap .bpsmbBfcmBanner {
                        display: flex;
                        align-items: stretch;
                        background: #ffffff;
                        border: 1px solid #f9ccd5;
                        border-left: none;
                        border-radius: 0;
                        box-shadow: 0 2px 12px rgba(225, 29, 72, 0.08);
                        margin: 0;
                        width: 100%;
                        overflow: hidden;
                        position: relative;
                        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif;
                        box-sizing: border-box;
                    }
                    #bpsmbBfcmBannerWrap .bpsmbBfcmBanner * {
                        box-sizing: border-box;
                    }
                    #bpsmbBfcmBannerWrap .bpsmbBfcmRibbon {
                        background: linear-gradient(135deg, #FFF1F4 0%, #FEE5EA 50%, #FDD7DF 100%);
                        border-right: 1px solid #f9ccd5;
                        padding: 12px 18px;
                        display: flex;
                        flex-direction: column;
                        align-items: center;
                        justify-content: center;
                        min-width: 140px;
                        flex-shrink: 0;
                    }
                    #bpsmbBfcmBannerWrap .bpsmbBfcmRibbonIconWrap {
                        width: 44px;
                        height: 44px;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                    }
                    #bpsmbBfcmBannerWrap .bpsmbBfcmRibbonIcon,
                    #bpsmbBfcmBannerWrap .bpsmbBfcmRibbonIconWrap svg {
                        width: 100%;
                        height: 100%;
                        display: block;
                        object-fit: contain;
                        filter: drop-shadow(0 4px 10px rgba(225, 29, 72, 0.25));
                    }
                    #bpsmbBfcmBannerWrap .bpsmbBfcmRibbonTitle {
                        color: #4c0f24;
                        font-size: 10px;
                        font-weight: 800;
                        letter-spacing: 0.8px;
                        margin-top: 6px;
                        text-transform: uppercase;
                        text-align: center;
                        line-height: 1.2;
                    }
                    #bpsmbBfcmBannerWrap .bpsmbBfcmContent {
                        flex: 1;
                        padding: 12px 20px;
                        display: flex;
                        flex-direction: column;
                        justify-content: center;
                        gap: 6px;
                    }
                    #bpsmbBfcmBannerWrap .bpsmbBfcmHeaderRow {
                        display: flex;
                        align-items: center;
                        gap: 10px;
                        flex-wrap: wrap;
                    }
                    #bpsmbBfcmTitle {
                        margin: 0;
                        font-size: 15px;
                        font-weight: 700;
                        color: #070127;
                        line-height: 1.3;
                    }
                    #bpsmbBfcmBannerWrap .bpsmbBfcmDesc {
                        margin: 3px 0 8px 0;
                        font-size: 12px;
                        line-height: 1.5;
                        color: #4b5563;
                        max-width: 950px;
                    }
                    #bpsmbBfcmBannerWrap .bpsmbBfcmFeaturesRow {
                        display: flex;
                        align-items: center;
                        flex-wrap: wrap;
                        gap: 16px;
                    }
                    #bpsmbBfcmBannerWrap .bpsmbBfcmFeatureItem {
                        display: inline-flex;
                        align-items: center;
                        gap: 5px;
                        font-size: 12px;
                        color: #4b5563;
                        font-weight: 500;
                    }
                    #bpsmbBfcmBannerWrap .bpsmbBfcmCheckmark {
                        color: #070127;
                        font-weight: 700;
                        font-size: 12px;
                    }
                    #bpsmbBfcmBannerWrap .bpsmbBfcmAction {
                        display: flex;
                        align-items: center;
                        padding-right: 22px;
                        padding-left: 10px;
                        position: relative;
                        flex-shrink: 0;
                    }
                    #bpsmbBfcmBannerWrap .bpsmbBfcmCloseBtn {
                        position: absolute;
                        top: 8px;
                        right: 10px;
                        background: transparent;
                        border: none;
                        cursor: pointer;
                        color: #e11d48;
                        font-size: 18px;
                        line-height: 1;
                        padding: 2px 6px;
                        border-radius: 4px;
                        transition: color 0.15s ease, background 0.15s ease;
                    }
                    #bpsmbBfcmBannerWrap .bpsmbBfcmCloseBtn:hover {
                        color: #be123c;
                        background: rgba(225, 29, 72, 0.1);
                    }
                    #bpsmbBfcmBannerWrap .bpsmbBfcmCtaBtn {
                        margin-right: 20px;
                        background: #fee5ea;
                        color: #e11d48 !important;
                        text-decoration: none !important;
                        font-size: 13px;
                        font-weight: 600;
                        padding: 9px 18px;
                        border-radius: 6px;
                        display: inline-flex;
                        align-items: center;
                        gap: 6px;
                        transition: all 0.2s ease;
                        box-shadow: none !important;
                        border: 1px solid rgba(225, 29, 72, 0.25);
                        white-space: nowrap;
                    }
                    #bpsmbBfcmBannerWrap .bpsmbBfcmCtaBtn:hover {
                        background: #fdd7df;
                        color: #be123c !important;
                        box-shadow: none !important;
                        transform: translateY(-1px);
                    }
                    @media (max-width: 900px) {
                        #bpsmbBfcmBannerWrap .bpsmbBfcmBanner { flex-direction: column; }
                        #bpsmbBfcmBannerWrap .bpsmbBfcmRibbon { width: 100%; flex-direction: row; gap: 12px; padding: 8px 16px; border-right: none; border-bottom: 1px solid #f9ccd5; }
                        #bpsmbBfcmBannerWrap .bpsmbBfcmContent { padding: 12px 16px; }
                        #bpsmbBfcmBannerWrap .bpsmbBfcmAction { padding: 0 16px 12px; justify-content: flex-start; }
                        #bpsmbBfcmBannerWrap .bpsmbBfcmCloseBtn { top: 8px; right: 8px; }
                    }
                </style>
                <div class="bpsmbBfcmBanner">
                    <div class="bpsmbBfcmRibbon">
                        <div class="bpsmbBfcmRibbonIconWrap">
                            <?php echo $this->get_logo_svg(); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
                        </div>
                        <span class="bpsmbBfcmRibbonTitle">SMART MODAL</span>
                    </div>

                    <div class="bpsmbBfcmContent">
                        <div class="bpsmbBfcmHeaderRow">
                            <h3 class="bpsmbBfcmTitle"><?php echo esc_html( sprintf(
                                /* translators: %s: The discount, e.g. "45%" or "up to 60%". */
                                __( "Smart Modal's Biggest Black Friday Sale is Live – Save %s!", 'smart-modal' ),
                                \BPSMB_SModal\Deal::offText()
                            ) ); ?></h3>
                        </div>

                        <p class="bpsmbBfcmDesc"><?php esc_html_e( 'The biggest deal of the year just arrived early! This is your once-a-year opportunity to upgrade to Smart Modal Pro at an exclusive price. Unlock advanced page targeting, site-wide popups, exit-intent triggers, and everything you need to boost conversions!', 'smart-modal' ); ?></p>

                        <div class="bpsmbBfcmFeaturesRow">
                            <span class="bpsmbBfcmFeatureItem"><span class="bpsmbBfcmCheckmark">✓</span> <?php esc_html_e( 'Page & User Targeting', 'smart-modal' ); ?></span>
                            <span class="bpsmbBfcmFeatureItem"><span class="bpsmbBfcmCheckmark">✓</span> <?php esc_html_e( 'Site-wide Auto-Display', 'smart-modal' ); ?></span>
                            <span class="bpsmbBfcmFeatureItem"><span class="bpsmbBfcmCheckmark">✓</span> <?php esc_html_e( 'Exit-Intent & Multi-Triggers', 'smart-modal' ); ?></span>
                            <span class="bpsmbBfcmFeatureItem"><span class="bpsmbBfcmCheckmark">✓</span> <?php esc_html_e( 'Countdown Urgency Timers', 'smart-modal' ); ?></span>
                        </div>
                    </div>

                    <div class="bpsmbBfcmAction">
                        <button type="button" class="bpsmbBfcmCloseBtn" id="bpsmbBfcmCloseBtn" aria-label="Dismiss banner" title="Dismiss">&times;</button>
                        <a href="<?php echo esc_url( \BPSMB_SModal\Deal::url() ); ?>" class="bpsmbBfcmCtaBtn">
                            <?php esc_html_e( 'Unlock PRO Features →', 'smart-modal' ); ?>
                        </a>
                    </div>
                </div>
            </div>
            <script>
            (function($) {
                $(document).ready(function() {
                    if (localStorage.getItem('bpsmb_bfcm_2026_dismissed')) {
                        return;
                    }

                    $('#bpsmbBfcmBannerWrap').show();

                    $('#bpsmbBfcmCloseBtn').on('click', function(e) {
                        e.preventDefault();
                        $('#bpsmbBfcmBannerWrap').slideUp(200, function() {
                            $(this).remove();
                        });

                        localStorage.setItem('bpsmb_bfcm_2026_dismissed', '1');

                        $.post('<?php echo esc_url( admin_url( 'admin-ajax.php' ) ); ?>', {
                            action: 'bpsmb_dismiss_bfcm_notice',
                            nonce: '<?php echo esc_js( $nonce ); ?>'
                        });
                    });
                });
            })(jQuery);
            </script>
            <?php
        }

        /**
         * Return inlined official SVG logo of Smart Modal.
         */
        private function get_logo_svg() {
            return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="44" height="44" role="img" aria-label="Smart Modal">
  <defs>
    <linearGradient id="smbTileN" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#2c1a3e"/>
      <stop offset="1" stop-color="#4c0f24"/>
    </linearGradient>
    <linearGradient id="smbAccN" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#f5c518"/>
      <stop offset="1" stop-color="#e11d48"/>
    </linearGradient>
    <radialGradient id="smbGlowN" cx="0.5" cy="0.45" r="0.6">
      <stop offset="0" stop-color="#f5556f" stop-opacity="0.35"/>
      <stop offset="1" stop-color="#f5556f" stop-opacity="0"/>
    </radialGradient>
    <clipPath id="smbClipN"><rect x="0" y="0" width="256" height="256" rx="56"/></clipPath>
    <clipPath id="smbPageN"><rect x="40" y="46" width="176" height="164" rx="14"/></clipPath>
  </defs>

  <g clip-path="url(#smbClipN)">
    <rect width="256" height="256" fill="url(#smbTileN)"/>
    <ellipse cx="128" cy="120" rx="120" ry="104" fill="url(#smbGlowN)"/>

    <rect x="44" y="52" width="176" height="164" rx="14" fill="#1a0f28" opacity="0.45"/>
    <rect x="40" y="46" width="176" height="164" rx="14" fill="#ffffff"/>
    <g clip-path="url(#smbPageN)">
      <rect x="40" y="46" width="176" height="26" fill="#f4e9ef"/>
      <circle cx="54" cy="59" r="3.4" fill="#e11d48" opacity="0.7"/>
      <circle cx="66" cy="59" r="3.4" fill="#f5c518" opacity="0.8"/>
      <circle cx="78" cy="59" r="3.4" fill="#3fbf7f" opacity="0.75"/>
      <rect x="90" y="54" width="112" height="10" rx="5" fill="#ffffff"/>
      <rect x="54" y="84" width="84" height="10" rx="5" fill="#d9c9d4"/>
      <rect x="54" y="104" width="148" height="6" rx="3" fill="#eee2e9"/>
      <rect x="54" y="116" width="132" height="6" rx="3" fill="#eee2e9"/>
      <rect x="54" y="130" width="64" height="34" rx="7" fill="#f3e6ec"/>
      <rect x="126" y="130" width="76" height="6" rx="3" fill="#eee2e9"/>
      <rect x="126" y="142" width="64" height="6" rx="3" fill="#eee2e9"/>
      <rect x="126" y="154" width="70" height="6" rx="3" fill="#eee2e9"/>
      <rect x="54" y="176" width="148" height="6" rx="3" fill="#eee2e9"/>
      <rect x="54" y="188" width="112" height="6" rx="3" fill="#eee2e9"/>
    </g>

    <g>
      <rect x="75" y="109" width="112" height="76" rx="10" fill="#1a0f28" opacity="0.35"/>
      <rect x="72" y="104" width="112" height="76" rx="10" fill="#ffffff"/>
      <path d="M172 112 l5 5 M177 112 l-5 5" stroke="#b391a2" stroke-width="2" stroke-linecap="round"/>
      <rect x="84" y="116" width="62" height="8" rx="4" fill="#2c1a3e" opacity="0.85"/>
      <rect x="84" y="132" width="88" height="5" rx="2.5" fill="#e6d5dd"/>
      <rect x="84" y="142" width="74" height="5" rx="2.5" fill="#e6d5dd"/>
      <rect x="84" y="154" width="46" height="16" rx="5" fill="#f6edf1" stroke="#e3cdd7" stroke-width="1"/>
      <g>
        <rect x="138" y="154" width="34" height="16" rx="8" fill="url(#smbAccN)"/>
        <rect x="145" y="160" width="20" height="4" rx="2" fill="#ffffff" opacity="0.95"/>
      </g>
    </g>
  </g>
</svg>';
        }
    }

    BPSMB_BFCM_Notice::get_instance();
}

