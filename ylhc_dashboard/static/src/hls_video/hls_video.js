const a0_0x232851 = a0_0x252b;
(function (_0x40c248, _0x486a85) {
    const _0x24646f = a0_0x252b, _0x594b9b = _0x40c248();
    while (!![]) {
        try {
            const _0x2ab4b8 = parseInt(_0x24646f(0x96)) / 0x1 * (parseInt(_0x24646f(0xaf)) / 0x2) + parseInt(_0x24646f(0x94)) / 0x3 * (parseInt(_0x24646f(0xad)) / 0x4) + parseInt(_0x24646f(0x9d)) / 0x5 * (parseInt(_0x24646f(0x99)) / 0x6) + -parseInt(_0x24646f(0xa8)) / 0x7 + -parseInt(_0x24646f(0xb9)) / 0x8 * (-parseInt(_0x24646f(0x9e)) / 0x9) + -parseInt(_0x24646f(0xb7)) / 0xa * (-parseInt(_0x24646f(0x9b)) / 0xb) + -parseInt(_0x24646f(0xa6)) / 0xc * (parseInt(_0x24646f(0xb4)) / 0xd);
            if (_0x2ab4b8 === _0x486a85)
                break;
            else
                _0x594b9b['push'](_0x594b9b['shift']());
        } catch (_0x47e3c6) {
            _0x594b9b['push'](_0x594b9b['shift']());
        }
    }
}(a0_0x243d, 0x8c4c9));
import { BlockRegistry } from '@ylhc_dashboard_base/ylhc_block_registry';
import { icons } from '@ylhc_dashboard_base/utils/ylhc_icons';
import { _t } from '@web/core/l10n/translation';
import { BlockBase } from '@ylhc_dashboard_base/ylhc_block_base';
const BaseView = BlockBase['BaseView'], BaseModel = BlockBase[a0_0x232851(0xb6)];
function a0_0x243d() {
    const _0x44cd9e = [
        'classList',
        'loadSource',
        'Events',
        'isComponent',
        '602572oHEzVR',
        '<div\x20class=\x22d-flex\x20flex-column\x20align-items-center\x20justify-content-center\x22><div\x20class=\x22chart-icon\x22>',
        '25426ARtPNa',
        'pause',
        'destroy',
        'addType',
        'MANIFEST_PARSED',
        '165893qdcWwY',
        'events',
        'BaseModel',
        '9900ddRsEq',
        'add',
        '64ZygtUQ',
        'init',
        'removed',
        'contains',
        '21vcKzZx',
        'tagName',
        '53BDeAng',
        'play',
        'stopLoad',
        '18348uIqMRD',
        'render',
        '6908NOTaas',
        'hls',
        '1590ovygMx',
        '403812UASxJL',
        'ensure_libs',
        'attachMedia',
        'DomComponents',
        'defaults',
        'model',
        'hls_video_svg',
        'prototype',
        '2124vlsqdu',
        'listenTo',
        '5936252nkuOwR'
    ];
    a0_0x243d = function () {
        return _0x44cd9e;
    };
    return a0_0x243d();
}
export function builder(_0x161c70, _0x5585cd) {
    const _0x1ea7a7 = a0_0x232851, _0x33d59b = _0x161c70[_0x1ea7a7(0xa1)];
    _0x161c70['BlockManager'][_0x1ea7a7(0xb8)]('hls_video', {
        'label': _t('HLS Video'),
        'category': _t('HLS Video'),
        'select': !![],
        'render': () => {
            const _0x5c05f2 = _0x1ea7a7;
            return _0x5c05f2(0xae) + icons[_0x5c05f2(0xa4)] + '</div><div\x20class=\x27ylhc-block-label\x27>' + _t('HLS Video') + '</div></div>';
        },
        'content': { 'type': 'hls_video' }
    });
    class _0x115fdb extends BaseModel {
        get [_0x1ea7a7(0xa2)]() {
            const _0x3c0b25 = _0x1ea7a7;
            return {
                ...super[_0x3c0b25(0xa2)],
                'tagName': 'video',
                'name': _t('HLS Video'),
                'fetch_model_data': ![],
                'result_type': 'standard',
                'classes': ['hls_video'],
                'has_config': ![],
                'template_category': 'hls_video',
                'search_sensitive': ![],
                'js_libs': ['/ylhc_dashboard/static/libs/hls/hls.js'],
                'traits': [{
                        'type': 'text',
                        'name': 'url',
                        'label': _t('URL')
                    }],
                'attributes': { 'url': 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8' }
            };
        }
        static [_0x1ea7a7(0xac)](_0x2444be) {
            const _0x1f64e2 = _0x1ea7a7;
            if (_0x2444be && _0x2444be['classList'] && _0x2444be[_0x1f64e2(0xa9)][_0x1f64e2(0x93)]('hls_video'))
                return { 'type': 'hls_video' };
        }
    }
    class _0x3bcaba extends BaseView {
        constructor() {
            const _0x1bb8f9 = _0x1ea7a7;
            super(), this[_0x1bb8f9(0x95)] = 'video', this[_0x1bb8f9(0xb5)] = { ...BaseView[_0x1bb8f9(0xa5)][_0x1bb8f9(0xb5)] };
        }
        [_0x1ea7a7(0xba)]() {
            const _0x364337 = _0x1ea7a7;
            super[_0x364337(0xba)](), this[_0x364337(0xa7)](this[_0x364337(0xa3)], 'change:url', this[_0x364337(0x9a)]);
        }
        [_0x1ea7a7(0x9a)]() {
            const _0x253cab = _0x1ea7a7;
            return super[_0x253cab(0x9a)](), this[_0x253cab(0xa3)][_0x253cab(0x9f)]()['then'](() => {
                const _0x2cc511 = _0x253cab;
                this['hls'] && (this[_0x2cc511(0x9c)]['destroy'](), this[_0x2cc511(0x9c)] = null), Hls['isSupported']() && (this['hls'] = new Hls(), this[_0x2cc511(0x9c)][_0x2cc511(0xa0)](this['el']), this[_0x2cc511(0x9c)]['on'](Hls[_0x2cc511(0xab)]['MEDIA_ATTACHED'], () => {
                    const _0x41baed = _0x2cc511, _0x62de04 = this[_0x41baed(0xa3)]['get']('attributes')['url'];
                    this[_0x41baed(0x9c)][_0x41baed(0xaa)](_0x62de04), this[_0x41baed(0x9c)]['on'](Hls[_0x41baed(0xab)][_0x41baed(0xb3)], () => {
                    });
                }), setTimeout(() => {
                    const _0x1c564c = _0x2cc511;
                    this['el'][_0x1c564c(0x97)]();
                }, 0x3e8));
            }), this;
        }
        [_0x1ea7a7(0x92)]() {
            const _0x3f6d13 = _0x1ea7a7;
            super['removed'](), this[_0x3f6d13(0x9c)] && (this['el'][_0x3f6d13(0xb0)](), this[_0x3f6d13(0x9c)][_0x3f6d13(0x98)](), this['hls'][_0x3f6d13(0xb1)](), this['hls'] = null);
        }
    }
    _0x33d59b[_0x1ea7a7(0xb2)]('hls_video', {
        'model': _0x115fdb,
        'view': _0x3bcaba
    });
}
function a0_0x252b(_0x148789, _0x2fddf1) {
    const _0x243d2a = a0_0x243d();
    return a0_0x252b = function (_0x252b68, _0x2d73f6) {
        _0x252b68 = _0x252b68 - 0x92;
        let _0x59e664 = _0x243d2a[_0x252b68];
        return _0x59e664;
    }, a0_0x252b(_0x148789, _0x2fddf1);
}
BlockRegistry[a0_0x232851(0xb8)]('hls_video', builder);