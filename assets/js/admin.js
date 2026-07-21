function bsbHandleShortcode(id) {
    var input = document.querySelector('#bpsmbFrontShortcode-' + id + ' input');
    var tooltip = document.querySelector('#bpsmbFrontShortcode-' + id + ' .tooltip');
    input.select();
    input.setSelectionRange(0, input.value.length);

    var showCopied = function () {
        tooltip.innerHTML = wp.i18n.__('Copied Successfully!', 'smart-modal');
        setTimeout(() => {
            tooltip.innerHTML = wp.i18n.__('Copy To Clipboard', 'smart-modal');
        }, 1500);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(input.value).then(showCopied);
    } else {
        document.execCommand('copy');
        showCopied();
    }
}
