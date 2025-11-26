(function (_0x4c8936, _0xe662a3) {
    const _0x3bad4d = a0_0x4202, _0x34c819 = _0x4c8936();
    while (!![]) {
        try {
            const _0x32ef04 = parseInt(_0x3bad4d(0x16b)) / 0x1 + -parseInt(_0x3bad4d(0x167)) / 0x2 + parseInt(_0x3bad4d(0x16a)) / 0x3 + -parseInt(_0x3bad4d(0x166)) / 0x4 + -parseInt(_0x3bad4d(0x16e)) / 0x5 + parseInt(_0x3bad4d(0x168)) / 0x6 * (parseInt(_0x3bad4d(0x16c)) / 0x7) + -parseInt(_0x3bad4d(0x169)) / 0x8 * (parseInt(_0x3bad4d(0x16d)) / 0x9);
            if (_0x32ef04 === _0xe662a3)
                break;
            else
                _0x34c819['push'](_0x34c819['shift']());
        } catch (_0x4ffecf) {
            _0x34c819['push'](_0x34c819['shift']());
        }
    }
}(a0_0x2ce5, 0x88c35));
function a0_0x3447(_0x36cc2d, _0x1e998f) {
    const _0x5e0d0f = a0_0x3513();
    return a0_0x3447 = function (_0x29e530, _0x25e4b1) {
        _0x29e530 = _0x29e530 - 0x198;
        let _0x399e79 = _0x5e0d0f[_0x29e530];
        return _0x399e79;
    }, a0_0x3447(_0x36cc2d, _0x1e998f);
}
const a0_0x34d9ec = a0_0x3447;
(function (_0x5b70db, _0x565523) {
    const _0x12f0ea = a0_0x3447, _0x6afd4 = _0x5b70db();
    while (!![]) {
        try {
            const _0xa66463 = parseInt(_0x12f0ea(0x1c3)) / 0x1 * (parseInt(_0x12f0ea(0x1ac)) / 0x2) + -parseInt(_0x12f0ea(0x1ab)) / 0x3 * (-parseInt(_0x12f0ea(0x198)) / 0x4) + parseInt(_0x12f0ea(0x1b9)) / 0x5 + -parseInt(_0x12f0ea(0x1a1)) / 0x6 + parseInt(_0x12f0ea(0x1c8)) / 0x7 + parseInt(_0x12f0ea(0x19c)) / 0x8 + -parseInt(_0x12f0ea(0x1a8)) / 0x9;
            if (_0xa66463 === _0x565523)
                break;
            else
                _0x6afd4['push'](_0x6afd4['shift']());
        } catch (_0x43fe03) {
            _0x6afd4['push'](_0x6afd4['shift']());
        }
    }
}(a0_0x3513, 0x7da32));
import { BlockRegistry } from '@ylhc_dashboard_base/ylhc_block_registry';
function a0_0x4202(_0x104c1a, _0x1ce765) {
    const _0x2ce588 = a0_0x2ce5();
    return a0_0x4202 = function (_0x420255, _0xf3528f) {
        _0x420255 = _0x420255 - 0x166;
        let _0x5e3e1f = _0x2ce588[_0x420255];
        return _0x5e3e1f;
    }, a0_0x4202(_0x104c1a, _0x1ce765);
}
import { QWebBlock } from '@ylhc_dashboard_base/qweb_block/ylhc_qweb_block';
function a0_0x2ce5() {
    const _0x4037b3 = [
        '989550rCTrWs',
        '939840xjcocE',
        '31536sBQqLV',
        '3037602yGgoKZ',
        '784533wpQFEa',
        '28HhmrYQ',
        '2421UzXCGj',
        '990100LBgdjp',
        '441012YsdjHq'
    ];
    a0_0x2ce5 = function () {
        return _0x4037b3;
    };
    return a0_0x2ce5();
}
import { _t } from '@web/core/l10n/translation';
const QWebBlockModel = QWebBlock['QWebBlockModel'], QWebBlockView = QWebBlock['QWebBlockView'], timestamp = new Date()[a0_0x34d9ec(0x1ba)]();
export function builder(_0x1a375c, _0x336dde) {
    const _0x1d3ac4 = a0_0x34d9ec, _0x55c0fa = _0x1a375c[_0x1d3ac4(0x19f)];
    let _0x2554f5 = _0x1d3ac4(0x199);
    _0x1a375c[_0x1d3ac4(0x1b4)][_0x1d3ac4(0x1ae)]('svg_border', {
        'label': _t('Card'),
        'category': _t('Basic'),
        'select': !![],
        'render': () => {
            const _0x254342 = _0x1d3ac4;
            return _0x254342(0x1a2) + _0x2554f5 + _0x254342(0x1be) + _t('Svg Border') + '</div>\n                </div>\n            ';
        },
        'content': {
            'type': 'svg_border',
            'style': {
                'background-image': _0x1d3ac4(0x1a0),
                'background-size': 'contain',
                'background-position': 'center',
                'background-repeat': 'no-repeat'
            },
            'classes': [
                'm-1',
                'svg_border'
            ]
        }
    });
    class _0x3bc346 extends QWebBlockModel {
        constructor() {
            super(...arguments), this['listenTo'](this, 'change:form_trait', this['on_form_trait_change']);
        }
        ['init']() {
            const _0x950558 = _0x1d3ac4;
            super['init'](...arguments);
            let _0x2557e2 = this['em'][_0x950558(0x1b3)];
            if (!_0x2557e2)
                return;
            const _0x535bbd = _0x2557e2['config'];
            _0x2557e2['on']('canvas:drop', (_0x25ac2d, _0x237370) => {
                const _0x147aa8 = _0x950558;
                if (_0x237370 != this)
                    return;
                _0x535bbd['dragMode'] ? _0x237370[_0x147aa8(0x1c7)]({
                    'width': '400px',
                    'height': '300px'
                }) : _0x237370[_0x147aa8(0x1c7)]({
                    'min-height': '10px',
                    'min-width': '10px'
                });
            });
        }
        get [_0x1d3ac4(0x1c6)]() {
            const _0x5439b8 = _0x1d3ac4;
            return {
                ...super[_0x5439b8(0x1c6)],
                'name': _t('SVG Border'),
                'classes': ['svg_border'],
                'attributes': {},
                'template_category': 'Basic',
                'block_category': 'Basic',
                'search_sensitive': ![],
                'load_config_async': ![],
                'dynamic_default_template': !![],
                'fetch_data': ![],
                'has_script': ![],
                'toolbar_config': { 'edit_config': ![] },
                'resizable': !![],
                'initStyle': {
                    'normal': {
                        'min_width': '10px',
                        'min_height': '10px'
                    },
                    'dragMode': {
                        'width': '400px',
                        'height': '300px'
                    }
                },
                'traits': [
                    'id',
                    {
                        'type': 'form_trait',
                        'name': 'form_trait',
                        'label': _t('Form'),
                        'model': 'ylhc_dashboard.card_config',
                        'res_model': 'ylhc_dashboard.card_config',
                        'res_id': 0x0,
                        'form_view_ref': 'ylhc_dashboard.ylhc_card_config_form',
                        'auto_create': !![],
                        'changeProp': 0x1
                    }
                ],
                'js_libs': ['/ylhc_dashboard/static/src/svg_border/dynamic_svg.js?v=' + timestamp]
            };
        }
        [_0x1d3ac4(0x1bf)]() {
            const _0x2272d4 = _0x1d3ac4;
            return [{
                    'name': 'form_trait',
                    'key': 'form_trait_id',
                    'res_model': 'ylhc_dashboard.card_config',
                    'res_id': this[_0x2272d4(0x1a5)]('attributes')['form_trait_id']
                }];
        }
        ['get_custom_props']() {
            return this['get']('form_trait') || {};
        }
        [_0x1d3ac4(0x1bb)]() {
            const _0xfd846a = _0x1d3ac4;
            if (this[_0xfd846a(0x1b6)]())
                return;
            let _0x238ce7 = this[_0xfd846a(0x1a5)]('form_trait');
            _0x238ce7 && this['set']('svg_background', _0x238ce7), this[_0xfd846a(0x1bd)]();
        }
        static ['isComponent'](_0x58475f) {
            const _0x1abdab = _0x1d3ac4;
            if (_0x58475f && _0x58475f[_0x1abdab(0x1c1)] && _0x58475f['classList']['contains']('svg_border'))
                return { 'type': 'svg_border' };
        }
    }
    class _0xf611ed extends QWebBlockView {
        constructor() {
            const _0x5d07c9 = _0x1d3ac4;
            super(...arguments), this[_0x5d07c9(0x1a4)]['on']('change:svg_background', this[_0x5d07c9(0x1c5)], this);
        }
        [_0x1d3ac4(0x1af)]() {
            return { 'dynamicsvg:update': 'on_svg_background_update' };
        }
        [_0x1d3ac4(0x1b0)](_0x3d1ab5) {
            const _0x113915 = _0x1d3ac4;
            let _0x42395e = _0x3d1ab5[_0x113915(0x1aa)][_0x113915(0x19e)];
            this['model']['addStyle'](_0x42395e);
        }
        [_0x1d3ac4(0x1c5)]() {
            const _0x1be215 = _0x1d3ac4;
            if (this[_0x1be215(0x1a4)][_0x1be215(0x1b6)]())
                return;
            let _0x171574 = this['model']['get']('svg_background');
            if (!_0x171574) {
                let _0x178b48 = this[_0x1be215(0x1a4)][_0x1be215(0x1a5)]('attributes')[_0x1be215(0x1c2)];
                _0x171574 = this[_0x1be215(0x19d)][_0x1be215(0x1b7)](parseInt(_0x178b48));
            }
            if (_0x171574) {
                let _0x5f0af4 = _0x171574[_0x1be215(0x19b)], _0x1810a5 = JSON['parse'](_0x171574[_0x1be215(0x1b2)] || '{}'), _0x146d8a = {
                        'svgTemplate': _0x5f0af4,
                        'svgConfig': _0x1810a5
                    }, _0x25d33a = _0x1be215(0x1a3) + JSON[_0x1be215(0x1a7)](_0x146d8a) + ');\n                    svg.start();';
                this[_0x1be215(0x1a4)][_0x1be215(0x19a)]('script', _0x25d33a);
            }
        }
        [_0x1d3ac4(0x1ad)]() {
            const _0x50dd98 = _0x1d3ac4;
            let _0x49ba75 = this['model']['get']('is_dragging');
            if (_0x49ba75)
                return;
            try {
                this[_0x50dd98(0x1c0)] && (this[_0x50dd98(0x1c0)][_0x50dd98(0x1a9)](), this[_0x50dd98(0x1c0)] = null), typeof ResizeObserver !== 'undefined' && (this['_resizeObserver'] = new ResizeObserver(_0x30938d => {
                    const _0x423be7 = _0x50dd98;
                    try {
                        for (let _0xd1c060 of _0x30938d) {
                            this['_onResize'](_0xd1c060);
                        }
                    } catch (_0x233898) {
                        console[_0x423be7(0x1c4)]('Error in ResizeObserver callback:', _0x233898);
                    }
                }), this[_0x50dd98(0x1c0)][_0x50dd98(0x1a6)](this['el']));
            } catch (_0x679e45) {
                console['error']('Error initializing ResizeObserver:', _0x679e45);
            }
        }
        [_0x1d3ac4(0x1b8)](_0xec438c) {
            const _0x2b8dfd = _0x1d3ac4;
            let _0x3ff884 = this[_0x2b8dfd(0x1a4)][_0x2b8dfd(0x1a5)]('attributes')[_0x2b8dfd(0x1c2)];
            if (!_0x3ff884)
                return;
            this[_0x2b8dfd(0x1c5)]();
        }
        [_0x1d3ac4(0x1bc)]() {
            const _0x4ea066 = _0x1d3ac4;
            super['render']();
            if (this[_0x4ea066(0x1b6)]())
                return this;
            return this[_0x4ea066(0x1ad)](), this;
        }
    }
    _0x55c0fa[_0x1d3ac4(0x1b5)][_0x1d3ac4(0x1b1)]({
        'id': 'svg_border',
        'model': _0x3bc346,
        'view': _0xf611ed
    });
}
function a0_0x3513() {
    const _0x168443 = [
        '1514720EzSjBT',
        'getTime',
        'on_form_trait_change',
        'render',
        'save_custom_props',
        '\n                    </div>\n                    <div class=\'ylhc-block-label\'>',
        'get_custom_config_infos',
        '_resizeObserver',
        'classList',
        'config_id',
        '7TZcKDz',
        'error',
        'on_svg_background_change',
        'defaults',
        'addStyle',
        '6015667zfblqx',
        '2103956AgyMWM',
        '\n        <svg class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg"><path d="M984 684c22.092 0 40-17.908 40-40V160c0-88.224-71.776-160-160-160H160C71.776 0 0 71.776 0 160v704c0 88.224 71.776 160 160 160h704c88.224 0 160-71.776 160-160 0-22.092-17.908-40-40-40s-40 17.908-40 40c0 44.112-35.888 80-80 80H552V552h392v92c0 22.092 17.908 40 40 40zM472 944H160c-44.112 0-80-35.888-80-80V552h392v392z m0-472H80V160c0-44.112 35.888-80 80-80h312v392z m80 0V80h312c44.112 0 80 35.888 80 80v312H552z" p-id="5874" fill="#ffffff"></path></svg>\n    ',
        'set',
        'svg_template',
        '5878896oqiwGJ',
        'dashboard',
        'style',
        'DomComponents',
        'url(data:image/svg+xml;charset=utf-8,%3Csvg%20width%3D%22522%22%20height%3D%22418%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%20%3C!--%20%E4%B8%BB%E8%BE%B9%E6%A1%86%E5%A1%AB%E5%85%85%20--%3E%20%3Cpath%20fill%3D%22%23FFFFFF%22%20stroke%3D%22%236586ec%22%20d%3D%22M%205%2020%20L%205%2010%20L%2012%203%20L%2060%203%20L%2068%2010%20L%20502%2010%20L%20517%2025%20L%20517%20413%20L%2020%20413%20L%205%20398%20L%205%2020%22%20%2F%3E%20%3C!--%20%E8%99%9A%E7%BA%BF%E8%A3%85%E9%A5%B0%20--%3E%20%3Cpath%20fill%3D%22transparent%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20stroke-dasharray%3D%2210%2C%205%22%20stroke%3D%22%236586ec%22%20d%3D%22M%2016%209%20L%2061%209%22%20%2F%3E%20%3C!--%20%E5%B7%A6%E4%B8%8A%E8%A7%92%E9%AB%98%E4%BA%AE%20--%3E%20%3Cpath%20fill%3D%22transparent%22%20stroke%3D%22%232cf7fe%22%20d%3D%22M%205%2020%20L%205%2010%20L%2012%203%20L%2060%203%20L%2068%2010%22%20%2F%3E%20%3C!--%20%E5%8F%B3%E4%B8%8B%E8%A7%92%E9%AB%98%E4%BA%AE%20--%3E%20%3Cpath%20fill%3D%22transparent%22%20stroke%3D%22%232cf7fe%22%20d%3D%22M%20517%20388%20L%20517%20413%20L%20492%20413%22%20%2F%3E%20%3C%2Fsvg%3E)',
        '1556910ITdPZq',
        '\n                <div class="d-flex flex-column align-items-center justify-content-center">\n                    <div class="chart-icon">\n                        ',
        'const svg = new DynamicSVG(this, ',
        'model',
        'get',
        'observe',
        'stringify',
        '20806506IZtqxq',
        'disconnect',
        'detail',
        '3BMiRYq',
        '189358RxCHQY',
        'initResizeListener',
        'add',
        'events',
        'on_svg_background_update',
        'unshift',
        'json_config',
        'Editor',
        'BlockManager',
        'componentTypes',
        'is_shallow',
        'get_custom_props',
        '_onResize'
    ];
    return a0_0x3513 = function () {
        return _0x168443;
    }, a0_0x3513();
}
BlockRegistry[a0_0x34d9ec(0x1ae)]('svg_border', builder);