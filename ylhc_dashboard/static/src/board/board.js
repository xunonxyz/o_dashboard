(function (_0x589799, _0x1e81b8) {
    const _0x3fe21c = a0_0x2ebf, _0x246759 = _0x589799();
    while (!![]) {
        try {
            const _0x3568a8 = parseInt(_0x3fe21c(0x7f)) / 0x1 * (parseInt(_0x3fe21c(0x76)) / 0x2) + parseInt(_0x3fe21c(0x78)) / 0x3 * (parseInt(_0x3fe21c(0x7e)) / 0x4) + parseInt(_0x3fe21c(0x7c)) / 0x5 + parseInt(_0x3fe21c(0x77)) / 0x6 + -parseInt(_0x3fe21c(0x79)) / 0x7 + -parseInt(_0x3fe21c(0x7a)) / 0x8 * (parseInt(_0x3fe21c(0x7d)) / 0x9) + -parseInt(_0x3fe21c(0x7b)) / 0xa;
            if (_0x3568a8 === _0x1e81b8)
                break;
            else
                _0x246759['push'](_0x246759['shift']());
        } catch (_0x42d4af) {
            _0x246759['push'](_0x246759['shift']());
        }
    }
}(a0_0x26a2, 0x453e8));
const a0_0x4ebb0f = a0_0x1782;
(function (_0x4285c0, _0x3e115e) {
    const _0x2a1069 = a0_0x1782, _0x435405 = _0x4285c0();
    while (!![]) {
        try {
            const _0x4c3d31 = parseInt(_0x2a1069(0xbb)) / 0x1 * (-parseInt(_0x2a1069(0xba)) / 0x2) + -parseInt(_0x2a1069(0x9c)) / 0x3 * (parseInt(_0x2a1069(0xb6)) / 0x4) + -parseInt(_0x2a1069(0x9a)) / 0x5 + -parseInt(_0x2a1069(0x9d)) / 0x6 * (-parseInt(_0x2a1069(0x85)) / 0x7) + -parseInt(_0x2a1069(0x8c)) / 0x8 + -parseInt(_0x2a1069(0x87)) / 0x9 * (-parseInt(_0x2a1069(0xa1)) / 0xa) + parseInt(_0x2a1069(0x8e)) / 0xb;
            if (_0x4c3d31 === _0x3e115e)
                break;
            else
                _0x435405['push'](_0x435405['shift']());
        } catch (_0x6b7858) {
            _0x435405['push'](_0x435405['shift']());
        }
    }
}(a0_0x3c77, 0x5015d));
import { BlockRegistry } from '@ylhc_dashboard_base/ylhc_block_registry';
import { _t } from '@web/core/l10n/translation';
import { waitForElement } from '@ylhc_dashboard_base/utils/ylhc_util';
const ComponentModel = grapesjs[a0_0x4ebb0f(0xa8)], ComponentView = grapesjs['componentView'];
function a0_0x1782(_0x454703, _0x276a4f) {
    const _0x2c503b = a0_0x3c77();
    return a0_0x1782 = function (_0x44ef37, _0x2fb0c5) {
        _0x44ef37 = _0x44ef37 - 0x85;
        let _0x133b70 = _0x2c503b[_0x44ef37];
        return _0x133b70;
    }, a0_0x1782(_0x454703, _0x276a4f);
}
function builder(_0x1381ab, _0x3ae481) {
    const _0x10dde2 = a0_0x4ebb0f, _0x506375 = _0x1381ab['DomComponents'];
    let _0x4a3087 = _0x1381ab[_0x10dde2(0xab)];
    if (!_0x4a3087[_0x10dde2(0x91)])
        return;
    class _0x514dbd extends ComponentModel {
        get ['defaults']() {
            const _0x4b6e91 = _0x10dde2;
            return {
                ...super[_0x4b6e91(0x93)],
                'name': 'Board',
                'classes': [
                    'ylhc_board',
                    'gjs-relative'
                ],
                'resizable': ![],
                'highlightable': ![],
                'hoverable': ![],
                'draggable': ![],
                'removable': ![],
                'copyable': ![],
                'traits': [
                    {
                        'type': 'text',
                        'label': _t('Id'),
                        'name': 'id'
                    },
                    {
                        'type': 'integer',
                        'label': _t('Width'),
                        'name': 'width',
                        'default': 0x780
                    },
                    {
                        'type': 'integer',
                        'label': _t('Height'),
                        'name': 'height',
                        'default': 0x438
                    },
                    {
                        'type': 'select',
                        'label': _t('Scale Mode'),
                        'name': 'scale_mode',
                        'options': [
                            {
                                'value': 'no_scale',
                                'name': _t('No Scale')
                            },
                            {
                                'value': 'fit_width',
                                'name': _t('Fit Width')
                            },
                            {
                                'value': 'fit_height',
                                'name': _t('Fit Height')
                            },
                            {
                                'value': 'cover',
                                'name': _t('Cover')
                            }
                        ],
                        'default': 'cover'
                    }
                ]
            };
        }
        [_0x10dde2(0xa0)]() {
            const _0x27c6ae = _0x10dde2;
            super[_0x27c6ae(0xa0)]();
            if (this['em'][_0x27c6ae(0xaa)])
                return;
            let _0x49ca17 = this[_0x27c6ae(0x95)]('attributes')['width'], _0x1b9aa1 = this[_0x27c6ae(0x95)]('attributes')['height'];
            this[_0x27c6ae(0x94)]('width', _0x49ca17), this['set']('height', _0x1b9aa1);
            let _0x39337d = this[_0x27c6ae(0xa7)]();
            _0x39337d[_0x27c6ae(0x94)]('selectable', ![]), _0x39337d[_0x27c6ae(0x94)]('hoverable', ![]);
            let _0x858a54 = _0x39337d[_0x27c6ae(0x9f)]('<div class="ylhc_width" />')[0x0], _0x4134c3 = _0x39337d['append']('<div class="ylhc_height" />')[0x0];
            _0x858a54[_0x27c6ae(0x98)]({ 'width': _0x49ca17 * 0x2 + 'px' }), _0x4134c3['addStyle']({ 'height': _0x1b9aa1 * 0x2 + 'px' }), this[_0x27c6ae(0xb3)](this, 'change:attributes:width', (_0x20afac, _0x398215) => {
                const _0x4b4419 = _0x27c6ae;
                this[_0x4b4419(0x98)]({ 'width': _0x398215 + 'px' }), _0x858a54[_0x4b4419(0x98)]({ 'width': _0x398215 + 'px' });
            }), this[_0x27c6ae(0xb3)](this, 'change:attributes:height', (_0x59957b, _0x10c0a2) => {
                const _0x5e6123 = _0x27c6ae;
                this['addStyle']({ 'height': _0x10c0a2 + 'px' }), _0x4134c3[_0x5e6123(0x98)]({ 'height': _0x10c0a2 + 'px' });
            });
        }
        static [_0x10dde2(0xac)](_0x553dc2) {
            const _0x265158 = _0x10dde2;
            if (_0x553dc2 && _0x553dc2[_0x265158(0xb7)] && _0x553dc2[_0x265158(0xb7)][_0x265158(0x89)]('ylhc_board'))
                return { 'type': 'board' };
        }
    }
    class _0x114c46 extends ComponentView {
        constructor(_0x37f455, _0x28ca96) {
            const _0x5036e3 = _0x10dde2;
            super(_0x37f455, _0x28ca96), this['isPanning'] = ![], this['startX'] = 0x0, this[_0x5036e3(0x96)] = 0x0, this[_0x5036e3(0xa3)] = 0x0, this[_0x5036e3(0x9b)] = 0x0;
        }
        ['render']() {
            const _0x557638 = _0x10dde2;
            super['render']();
            let _0x3137ca = this['model'][_0x557638(0x95)]('width'), _0xb1ff3f = this[_0x557638(0x92)]['get']('height');
            return this[_0x557638(0x92)][_0x557638(0x98)]({
                'width': _0x3137ca + 'px',
                'height': _0xb1ff3f + 'px',
                'left': _0x3137ca / 0x2 + 'px',
                'top': _0xb1ff3f / 0x2 + 'px'
            }), this[_0x557638(0x90)](), this;
        }
        [_0x10dde2(0x90)]() {
            const _0x179dd1 = _0x10dde2;
            let _0xb58a58 = this['model'][_0x179dd1(0xa7)](), _0x4eb111 = _0xb58a58['view'];
            if (!_0x4eb111)
                return;
            const _0x495048 = _0x4eb111['el'];
            this[_0x179dd1(0xad)] = _0x1178ea => {
                const _0x41faf8 = _0x179dd1;
                _0x1178ea[_0x41faf8(0x86)] === 0x2 && (this[_0x41faf8(0x8b)] = !![], this['startX'] = _0x1178ea[_0x41faf8(0xaf)], this[_0x41faf8(0x96)] = _0x1178ea[_0x41faf8(0xb1)], this[_0x41faf8(0xa3)] = _0x495048['scrollLeft'], this[_0x41faf8(0x9b)] = _0x495048[_0x41faf8(0xb5)], _0x495048[_0x41faf8(0x99)][_0x41faf8(0xb9)] = 'grabbing');
            }, this[_0x179dd1(0xa5)] = _0x3268eb => {
                const _0x286cb8 = _0x179dd1;
                _0x3268eb[_0x286cb8(0xa4)]();
            }, this['onMouseMove'] = _0x25c790 => {
                const _0x167ec8 = _0x179dd1;
                if (!this[_0x167ec8(0x8b)])
                    return;
                const _0x404e5b = _0x25c790[_0x167ec8(0xaf)] - this[_0x167ec8(0x97)], _0x4a9716 = _0x25c790[_0x167ec8(0xb1)] - this[_0x167ec8(0x96)];
                _0x495048['scrollLeft'] = this[_0x167ec8(0xa3)] - _0x404e5b, _0x495048[_0x167ec8(0xb5)] = this[_0x167ec8(0x9b)] - _0x4a9716;
            }, this[_0x179dd1(0xb4)] = _0x46608d => {
                const _0x54cdb9 = _0x179dd1;
                _0x46608d[_0x54cdb9(0x86)] === 0x2 && this[_0x54cdb9(0x8b)] && (this[_0x54cdb9(0x8b)] = ![], _0x495048[_0x54cdb9(0x99)][_0x54cdb9(0xb9)] = '');
            }, _0x495048['addEventListener']('mousedown', this['onMouseDown']), _0x495048[_0x179dd1(0xae)]('contextmenu', this[_0x179dd1(0xa5)]), _0x495048[_0x179dd1(0xae)]('mousemove', this['onMouseMove']), _0x495048[_0x179dd1(0xae)]('mouseup', this[_0x179dd1(0xb4)]), document[_0x179dd1(0xae)]('mouseup', this[_0x179dd1(0xb4)]), this['wrapperEl'] = _0x495048;
        }
        [_0x10dde2(0x8f)]() {
            const _0x5502d9 = _0x10dde2;
            this[_0x5502d9(0x8d)] && (this[_0x5502d9(0x8d)][_0x5502d9(0xa2)]('mousedown', this['onMouseDown']), this[_0x5502d9(0x8d)][_0x5502d9(0xa2)]('contextmenu', this[_0x5502d9(0xa5)]), this[_0x5502d9(0x8d)][_0x5502d9(0xa2)]('mousemove', this[_0x5502d9(0xb8)]), this[_0x5502d9(0x8d)]['removeEventListener']('mouseup', this['onMouseUp']), document[_0x5502d9(0xa2)]('mouseup', this['onMouseUp'])), super[_0x5502d9(0x8f)]();
        }
        [_0x10dde2(0x88)](_0x564be1) {
            const _0x4dfd52 = _0x10dde2;
            let _0xb7cd50 = this['model']['parent'](), _0xdd4572 = _0xb7cd50[_0x4dfd52(0x8a)];
            _0xdd4572 && setTimeout(async () => {
                const _0x2d2408 = _0x4dfd52;
                await Promise[_0x2d2408(0xb2)](), await waitForElement(this['el']);
                let _0x20caf8 = this['model']['get']('width'), _0x51be6f = this[_0x2d2408(0x92)][_0x2d2408(0x95)]('height'), _0x497fd6 = _0xdd4572['el'][_0x2d2408(0xa9)]();
                console[_0x2d2408(0xb0)](_0x497fd6), _0xdd4572['el']['scrollLeft'] = _0x20caf8 / 0x2, _0xdd4572['el']['scrollTop'] = _0x51be6f / 0x2;
            }, 0x0);
        }
    }
    _0x506375[_0x10dde2(0x9e)]('board', {
        'model': _0x514dbd,
        'view': _0x114c46
    });
}
function a0_0x26a2() {
    const _0x595f44 = [
        '682LOxODl',
        '2507616IgTVsV',
        '172218kDInVH',
        '626976tFEOGm',
        '348536bGUfnS',
        '7992120oAuhvd',
        '2263270hVPHVa',
        '63QKtMhp',
        '28FvteKZ',
        '601KJHmwe'
    ];
    a0_0x26a2 = function () {
        return _0x595f44;
    };
    return a0_0x26a2();
}
function a0_0x2ebf(_0x7eebdb, _0x571edd) {
    const _0x26a2c7 = a0_0x26a2();
    return a0_0x2ebf = function (_0x2ebf9d, _0x25baab) {
        _0x2ebf9d = _0x2ebf9d - 0x76;
        let _0x509fab = _0x26a2c7[_0x2ebf9d];
        return _0x509fab;
    }, a0_0x2ebf(_0x7eebdb, _0x571edd);
}
function a0_0x3c77() {
    const _0x5c3ab1 = [
        'startScrollTop',
        '3FplNDq',
        '24LZpdnV',
        'addType',
        'append',
        'init',
        '20NbBQYD',
        'removeEventListener',
        'startScrollLeft',
        'preventDefault',
        'onContextMenu',
        'add',
        'parent',
        'component',
        'getBoundingClientRect',
        'is_shallow',
        'config',
        'isComponent',
        'onMouseDown',
        'addEventListener',
        'clientX',
        'log',
        'clientY',
        'resolve',
        'listenTo',
        'onMouseUp',
        'scrollTop',
        '431948hzgfnP',
        'classList',
        'onMouseMove',
        'cursor',
        '1188718WGRrId',
        '1cHgfsy',
        '1039682pBAajn',
        'button',
        '1593243GGgIYU',
        'onRender',
        'contains',
        'view',
        'isPanning',
        '373472rqzKKS',
        'wrapperEl',
        '5365778FUBpZi',
        'removed',
        'setupPanEvents',
        'dragMode',
        'model',
        'defaults',
        'set',
        'get',
        'startY',
        'startX',
        'addStyle',
        'style',
        '1794485DxZSnF'
    ];
    return a0_0x3c77 = function () {
        return _0x5c3ab1;
    }, a0_0x3c77();
}
BlockRegistry[a0_0x4ebb0f(0xa6)]('board', builder);