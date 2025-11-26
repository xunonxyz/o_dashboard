const a0_0x839180 = a0_0x1413;
(function (_0x3e362f, _0x280e7e) {
    const _0x2457d2 = a0_0x1413, _0x59feee = _0x3e362f();
    while (!![]) {
        try {
            const _0x12b0c2 = parseInt(_0x2457d2(0x195)) / 0x1 * (parseInt(_0x2457d2(0x17a)) / 0x2) + parseInt(_0x2457d2(0x1db)) / 0x3 * (-parseInt(_0x2457d2(0x1da)) / 0x4) + parseInt(_0x2457d2(0x1a1)) / 0x5 + parseInt(_0x2457d2(0x1ab)) / 0x6 + parseInt(_0x2457d2(0x1a4)) / 0x7 * (parseInt(_0x2457d2(0x184)) / 0x8) + parseInt(_0x2457d2(0x1ce)) / 0x9 * (parseInt(_0x2457d2(0x19c)) / 0xa) + parseInt(_0x2457d2(0x1d2)) / 0xb * (-parseInt(_0x2457d2(0x1a6)) / 0xc);
            if (_0x12b0c2 === _0x280e7e)
                break;
            else
                _0x59feee['push'](_0x59feee['shift']());
        } catch (_0x3d3329) {
            _0x59feee['push'](_0x59feee['shift']());
        }
    }
}(a0_0x4081, 0x6c2fc));
import { BlockBase } from '@ylhc_dashboard_base/ylhc_block_base';
function a0_0x1413(_0x214049, _0x3bf4d4) {
    const _0x408183 = a0_0x4081();
    return a0_0x1413 = function (_0x141302, _0x57fcf0) {
        _0x141302 = _0x141302 - 0x177;
        let _0x3cb93f = _0x408183[_0x141302];
        return _0x3cb93f;
    }, a0_0x1413(_0x214049, _0x3bf4d4);
}
const BaseModel = BlockBase[a0_0x839180(0x179)], BaseView = BlockBase[a0_0x839180(0x180)];
import { evaluateExpr } from '@web/core/py_js/py';
import { _t } from '@web/core/l10n/translation';
function a0_0x4081() {
    const _0x5583d9 = [
        'support_options',
        'preventDefault',
        '727644ooAPVa',
        'get_category_by_index',
        'afterUpdateScript',
        'onResize',
        'get',
        'resize',
        'warn',
        'renderChart',
        'drill_down_config',
        'set_chart_option',
        'get_default_props',
        'has',
        'get_theme_name',
        'trigger_up',
        'resizeChart',
        'listenTo',
        'origin_value',
        'onDashboardThemeChanged',
        '_resizeObserver',
        'merge',
        'observe',
        'match',
        'chart',
        'initialize',
        '_onResize',
        'keys',
        'initResizeListener',
        'on_block_settings_change',
        '_onOptionChanged',
        'beforeUpdateScript',
        'isResizing',
        '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20let\x20el\x20=\x20this;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20class\x20CustomEcharts\x20extends\x20YlhcEcharts\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20render()\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20try\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20this.chart\x20=\x20echarts.init(this.el);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20',
        '_lastResizeTime',
        'some',
        'content',
        '18sYJgkt',
        'set_custom_props',
        'getScriptString',
        'setChartOption',
        '474914AoPsBZ',
        'get_chart_option',
        'floor',
        'view',
        'height',
        'onSeriesClick',
        'getExtraOption',
        'abs',
        '24100dTaRhr',
        '63iJYtBd',
        'disconnect',
        'removeEventListener',
        'hasOwnProperty',
        'bus',
        'set_option',
        'old_width',
        'old_height',
        'defaults',
        'BaseModel',
        '2378jkjnTD',
        'config_id',
        'updateScript',
        'getDataSource',
        'init',
        '_minResizeInterval',
        'BaseView',
        'get_env',
        'now',
        'data',
        '1616uoLzgd',
        'getOption',
        'is_function',
        '_resizeThreshold',
        'set',
        'render',
        'timestamp',
        'model',
        '_on_change_config_id',
        'getBoundingClientRect',
        'removed',
        'trim',
        '_onchange_theme',
        'linked_config_ids',
        'execute_default_script',
        'addEventListener',
        'save_custom_props',
        '347uDFLZb',
        'isArray',
        'get_dashboard',
        '_clone',
        'setOption',
        'width',
        'dispose',
        '447280BFPJBH',
        'dataIndex',
        'bind',
        'error',
        'replace',
        '4088980GMiqXg',
        'get_custom_props',
        '_onDashboardThemeChanged',
        '2716BGsIhy',
        '_render',
        '264TTVFBu',
        'disable',
        'length'
    ];
    a0_0x4081 = function () {
        return _0x5583d9;
    };
    return a0_0x4081();
}
import {
    normalize_script,
    batched
} from '@ylhc_dashboard_base/utils/ylhc_util';
export class ChartModel extends BaseModel {
    constructor() {
        const _0x3f350f = a0_0x839180;
        super(...arguments), this[_0x3f350f(0x1ba)](this, 'change:attributes:config_id', this[_0x3f350f(0x18c)]), this['listenTo'](this, 'change:option_trait', this['on_option_trait_change']), this['listenTo'](this, 'change:block_settings', this[_0x3f350f(0x1c6)]);
    }
    get [a0_0x839180(0x178)]() {
        const _0x9a69bc = a0_0x839180;
        return {
            ...super[_0x9a69bc(0x178)],
            'auto_load_config': !![],
            'initStyle': {
                'normal': {},
                'dragMode': {
                    'width': '500px',
                    'height': '300px'
                }
            },
            'traits': [...super[_0x9a69bc(0x178)]['traits']]
        };
    }
    ['on_load_config_async_change']() {
    }
    [a0_0x839180(0x1b5)]() {
        const _0x4a76c9 = a0_0x839180;
        return { 'default_content': this[_0x4a76c9(0x1af)]('block_settings') || '{}' };
    }
    [a0_0x839180(0x1c6)]() {
        const _0xc9fb5b = a0_0x839180;
        this[_0xc9fb5b(0x1d5)] && this[_0xc9fb5b(0x1d5)][_0xc9fb5b(0x1c7)]();
    }
    [a0_0x839180(0x18c)]() {
        const _0xacaea0 = a0_0x839180;
        this['set']('chart_option', this[_0xacaea0(0x1af)]('default_option'));
    }
    ['on_option_trait_change']() {
        const _0xc16d0c = a0_0x839180;
        let _0x27df54 = this[_0xc16d0c(0x1af)]('option_trait'), _0x1c4a03 = _0x27df54[_0xc16d0c(0x1a7)], _0x17866f = _0x27df54[_0xc16d0c(0x1cd)] || '{}';
        _0x1c4a03 && (_0x17866f = '{}');
        _0x17866f = _0x17866f[_0xc16d0c(0x1a0)](/null/g, 'false');
        let _0x5ec969 = evaluateExpr(_0x17866f || '{}');
        this[_0xc16d0c(0x188)]('block_settings', _0x5ec969), this[_0xc16d0c(0x194)]();
    }
    [a0_0x839180(0x1cf)](_0x2fae8a) {
        this['set']('block_settings', _0x2fae8a || {}, { 'silent': !![] });
    }
    [a0_0x839180(0x186)](_0x38b0ff) {
        const _0x14a225 = a0_0x839180;
        if (!_0x38b0ff || typeof _0x38b0ff != 'string')
            return ![];
        _0x38b0ff = _0x38b0ff[_0x14a225(0x18f)]();
        const _0x2c8f2e = [
            /^\s*(?:async\s+)?function\b/,
            /^\s*(?:async\s+)?function\s*\*/,
            /^\s*(?:async\s+)?\([^)]*\)\s*=>/,
            /^\s*(?:async\s+)?[A-Za-z_$][\w$]*\s*=>/
        ];
        if (_0x2c8f2e[_0x14a225(0x1cc)](_0x2118a0 => _0x2118a0['test'](_0x38b0ff)))
            return !![];
        return ![];
    }
    ['merge']() {
        const _0x33ac4a = a0_0x839180;
        let _0x201f6d = {}, _0x5b677b = new WeakSet(), _0xe1aa12 = 0x64, _0xbe092a = 0x0, _0x2d6c7c = _0x1f71cd => {
                const _0x54a2bc = a0_0x1413;
                if (_0xbe092a > _0xe1aa12)
                    return console[_0x54a2bc(0x1b1)]('Maximum merge depth exceeded'), _0x1f71cd;
                _0xbe092a++;
                if (!_0x1f71cd || typeof _0x1f71cd !== 'object')
                    return _0xbe092a--, _0x1f71cd;
                if (_0x5b677b[_0x54a2bc(0x1b6)](_0x1f71cd))
                    return _0xbe092a--, _0x1f71cd;
                _0x5b677b['add'](_0x1f71cd);
                for (let _0x147e95 in _0x1f71cd) {
                    if (Object['prototype'][_0x54a2bc(0x1de)]['call'](_0x1f71cd, _0x147e95)) {
                        let _0x2dded5 = _0x1f71cd[_0x147e95], _0xedb05b = _0x201f6d[_0x147e95];
                        if (_0x2dded5 == null) {
                            _0x201f6d[_0x147e95] = _0x2dded5;
                            continue;
                        }
                        if (Array[_0x54a2bc(0x196)](_0x2dded5))
                            _0x201f6d[_0x147e95] = _0x2dded5['map']((_0x443db3, _0x2992f2) => {
                                const _0x5a5d9e = _0x54a2bc;
                                if (typeof _0x443db3 === 'object' && _0x443db3 !== null)
                                    return this[_0x5a5d9e(0x1be)](_0xedb05b?.[_0x2992f2] || {}, _0x443db3);
                                return _0x443db3;
                            });
                        else
                            typeof _0x2dded5 === 'object' ? _0x201f6d[_0x147e95] = this[_0x54a2bc(0x1be)](_0xedb05b || {}, _0x2dded5) : _0x201f6d[_0x147e95] = _0x2dded5;
                    }
                }
                return _0xbe092a--, _0x201f6d;
            };
        for (let _0x43b382 = 0x0; _0x43b382 < arguments[_0x33ac4a(0x1a8)]; _0x43b382++) {
            let _0x262f72 = arguments[_0x43b382];
            _0x262f72 != null && typeof _0x262f72 === 'object' && _0x2d6c7c(_0x262f72);
        }
        return _0x201f6d;
    }
    [a0_0x839180(0x198)](_0x22a5b7) {
        const _0x4557ba = a0_0x839180;
        if (Array['isArray'](_0x22a5b7)) {
            let _0x3764f5 = [];
            for (let _0x55b39e = 0x0; _0x55b39e < _0x22a5b7[_0x4557ba(0x1a8)]; _0x55b39e++) {
                let _0x17233d = _0x22a5b7[_0x55b39e];
                _0x3764f5['push'](this[_0x4557ba(0x198)](_0x17233d));
            }
            return _0x3764f5;
        } else {
            if (typeof _0x22a5b7 === 'object') {
                let _0x5b104f = {};
                for (let _0x486aef in _0x22a5b7) {
                    let _0x1c3743 = _0x22a5b7[_0x486aef];
                    typeof _0x1c3743 == 'object' || Array[_0x4557ba(0x196)](_0x1c3743) ? _0x5b104f[_0x486aef] = this[_0x4557ba(0x198)](_0x1c3743) : typeof _0x1c3743 === 'function' ? _0x5b104f[_0x486aef] = '' : _0x5b104f[_0x486aef] = _0x1c3743;
                }
                return _0x5b104f;
            } else
                return _0x22a5b7;
        }
    }
    [a0_0x839180(0x1d3)]() {
        const _0x14db05 = a0_0x839180;
        let _0xc378c8 = [], _0x1663e0 = {};
        this[_0x14db05(0x1d5)] && this[_0x14db05(0x1d5)][_0x14db05(0x1c1)] && (_0x1663e0 = this[_0x14db05(0x1d5)][_0x14db05(0x1c1)][_0x14db05(0x185)](), _0x1663e0 && (_0xc378c8 = Object[_0x14db05(0x1c4)](_0x1663e0)));
        let _0x1ee2d7 = this['_clone'](_0x1663e0, !![]);
        return _0x1ee2d7[_0x14db05(0x1a9)] = _0xc378c8, _0x1ee2d7;
    }
    [a0_0x839180(0x1a2)]() {
        const _0x5a8b60 = a0_0x839180;
        let _0x4c4792 = this[_0x5a8b60(0x1af)]('block_settings') || {};
        return _0x4c4792;
    }
    ['get_custom_config_infos']() {
        const _0x243974 = a0_0x839180;
        return [{
                'name': 'option_trait',
                'key': 'form_trait_id',
                'res_model': 'ylhc_dashboard.chart_config',
                'res_id': this[_0x243974(0x1af)]('attributes')['form_trait_id']
            }];
    }
    ['getScriptString'](_0xbb0c07, _0x3835d1 = ![]) {
        const _0x2d8660 = a0_0x839180;
        if (!_0x3835d1)
            return super[_0x2d8660(0x1d0)](_0xbb0c07);
        let _0x16e2b3 = _0xbb0c07 || this[_0x2d8660(0x1af)]('script') || '';
        _0x16e2b3 = normalize_script(_0x16e2b3);
        let _0x2268ae = _0x2d8660(0x1ca) + _0x16e2b3 + ';\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x20catch\x20(error)\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20console.error(\x27Error\x20when\x20execute\x20script:\x20${error}\x27);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20get_config()\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20return\x20window.configs.get_config(this.config_id);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20return\x20new\x20CustomEcharts(el,\x20{}).render();\x0a\x20\x20\x20\x20\x20\x20\x20\x20';
        return _0x2268ae;
    }
}
export class ChartView extends BaseView {
    [a0_0x839180(0x1c2)](_0x1aac4b) {
        const _0x1ce0a7 = a0_0x839180;
        super[_0x1ce0a7(0x1c2)](_0x1aac4b), this[_0x1ce0a7(0x1c1)] = null, this[_0x1ce0a7(0x1c3)] = batched(this[_0x1ce0a7(0x1ae)][_0x1ce0a7(0x19e)](this)), this[_0x1ce0a7(0x1a5)] = batched(this[_0x1ce0a7(0x189)]['bind'](this)), this[_0x1ce0a7(0x1e1)] = 0x0, this[_0x1ce0a7(0x177)] = 0x0, this['isResizing'] = ![], this[_0x1ce0a7(0x187)] = 0x5, this[_0x1ce0a7(0x1cb)] = 0x0, this['_minResizeInterval'] = 0x64, this[_0x1ce0a7(0x1ba)](this[_0x1ce0a7(0x18b)], 'change:chart_option', this['_onOptionChanged']);
        let _0x48ceb2 = this[_0x1ce0a7(0x181)]();
        this[_0x1ce0a7(0x1bc)] = this[_0x1ce0a7(0x1a3)][_0x1ce0a7(0x19e)](this), _0x48ceb2[_0x1ce0a7(0x1df)][_0x1ce0a7(0x193)]('ylhc_dashboard.dashboard_theme_changed', this[_0x1ce0a7(0x1bc)]);
    }
    [a0_0x839180(0x1c5)]() {
        const _0x45f4b9 = a0_0x839180;
        let _0x1050b5 = this[_0x45f4b9(0x18b)]['get']('is_dragging');
        if (_0x1050b5)
            return;
        let _0x529ad6 = this[_0x45f4b9(0x18b)][_0x45f4b9(0x1af)]('attributes')[_0x45f4b9(0x17b)];
        if (!_0x529ad6)
            return;
        try {
            this['_resizeObserver'] && (this[_0x45f4b9(0x1bd)][_0x45f4b9(0x1dc)](), this[_0x45f4b9(0x1bd)] = null), typeof ResizeObserver !== 'undefined' && (this[_0x45f4b9(0x1bd)] = new ResizeObserver(_0x2c93d8 => {
                const _0x2dd621 = _0x45f4b9;
                try {
                    for (let _0x2c55f2 of _0x2c93d8) {
                        this[_0x2dd621(0x1c3)](_0x2c55f2);
                    }
                } catch (_0x4116ee) {
                    console[_0x2dd621(0x19f)]('Error in ResizeObserver callback:', _0x4116ee);
                }
            }), this[_0x45f4b9(0x1bd)][_0x45f4b9(0x1bf)](this['el']));
        } catch (_0x21a53b) {
            console[_0x45f4b9(0x19f)]('Error initializing ResizeObserver:', _0x21a53b);
        }
    }
    ['_onDashboardThemeChanged']() {
        const _0x38dcbf = a0_0x839180;
        this[_0x38dcbf(0x1c1)] && (this['chart'][_0x38dcbf(0x19b)](), this['chart'] = null), setTimeout(() => {
            const _0x36e476 = _0x38dcbf;
            this[_0x36e476(0x1a5)]();
        }, 0x0);
    }
    [a0_0x839180(0x190)]() {
        const _0x4508b1 = a0_0x839180;
        this[_0x4508b1(0x1a3)]();
    }
    ['updateScript']() {
        const _0x5a6d73 = a0_0x839180;
        let _0x4459b5 = this[_0x5a6d73(0x18b)][_0x5a6d73(0x1af)]('script');
        if (!_0x4459b5)
            return super[_0x5a6d73(0x17c)](_0x4459b5);
        let _0x58f448 = _0x4459b5[_0x5a6d73(0x1c0)](/\s*var\s+option\s*=\s*/), _0x5ca1f7 = _0x4459b5[_0x5a6d73(0x1c0)](/\s*let\s+option\s*=\s*/);
        !_0x58f448 && !_0x5ca1f7 && (_0x4459b5 = 'let option = {};\n' + _0x4459b5);
        let _0x1dcf34 = _0x4459b5[_0x5a6d73(0x1c0)](/\s*this.set_option\s*\(/), _0x1fcaf0 = _0x4459b5[_0x5a6d73(0x1c0)](/\s*this.setOption\s*\(/);
        !_0x1dcf34 && !_0x1fcaf0 && (_0x4459b5 = _0x4459b5 + '\n this.set_option(option);'), this['model'][_0x5a6d73(0x188)]('script', _0x4459b5, { 'silent': !![] }), super['updateScript']();
    }
    [a0_0x839180(0x1c8)]() {
        const _0x4fb477 = a0_0x839180;
        this[_0x4fb477(0x18b)][_0x4fb477(0x188)]('chart_option', null, { 'silent': !![] });
    }
    [a0_0x839180(0x1ad)]() {
        const _0x1b4bcb = a0_0x839180;
        this[_0x1b4bcb(0x1c1)] && this[_0x1b4bcb(0x1c1)][_0x1b4bcb(0x1b0)]();
        let _0x1a9e06 = this[_0x1b4bcb(0x18b)]['get']('attributes')[_0x1b4bcb(0x17b)];
        if (!_0x1a9e06)
            return;
        let _0x37e0e8 = this[_0x1b4bcb(0x18b)][_0x1b4bcb(0x1af)]('editor_ready');
        if (!_0x37e0e8)
            return;
        let _0x5a72b8 = this[_0x1b4bcb(0x18b)][_0x1b4bcb(0x1af)]('loading_config');
        if (_0x5a72b8)
            return;
        if (this['model']['get']('has_script') && this[_0x1b4bcb(0x18b)][_0x1b4bcb(0x1af)]('script')) {
            let _0x16e63c = this['model']['get']('chart_option');
            _0x16e63c && (delete _0x16e63c[_0x1b4bcb(0x18a)], Object[_0x1b4bcb(0x1c4)](_0x16e63c)['length'] === 0x0 && (_0x16e63c = null));
            if (!_0x16e63c) {
                let _0x23f744 = this[_0x1b4bcb(0x18b)][_0x1b4bcb(0x1af)]('default_option');
                _0x23f744 ? this[_0x1b4bcb(0x18b)][_0x1b4bcb(0x188)]('chart_option', this[_0x1b4bcb(0x18b)]['get']('default_option')) : this[_0x1b4bcb(0x18b)][_0x1b4bcb(0x192)]();
            }
        }
        this[_0x1b4bcb(0x1c5)]();
    }
    [a0_0x839180(0x1c7)]() {
        const _0x501db5 = a0_0x839180;
        try {
            let _0x5a4612 = this['model'][_0x501db5(0x1af)]('chart_option');
            this['chart'] && _0x5a4612 ? (this[_0x501db5(0x1c1)]['setOption'](_0x5a4612), this[_0x501db5(0x1c1)][_0x501db5(0x1b0)]()) : this[_0x501db5(0x1b2)](_0x5a4612);
            let _0x2ced2c = this[_0x501db5(0x1d8)]() || {};
            this[_0x501db5(0x1c1)] && Object[_0x501db5(0x1c4)](_0x2ced2c)['length'] > 0x0 && this[_0x501db5(0x1c1)][_0x501db5(0x199)](_0x2ced2c);
        } catch (_0x116b0) {
            console['error']('Error updating chart option:', _0x116b0);
        }
    }
    [a0_0x839180(0x1ae)](_0x4a1371) {
        const _0x17b520 = a0_0x839180;
        if (!this[_0x17b520(0x1c1)])
            return;
        let _0x1df89e = this[_0x17b520(0x18b)][_0x17b520(0x1af)]('is_dragging');
        if (_0x1df89e)
            return;
        if (this[_0x17b520(0x1c9)])
            return;
        const _0x51fd2b = Date[_0x17b520(0x182)]();
        if (_0x51fd2b - this['_lastResizeTime'] < this[_0x17b520(0x17f)])
            return;
        const _0x2850e5 = this['el'][_0x17b520(0x18d)](), _0x1cb551 = Math['floor'](_0x2850e5[_0x17b520(0x19a)]), _0x83803f = Math[_0x17b520(0x1d4)](_0x2850e5[_0x17b520(0x1d6)]), _0x568063 = Math[_0x17b520(0x1d9)](_0x1cb551 - this['old_width']), _0x48cf3b = Math[_0x17b520(0x1d9)](_0x83803f - this[_0x17b520(0x177)]);
        if (_0x568063 < this['_resizeThreshold'] && _0x48cf3b < this[_0x17b520(0x187)])
            return;
        this[_0x17b520(0x1e1)] = _0x1cb551, this[_0x17b520(0x177)] = _0x83803f, this['_lastResizeTime'] = _0x51fd2b, this[_0x17b520(0x1c9)] = !![];
        const _0x50f9f4 = this[_0x17b520(0x1bd)];
        _0x50f9f4 && _0x50f9f4[_0x17b520(0x1dc)](), this['resizeChart'](_0x4a1371), this[_0x17b520(0x1c9)] = ![], _0x50f9f4 && this['el'] && _0x50f9f4[_0x17b520(0x1bf)](this['el']);
    }
    [a0_0x839180(0x1b9)]() {
        const _0x4ed149 = a0_0x839180;
        try {
            if (this[_0x4ed149(0x1c1)] && this['el']) {
                let _0x3b6ea2 = this['el'][_0x4ed149(0x18d)]();
                _0x3b6ea2[_0x4ed149(0x19a)] > 0x0 && _0x3b6ea2[_0x4ed149(0x1d6)] > 0x0 && this[_0x4ed149(0x1c1)][_0x4ed149(0x1b0)]({
                    'width': _0x3b6ea2[_0x4ed149(0x19a)],
                    'height': _0x3b6ea2[_0x4ed149(0x1d6)]
                });
            }
        } catch (_0x5a410c) {
            console[_0x4ed149(0x19f)]('Error resizing chart:', _0x5a410c);
        }
    }
    ['handleClick'](_0x4e1e02) {
        const _0xe8a6ed = a0_0x839180;
        _0x4e1e02[_0xe8a6ed(0x1aa)]();
    }
    [a0_0x839180(0x1b2)](_0x59e348) {
        const _0x26538a = a0_0x839180;
        try {
            if (!this[_0x26538a(0x1c1)]) {
                let _0xe3c4ad = this[_0x26538a(0x18b)]['get']('theme');
                if (_0xe3c4ad) {
                    let _0x1389e7 = this[_0x26538a(0x18b)][_0x26538a(0x1af)]('theme_name');
                    this[_0x26538a(0x1c1)] = echarts[_0x26538a(0x17e)](this['el'], _0x1389e7);
                } else {
                    let _0x345236 = this[_0x26538a(0x197)]();
                    if (_0x345236) {
                        let _0x333888 = _0x345236[_0x26538a(0x1b7)]();
                        _0x333888 && (this[_0x26538a(0x1c1)] = echarts[_0x26538a(0x17e)](this['el'], _0x333888));
                    }
                }
                !this[_0x26538a(0x1c1)] && (this[_0x26538a(0x1c1)] = echarts[_0x26538a(0x17e)](this['el']));
            }
            _0x59e348 && this[_0x26538a(0x1c1)] && this['chart'][_0x26538a(0x199)](_0x59e348);
            if (this[_0x26538a(0x1c1)] && this['el']) {
                const _0x18f452 = this['el'][_0x26538a(0x18d)]();
                _0x18f452[_0x26538a(0x19a)] > 0x0 && _0x18f452[_0x26538a(0x1d6)] > 0x0 && (this[_0x26538a(0x1e1)] = Math['floor'](_0x18f452[_0x26538a(0x19a)]), this[_0x26538a(0x177)] = Math['floor'](_0x18f452[_0x26538a(0x1d6)]), this[_0x26538a(0x1c1)][_0x26538a(0x1b0)]({
                    'width': _0x18f452[_0x26538a(0x19a)],
                    'height': _0x18f452[_0x26538a(0x1d6)],
                    'animation': { 'duration': 0x0 }
                }));
            }
        } catch (_0xdab571) {
            console['error']('Error rendering chart:', _0xdab571);
        }
    }
    [a0_0x839180(0x1d7)](_0xb6be82) {
        const _0x36c59f = a0_0x839180;
        let _0x31980e = _0xb6be82[_0x36c59f(0x19d)], _0x16bfdc = _0xb6be82['name'], _0x874119 = _0xb6be82['value'], _0x3b1273 = this[_0x36c59f(0x18b)][_0x36c59f(0x1af)]('chart_option'), _0xb94255 = _0xb6be82[_0x36c59f(0x183)];
        if (_0xb94255 && typeof _0xb94255 === 'object')
            _0xb94255[_0x36c59f(0x1bb)] && (_0x16bfdc = _0xb94255[_0x36c59f(0x1bb)]);
        else {
            if (_0x3b1273[_0x36c59f(0x1ac)])
                _0x16bfdc = _0x3b1273[_0x36c59f(0x1ac)](_0x31980e);
            else {
                let _0xda0f0 = _0x3b1273['xAxis'], _0x1341b7 = _0xda0f0 && _0xda0f0['data'] && _0xda0f0['data'][_0x31980e];
                _0x1341b7 && (typeof _0x1341b7 === 'object' && _0x1341b7[_0x36c59f(0x1bb)] && (_0x16bfdc = _0x1341b7['origin_value']));
            }
        }
        let _0xaad07f = this['model'][_0x36c59f(0x1af)]('config'), _0x26375b = _0xaad07f[_0x36c59f(0x1b3)];
        if (_0x26375b) {
            let _0x35a4a5 = parseInt(_0x26375b[0x0]);
            this['trigger_up']('ylhc_dashboard.drill_down', {
                'config_id': _0x35a4a5,
                'category': _0x16bfdc,
                'model': this[_0x36c59f(0x18b)],
                'value': _0x874119
            });
        } else
            _0xaad07f[_0x36c59f(0x191)] && _0xaad07f[_0x36c59f(0x191)][_0x36c59f(0x1a8)] > 0x0 ? this[_0x36c59f(0x1b8)]('ylhc_dashboard.linked_actions', {
                'linked_config_ids': _0xaad07f['linked_config_ids'],
                'category': _0x16bfdc,
                'model': this['model'],
                'value': _0x874119
            }) : this[_0x36c59f(0x1b8)]('ylhc_dashboard.view_chart_data', {
                'category': _0x16bfdc,
                'model': this[_0x36c59f(0x18b)],
                'value': _0x874119,
                'params': _0xb6be82
            });
    }
    ['getExtraOption']() {
        const _0x201048 = a0_0x839180;
        let _0x49e90e = this[_0x201048(0x18b)][_0x201048(0x1af)]('block_settings');
        return _0x49e90e;
    }
    [a0_0x839180(0x199)](_0x59a866) {
        const _0x53f6cb = a0_0x839180;
        this[_0x53f6cb(0x18b)]['set']('chart_option', _0x59a866);
    }
    [a0_0x839180(0x1e0)](_0x421a6f) {
        const _0x429126 = a0_0x839180;
        this[_0x429126(0x199)](_0x421a6f);
    }
    [a0_0x839180(0x1d1)](_0x419e18) {
        const _0x28ea94 = a0_0x839180;
        this[_0x28ea94(0x199)](_0x419e18);
    }
    [a0_0x839180(0x1b4)](_0x5c2ed7) {
        const _0x2ba93d = a0_0x839180;
        this[_0x2ba93d(0x199)](_0x5c2ed7);
    }
    [a0_0x839180(0x17d)](_0x289437 = 0x0) {
        return this['get_data_source'](_0x289437);
    }
    [a0_0x839180(0x18e)]() {
        const _0x2165de = a0_0x839180;
        super['removed']();
        if (!this[_0x2165de(0x197)]())
            return;
        try {
            let _0x4af156 = this[_0x2165de(0x181)]();
            _0x4af156 && _0x4af156[_0x2165de(0x1df)] && _0x4af156[_0x2165de(0x1df)][_0x2165de(0x1dd)]('ylhc_dashboard.dashboard_theme_changed', this[_0x2165de(0x1bc)]), this[_0x2165de(0x1bd)] && (this[_0x2165de(0x1bd)][_0x2165de(0x1dc)](), this['_resizeObserver'] = null), this[_0x2165de(0x1c1)] && (this[_0x2165de(0x1c1)]['dispose'](), this[_0x2165de(0x1c1)] = null);
        } catch (_0x4bd9bd) {
            console[_0x2165de(0x19f)]('Error during cleanup:', _0x4bd9bd);
        }
    }
    [a0_0x839180(0x189)](..._0x5cd941) {
        const _0x278535 = a0_0x839180;
        super[_0x278535(0x189)](..._0x5cd941);
        if (this[_0x278535(0x1c1)]) {
            try {
                this[_0x278535(0x1c1)]['dispose']();
            } catch (_0x3c3e1e) {
                console['error'](_0x3c3e1e);
            }
            this[_0x278535(0x1c1)] = null;
        }
        return this;
    }
}