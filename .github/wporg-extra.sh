# .github/wporg-extra.sh: this plugin's own rules for bpl-wporg-ci (bash). See the kit's README for the helpers.

# Checks on the git checkout: one guard per fixed bug.
extra_source() {
	# Stored XSS through the description and typed copies of the block (1.4.3).
	guard src/render.php 'BPSMB_Attributes::toJson\( \$bpsmb_settings \)' "block settings are no longer printed through toJson() (1.4.3)"
	guard src/render.php 'BPSMB_Attributes::prepare\( \$attributes, \$bpsmb_defaults \)' "block settings are no longer checked by prepare() (1.4.3)"
	guard src/Components/Common/Modal.js 'safeHtml\(content\?\.desc\)' "the description is no longer cleaned by safeHtml() (1.4.3)"
	guard src/view.js 'bpsmb-settings' "view.js no longer reads the settings only from the script element PHP prints (1.4.3)"
	# Custom CSS of authors without unfiltered_html, page-wide classes through align (1.4.3).
	guard includes/CustomCSS.php "user_can\( \(int\) \\\$post->post_author, 'unfiltered_html' \)" "Custom CSS no longer depends on the author's unfiltered_html (1.4.3)"
	guard includes/Plugin.php "add_filter\( 'render_block_data', \[ \\\$this, 'checkAlign' \] \)" "the align value is no longer checked (1.4.3)"
	# Google Fonts only after an administrator turns them on (1.4.3).
	guard includes/GoogleFonts.php "'default'\s*=> false" "Google Fonts are no longer off by default (1.4.3)"
	# Modals readable by visitors through the REST API, settings of an active copy deleted (1.4.4).
	guard shortcode/admin-menu.php "'rest_controller_class'\s*=> BPSMB_REST_Controller::class" "visitors can read modals through the REST API again (1.4.4)"
	guard includes/RestController.php "current_user_can\( get_post_type_object\( \\\$this->post_type \)->cap->edit_posts \)" "the REST API no longer asks for the right to edit modals (1.4.4)"
	guard uninstall.php "basename\( BPSMB_DIR_PATH \) !== dirname\( WP_UNINSTALL_PLUGIN \)" "deleting an inactive copy removes settings of the active one again (1.4.4)"
	# Opt-in through a crafted link (Freemius Lite 2.3.5).
	guard vendor/freemius-lite/inc/FreemiusAdmin.php "wp_verify_nonce\(\\\$wpnonce, \\\$this->config->slug \. '_activate_new'\)" "the opt-in no longer checks its nonce (Freemius Lite 2.3.5)"
}

# Checks on the build.
extra_build() {
	# The licence-check rule is off for vendor/freemius-lite (see wporg-ci.conf); our own files must stay free of it.
	while IFS=: read -r file line _; do
		[ -n "$file" ] && annotate error "${file#"$DIR"/}" "$line" "Licence or plan check in the plugin's own code [licence-check]"
	done < <(grep -rnE '(can_use_premium_code|is_paying|premium_only|->is_plan\(|is_premium\(\))' "$DIR" --include='*.php' --include='*.js' --exclude-dir=vendor)
}
