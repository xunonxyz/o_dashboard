function a0_0x213c(_0x21c322, _0x16bb85) {
    const _0x4806a8 = a0_0x4806();
    return a0_0x213c = function (_0x213c3f, _0x1d0d33) {
        _0x213c3f = _0x213c3f - 0x1a7;
        let _0x46a454 = _0x4806a8[_0x213c3f];
        return _0x46a454;
    }, a0_0x213c(_0x21c322, _0x16bb85);
}
function a0_0x4806() {
    const _0x4a52c2 = [
        'setStyle',
        '524426TYXCMn',
        '10msCLQN',
        'init',
        '1084976wQjdaB',
        '1460328QzOhge',
        'get',
        '24CzBGye',
        '128088OOGnXQ',
        'componentView',
        'dragMode',
        '21SvTdSa',
        'normal',
        '</div></div>',
        'Editor',
        'config',
        'defaults',
        '6502225KWzbcn',
        '<div\x20class=\x22d-flex\x20flex-column\x20align-items-center\x20justify-content-center\x22><div\x20class=\x22chart-icon-custom\x22>',
        '\x0a<svg\x20width=\x2224\x22\x20height=\x2224\x22\x20viewBox=\x220\x200\x2024\x2024\x22\x20fill=\x22none\x22\x20xmlns=\x22http://www.w3.org/2000/svg\x22>\x0a\x20\x20\x20\x20<rect\x20x=\x222\x22\x20y=\x222\x22\x20width=\x2220\x22\x20height=\x2220\x22\x20rx=\x223\x22\x20stroke=\x22currentColor\x22\x20stroke-width=\x222\x22\x20fill=\x22none\x22/>\x0a\x20\x20\x20\x20<rect\x20x=\x226\x22\x20y=\x226\x22\x20width=\x2212\x22\x20height=\x2212\x22\x20rx=\x221\x22\x20stroke=\x22currentColor\x22\x20stroke-width=\x221\x22\x20fill=\x22rgba(0,123,255,0.1)\x22/>\x0a\x20\x20\x20\x20<path\x20d=\x22M8\x208h8M8\x2012h8M8\x2016h4\x22\x20stroke=\x22currentColor\x22\x20stroke-width=\x221\x22\x20opacity=\x220.7\x22/>\x0a\x20\x20\x20\x20<circle\x20cx=\x2219\x22\x20cy=\x225\x22\x20r=\x222\x22\x20fill=\x22#28a745\x22\x20stroke=\x22white\x22\x20stroke-width=\x221\x22/>\x0a</svg>',
        'BlockManager',
        '</div><div\x20class=\x27ylhc-block-label\x27>',
        'add',
        'disable_children',
        'isComponent',
        'classList',
        'component',
        'addType',
        '5102274xWVxbS',
        '6989391QuQIJx'
    ];
    a0_0x4806 = function () {
        return _0x4a52c2;
    };
    return a0_0x4806();
}
const a0_0x4fb71c = a0_0x213c;
(function (_0x30a6cb, _0x1bae34) {
    const _0x2d4b23 = a0_0x213c, _0xb9b96d = _0x30a6cb();
    while (!![]) {
        try {
            const _0x2b0845 = parseInt(_0x2d4b23(0x1b8)) / 0x1 + parseInt(_0x2d4b23(0x1b4)) / 0x2 + parseInt(_0x2d4b23(0x1bb)) / 0x3 * (-parseInt(_0x2d4b23(0x1ba)) / 0x4) + parseInt(_0x2d4b23(0x1c4)) / 0x5 + -parseInt(_0x2d4b23(0x1b1)) / 0x6 + parseInt(_0x2d4b23(0x1be)) / 0x7 * (-parseInt(_0x2d4b23(0x1b7)) / 0x8) + -parseInt(_0x2d4b23(0x1b2)) / 0x9 * (parseInt(_0x2d4b23(0x1b5)) / 0xa);
            if (_0x2b0845 === _0x1bae34)
                break;
            else
                _0xb9b96d['push'](_0xb9b96d['shift']());
        } catch (_0x1dd1b3) {
            _0xb9b96d['push'](_0xb9b96d['shift']());
        }
    }
}(a0_0x4806, 0xb2f26));
import { BlockRegistry } from '@ylhc_dashboard_base/ylhc_block_registry';
import { _t } from '@web/core/l10n/translation';
const ComponentModel = grapesjs[a0_0x4fb71c(0x1af)], ComponentView = grapesjs[a0_0x4fb71c(0x1bc)], boxIcon = a0_0x4fb71c(0x1a8);
function builder(_0x47e089, _0x2def89) {
    const _0x449453 = a0_0x4fb71c, _0x3d9c5c = _0x47e089['DomComponents'];
    _0x47e089[_0x449453(0x1a9)][_0x449453(0x1ab)]('box', {
        'label': _t('Box'),
        'category': _t('Basic'),
        'select': !![],
        'render': () => {
            const _0x11678e = _0x449453;
            return _0x11678e(0x1a7) + boxIcon + _0x11678e(0x1aa) + _t('Box') + _0x11678e(0x1c0);
        },
        'content': { 'type': 'box' }
    });
    class _0x9618a9 extends ComponentModel {
        get [_0x449453(0x1c3)]() {
            const _0x38455c = _0x449453;
            return {
                ...super[_0x38455c(0x1c3)],
                'name': _t('Box'),
                'classes': ['ylhc_box'],
                'resizable': !![],
                'initStyle': {
                    'normal': {
                        'min-width': '10px',
                        'min-height': '10px'
                    },
                    'dragMode': {
                        'width': '400px',
                        'height': '300px'
                    }
                }
            };
        }
        [_0x449453(0x1b6)]() {
            const _0x3e4f21 = _0x449453;
            super['init']();
            let _0x1fd9a3 = this['em'][_0x3e4f21(0x1c1)];
            if (!_0x1fd9a3)
                return;
            if (!this[_0x3e4f21(0x1b9)]('initStyle'))
                return;
            const _0x45e5c2 = _0x1fd9a3[_0x3e4f21(0x1c2)];
            _0x1fd9a3['on']('canvas:drop', (_0x3de6cc, _0x16cead) => {
                const _0x3d1972 = _0x3e4f21;
                if (_0x16cead != this)
                    return;
                let _0x5d3281 = this[_0x3d1972(0x1b9)]('initStyle');
                _0x45e5c2[_0x3d1972(0x1bd)] ? _0x16cead[_0x3d1972(0x1b3)](_0x5d3281[_0x3d1972(0x1bd)] || {}) : _0x16cead[_0x3d1972(0x1b3)](_0x5d3281[_0x3d1972(0x1bf)] || {});
            }), this[_0x3e4f21(0x1b9)]('disable_children') && this[_0x3e4f21(0x1ac)]();
        }
        static [_0x449453(0x1ad)](_0x1a4a6c) {
            const _0x11233c = _0x449453;
            if (_0x1a4a6c && _0x1a4a6c['classList'] && _0x1a4a6c[_0x11233c(0x1ae)]['contains']('ylhc_box'))
                return { 'type': 'box' };
        }
    }
    class _0x4c7f84 extends ComponentView {
    }
    _0x3d9c5c[_0x449453(0x1b0)]('box', {
        'model': _0x9618a9,
        'view': _0x4c7f84
    });
}
BlockRegistry[a0_0x4fb71c(0x1ab)]('box', builder);