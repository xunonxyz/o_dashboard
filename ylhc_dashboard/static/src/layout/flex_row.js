const a0_0x15655e = a0_0x10d0;
(function (_0x2673c4, _0x505551) {
    const _0x2a1bf6 = a0_0x10d0, _0x376495 = _0x2673c4();
    while (!![]) {
        try {
            const _0x3d6c9e = parseInt(_0x2a1bf6(0x8e)) / 0x1 * (-parseInt(_0x2a1bf6(0x94)) / 0x2) + parseInt(_0x2a1bf6(0x89)) / 0x3 + parseInt(_0x2a1bf6(0x96)) / 0x4 * (parseInt(_0x2a1bf6(0x8f)) / 0x5) + -parseInt(_0x2a1bf6(0x88)) / 0x6 * (parseInt(_0x2a1bf6(0x87)) / 0x7) + parseInt(_0x2a1bf6(0x98)) / 0x8 + -parseInt(_0x2a1bf6(0x93)) / 0x9 + parseInt(_0x2a1bf6(0x90)) / 0xa;
            if (_0x3d6c9e === _0x505551)
                break;
            else
                _0x376495['push'](_0x376495['shift']());
        } catch (_0x15e7da) {
            _0x376495['push'](_0x376495['shift']());
        }
    }
}(a0_0x286d, 0xd0c7e));
function a0_0x286d() {
    const _0x225a4e = [
        '1822455emZLBN',
        '24058240BoWoNf',
        'componentView',
        'component',
        '11763297wuTYhP',
        '2TGTyOg',
        '<div\x20class=\x22d-flex\x20flex-column\x20align-items-center\x20justify-content-center\x22><div\x20class=\x22chart-icon-custom\x22>',
        '4yFegww',
        'defaults',
        '1984000HfYIsV',
        '</div></div>',
        'DomComponents',
        '13293XxaTGY',
        '138Jyxmjd',
        '47346LtEjLS',
        'contains',
        'classList',
        'add',
        'BlockManager',
        '828221UAZnvg'
    ];
    a0_0x286d = function () {
        return _0x225a4e;
    };
    return a0_0x286d();
}
import { BlockRegistry } from '@ylhc_dashboard_base/ylhc_block_registry';
import { icons } from '@ylhc_dashboard_base/utils/ylhc_icons';
import { _t } from '@web/core/l10n/translation';
let flex_row_svg = '<svg class="icon" viewBox="0 0 1285 1024" version="1.1" xmlns="http://www.w3.org/2000/svg"><path d="M1128.17774235 201.78127352v630.47289593c-331.19126441-0.03067118-661.74429045-0.03067118-992.93555485 0V201.78127352h992.93555485z m-312.46812 55.53119409v519.40825214h256.93692593v-519.40825214H815.70962235z m-312.46586515-0.10825251v519.62475714h256.93467031V257.20444066H503.2437572z m-55.53141963 0.10825251h-256.93692593v519.40825214h256.93692593v-519.40825214z"></path></svg>';
const Component = grapesjs[a0_0x15655e(0x92)], ComponentView = grapesjs[a0_0x15655e(0x91)];
function a0_0x10d0(_0x43600e, _0x49b9fa) {
    const _0x286d78 = a0_0x286d();
    return a0_0x10d0 = function (_0x10d0ec, _0x1a175b) {
        _0x10d0ec = _0x10d0ec - 0x85;
        let _0x32911d = _0x286d78[_0x10d0ec];
        return _0x32911d;
    }, a0_0x10d0(_0x43600e, _0x49b9fa);
}
function builder(_0x162deb, _0x3615bf) {
    const _0x577199 = a0_0x15655e;
    _0x162deb[_0x577199(0x8d)][_0x577199(0x8c)]('flex_row', {
        'label': _t('Flex Row'),
        'category': _t('Layout'),
        'select': !![],
        'render': () => {
            const _0x3cba94 = _0x577199;
            return _0x3cba94(0x95) + flex_row_svg + '</div><div\x20class=\x27anita-block-label\x27>' + _t('Flex Row') + _0x3cba94(0x85);
        },
        'content': '<div class="d-flex ylhc-flex-row flex-row"></div>'
    });
    const _0x2115a6 = _0x162deb[_0x577199(0x86)];
    class _0x2b30a8 extends Component {
        static ['isComponent'](_0x405f02) {
            const _0x4dcd42 = _0x577199;
            if (_0x405f02 && _0x405f02[_0x4dcd42(0x8b)] && _0x405f02[_0x4dcd42(0x8b)][_0x4dcd42(0x8a)]('ylhc-flex-row'))
                return { 'type': 'flex_row' };
        }
        get ['defaults']() {
            const _0x1fca7d = _0x577199;
            return {
                ...super[_0x1fca7d(0x97)],
                'classes': ['ylhc-flex-row'],
                'initStyle': {
                    'min-height': '10px',
                    'height': '100%'
                }
            };
        }
    }
    class _0x54404c extends ComponentView {
    }
    _0x2115a6['addType']('flex-row', {
        'model': _0x2b30a8,
        'view': _0x54404c
    });
}
BlockRegistry[a0_0x15655e(0x8c)]('flex_row', builder);