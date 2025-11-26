const a0_0x44c120 = a0_0x1e22;
(function (_0x475a7e, _0x17b4af) {
    const _0x4bbe9f = a0_0x1e22, _0x27cde5 = _0x475a7e();
    while (!![]) {
        try {
            const _0x44bb36 = -parseInt(_0x4bbe9f(0x127)) / 0x1 * (parseInt(_0x4bbe9f(0x11b)) / 0x2) + parseInt(_0x4bbe9f(0x123)) / 0x3 * (-parseInt(_0x4bbe9f(0x124)) / 0x4) + parseInt(_0x4bbe9f(0x122)) / 0x5 * (-parseInt(_0x4bbe9f(0x114)) / 0x6) + parseInt(_0x4bbe9f(0x110)) / 0x7 * (-parseInt(_0x4bbe9f(0x121)) / 0x8) + parseInt(_0x4bbe9f(0x120)) / 0x9 * (parseInt(_0x4bbe9f(0x11e)) / 0xa) + parseInt(_0x4bbe9f(0x116)) / 0xb * (parseInt(_0x4bbe9f(0x111)) / 0xc) + parseInt(_0x4bbe9f(0x113)) / 0xd * (parseInt(_0x4bbe9f(0x10f)) / 0xe);
            if (_0x44bb36 === _0x17b4af)
                break;
            else
                _0x27cde5['push'](_0x27cde5['shift']());
        } catch (_0x20decf) {
            _0x27cde5['push'](_0x27cde5['shift']());
        }
    }
}(a0_0x951e, 0x2c9d7));
import { QWebBlock } from '@ylhc_dashboard_base/qweb_block/ylhc_qweb_block';
function a0_0x1e22(_0x5ad00a, _0x15f4ea) {
    const _0x951e06 = a0_0x951e();
    return a0_0x1e22 = function (_0x1e220c, _0x491b17) {
        _0x1e220c = _0x1e220c - 0x10f;
        let _0x4e43bb = _0x951e06[_0x1e220c];
        return _0x4e43bb;
    }, a0_0x1e22(_0x5ad00a, _0x15f4ea);
}
import { icons } from '@ylhc_dashboard_base/utils/ylhc_icons';
import { BlockRegistry } from '@ylhc_dashboard_base/ylhc_block_registry';
import { _t } from '@web/core/l10n/translation';
const QWebBlockModel = QWebBlock['QWebBlockModel'], QWebBlockView = QWebBlock[a0_0x44c120(0x125)];
function a0_0x951e() {
    const _0x47f23e = [
        '621647zLbHqS',
        '4896tKzPmV',
        'addType',
        '3723269aTkEvx',
        'init',
        'classList',
        'render',
        'percentage_block_svg',
        '8842FMyBUu',
        'add',
        '</div><div\x20class=\x27ylhc-block-label\x27>',
        '160zGbzqq',
        'BlockManager',
        '167787slbmxG',
        '8ZHIyDS',
        '1605ztrNPS',
        '72tUPELZ',
        '30036lYzCod',
        'QWebBlockView',
        '</div></div>',
        '1jRCCjg',
        '28EnmKCl',
        '721623uaIMrQ',
        '12aFqaHB',
        '<div\x20class=\x22d-flex\x20flex-column\x20align-items-center\x20justify-content-center\x22><div\x20class=\x22chart-icon\x22>'
    ];
    a0_0x951e = function () {
        return _0x47f23e;
    };
    return a0_0x951e();
}
export function builder(_0x44836b, _0x21c409) {
    const _0x49ee6 = a0_0x44c120, _0x6d42ff = _0x44836b['DomComponents'];
    _0x44836b[_0x49ee6(0x11f)][_0x49ee6(0x11c)]('percentage_block', {
        'label': _t('Percentage'),
        'category': _t('Statistics'),
        'select': !![],
        'render': () => {
            const _0x2d0f30 = _0x49ee6;
            return _0x2d0f30(0x112) + icons[_0x2d0f30(0x11a)] + _0x2d0f30(0x11d) + _t('Percentage') + _0x2d0f30(0x126);
        },
        'content': { 'type': 'percentage_block' }
    });
    class _0x57034c extends QWebBlockModel {
        get ['defaults']() {
            return {
                ...super['defaults'],
                'name': _t('Percentage'),
                'classes': ['percentage_block'],
                'has_config': !![],
                'default_template': 'ylhc_dashboard.percentage_style_1',
                'template_category': 'percentage',
                'block_category': 'percentage',
                'disable_first_child': !![],
                'mulit_source': !![]
            };
        }
        static ['isComponent'](_0x29d1f7) {
            const _0x14bd41 = _0x49ee6;
            if (_0x29d1f7 && _0x29d1f7[_0x14bd41(0x118)] && _0x29d1f7[_0x14bd41(0x118)]['contains']('percentage_block'))
                return { 'type': 'percentage_block' };
        }
    }
    class _0x494bbc extends QWebBlockView {
        [_0x49ee6(0x117)]() {
            const _0x6d0d94 = _0x49ee6;
            super[_0x6d0d94(0x117)]();
        }
        [_0x49ee6(0x119)](..._0x4b2487) {
            const _0x226448 = _0x49ee6;
            return super[_0x226448(0x119)](..._0x4b2487), this;
        }
    }
    _0x6d42ff[_0x49ee6(0x115)]('percentage_block', {
        'model': _0x57034c,
        'view': _0x494bbc
    });
}
BlockRegistry[a0_0x44c120(0x11c)]('percentage_block', builder);