const a0_0x26521e = a0_0x2aaf;
(function (_0x476615, _0x1187ca) {
    const _0x855b08 = a0_0x2aaf, _0x1006ab = _0x476615();
    while (!![]) {
        try {
            const _0x2df404 = parseInt(_0x855b08(0xf8)) / 0x1 * (parseInt(_0x855b08(0xf6)) / 0x2) + -parseInt(_0x855b08(0xf7)) / 0x3 + -parseInt(_0x855b08(0xed)) / 0x4 * (-parseInt(_0x855b08(0xeb)) / 0x5) + -parseInt(_0x855b08(0xfa)) / 0x6 + -parseInt(_0x855b08(0xea)) / 0x7 + parseInt(_0x855b08(0xf1)) / 0x8 * (-parseInt(_0x855b08(0xf3)) / 0x9) + parseInt(_0x855b08(0xf2)) / 0xa * (parseInt(_0x855b08(0xee)) / 0xb);
            if (_0x2df404 === _0x1187ca)
                break;
            else
                _0x1006ab['push'](_0x1006ab['shift']());
        } catch (_0x4efb46) {
            _0x1006ab['push'](_0x1006ab['shift']());
        }
    }
}(a0_0x3ec4, 0x9328e));
import { BlockRegistry } from '@ylhc_dashboard_base/ylhc_block_registry';
import { _t } from '@web/core/l10n/translation';
function a0_0x2aaf(_0x286a25, _0x33d729) {
    const _0x3ec445 = a0_0x3ec4();
    return a0_0x2aaf = function (_0x2aafba, _0x164745) {
        _0x2aafba = _0x2aafba - 0xe9;
        let _0x20a968 = _0x3ec445[_0x2aafba];
        return _0x20a968;
    }, a0_0x2aaf(_0x286a25, _0x33d729);
}
const Component = grapesjs[a0_0x26521e(0xfb)], ComponentView = grapesjs[a0_0x26521e(0xec)];
function a0_0x3ec4() {
    const _0x46a34e = [
        'init',
        'classList',
        '271736UOdQka',
        '77320UilDRd',
        '207GkXrGp',
        '</div><div\x20class=\x27anita-block-label\x27>',
        'isComponent',
        '2sUJlpI',
        '522246xncgqP',
        '923277jgsxrT',
        'contains',
        '5624904XSwpoB',
        'component',
        'defaults',
        '<div\x20class=\x22d-flex\x20flex-column\x20align-items-center\x20justify-content-center\x22><div\x20class=\x22chart-icon-custom\x22>',
        'add',
        '7111972nsJPsI',
        '20aQDNkI',
        'componentView',
        '492920JCHiRm',
        '2981SPoFUZ'
    ];
    a0_0x3ec4 = function () {
        return _0x46a34e;
    };
    return a0_0x3ec4();
}
let flex_column_svg = '<svg class="icon" viewBox="0 0 1285 1024" version="1.1" xmlns="http://www.w3.org/2000/svg"><path d="M971.55205979 1000.17774237l-630.47289593 0c0.03067118-331.1912644 0.03067118-661.74429045-1e-8-992.93555485L971.55205979 7.24218752l0 992.93555485z m-55.53119409-312.46812l-519.40825214 0 0 256.93692593 519.40825214 0L916.0208657 687.70962237z m0.10825251-312.46586515l-519.62475714 0 0 256.93467031L916.12889265 632.17842753 916.12889265 375.24375722z m-0.10825251-55.53141963l0-256.93692593-519.40825214 0 0 256.93692592 519.40825214 1e-8z"></path></svg>';
function builder(_0x24ac7e, _0x210fc1) {
    const _0x417907 = a0_0x26521e;
    _0x24ac7e['BlockManager'][_0x417907(0xe9)]('flex_column', {
        'label': _t('Flex Column'),
        'category': _t('Layout'),
        'select': !![],
        'render': () => {
            const _0x583bc1 = _0x417907;
            return _0x583bc1(0xfd) + flex_column_svg + _0x583bc1(0xf4) + _t('Flex Column') + '</div></div>';
        },
        'content': '<div class="d-flex ylhc-flex-column flex-column"></div>'
    });
    const _0x463715 = _0x24ac7e['DomComponents'];
    class _0x4d026e extends Component {
        static [_0x417907(0xf5)](_0xd149c9) {
            const _0x11b1f9 = _0x417907;
            if (_0xd149c9 && _0xd149c9[_0x11b1f9(0xf0)] && _0xd149c9[_0x11b1f9(0xf0)][_0x11b1f9(0xf9)]('ylhc-flex-column'))
                return { 'type': 'flex_column' };
        }
        get [_0x417907(0xfc)]() {
            const _0xf7d87 = _0x417907;
            return {
                ...super[_0xf7d87(0xfc)],
                'classes': ['ylhc-flex-column'],
                'initStyle': { 'width': '100%' }
            };
        }
    }
    class _0x58cf2f extends ComponentView {
        [_0x417907(0xef)]() {
            const _0x47708c = _0x417907;
            super[_0x47708c(0xef)]();
        }
    }
    _0x463715['addType']('flex-column', {
        'model': _0x4d026e,
        'view': _0x58cf2f
    });
}
BlockRegistry[a0_0x26521e(0xe9)]('flex_column', builder);