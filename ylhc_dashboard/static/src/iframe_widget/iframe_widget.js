var a0_0x43183b = a0_0x11c1;
(function (_0x62f497, _0x474ea3) {
    var _0x26d266 = a0_0x11c1, _0x5d3eec = _0x62f497();
    while (!![]) {
        try {
            var _0x13f468 = -parseInt(_0x26d266(0xcb)) / 0x1 * (parseInt(_0x26d266(0xcd)) / 0x2) + parseInt(_0x26d266(0xc1)) / 0x3 * (parseInt(_0x26d266(0xd1)) / 0x4) + parseInt(_0x26d266(0xcc)) / 0x5 + parseInt(_0x26d266(0xca)) / 0x6 + parseInt(_0x26d266(0xcf)) / 0x7 * (-parseInt(_0x26d266(0xc7)) / 0x8) + -parseInt(_0x26d266(0xc6)) / 0x9 * (parseInt(_0x26d266(0xc2)) / 0xa) + parseInt(_0x26d266(0xd0)) / 0xb;
            if (_0x13f468 === _0x474ea3)
                break;
            else
                _0x5d3eec['push'](_0x5d3eec['shift']());
        } catch (_0x4da19e) {
            _0x5d3eec['push'](_0x5d3eec['shift']());
        }
    }
}(a0_0x1f44, 0x7c8d9));
import { BlockRegistry } from '@ylhc_dashboard_base/ylhc_block_registry';
function a0_0x1f44() {
    var _0x5c7357 = [
        'add',
        '9FighzU',
        '328GCsktU',
        'BlockManager',
        '</div><div\x20class=\x27anita-block-label\x27>',
        '3803940vBSKPs',
        '6763Suhusr',
        '3868910hGFZfK',
        '218LpQmxc',
        'iframe_svg',
        '156583VgrTiT',
        '9397454mEhYDL',
        '644DBPbrm',
        '5514SGVVGp',
        '3935390WLAqnR',
        '<div\x20class=\x22d-flex\x20flex-column\x20align-items-center\x20justify-content-center\x22><div\x20class=\x22chart-icon-custom\x22>',
        '</div></div>'
    ];
    a0_0x1f44 = function () {
        return _0x5c7357;
    };
    return a0_0x1f44();
}
import { icons } from '@ylhc_dashboard_base/utils/ylhc_icons';
function a0_0x11c1(_0xb796f1, _0x1ea750) {
    var _0x1f44fe = a0_0x1f44();
    return a0_0x11c1 = function (_0x11c154, _0x153a5d) {
        _0x11c154 = _0x11c154 - 0xc1;
        var _0x59f841 = _0x1f44fe[_0x11c154];
        return _0x59f841;
    }, a0_0x11c1(_0xb796f1, _0x1ea750);
}
import { _t } from '@web/core/l10n/translation';
export function builder(_0x338f4e, _0x1e449d) {
    var _0x376e98 = a0_0x11c1;
    _0x338f4e[_0x376e98(0xc8)][_0x376e98(0xc5)]('iframe_widget', {
        'label': _t('Iframe Widget'),
        'category': _t('Basic'),
        'select': !![],
        'render': () => {
            var _0x2a4908 = _0x376e98;
            return _0x2a4908(0xc3) + icons[_0x2a4908(0xce)] + _0x2a4908(0xc9) + _t('Iframe') + _0x2a4908(0xc4);
        },
        'content': { 'type': 'iframe' }
    });
}
BlockRegistry[a0_0x43183b(0xc5)]('iframe_widget', builder);