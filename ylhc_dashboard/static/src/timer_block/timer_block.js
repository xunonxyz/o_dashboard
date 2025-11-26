(function (_0x5dc8ad, _0x189adc) {
    const _0x607cc9 = a0_0x5ce6, _0x100533 = _0x5dc8ad();
    while (!![]) {
        try {
            const _0x24eb80 = parseInt(_0x607cc9(0x1d3)) / 0x1 + parseInt(_0x607cc9(0x1d5)) / 0x2 * (parseInt(_0x607cc9(0x1cc)) / 0x3) + parseInt(_0x607cc9(0x1cd)) / 0x4 + parseInt(_0x607cc9(0x1d0)) / 0x5 + -parseInt(_0x607cc9(0x1ce)) / 0x6 * (-parseInt(_0x607cc9(0x1d2)) / 0x7) + parseInt(_0x607cc9(0x1d1)) / 0x8 * (parseInt(_0x607cc9(0x1cf)) / 0x9) + -parseInt(_0x607cc9(0x1d4)) / 0xa;
            if (_0x24eb80 === _0x189adc)
                break;
            else
                _0x100533['push'](_0x100533['shift']());
        } catch (_0x4330fb) {
            _0x100533['push'](_0x100533['shift']());
        }
    }
}(a0_0x5341, 0x7550a));
const a0_0xdf3b2c = a0_0x28bb;
(function (_0x2dfbfa, _0x4ad364) {
    const _0x33653b = a0_0x28bb, _0x4df52a = _0x2dfbfa();
    while (!![]) {
        try {
            const _0xcfa7a1 = parseInt(_0x33653b(0xec)) / 0x1 * (parseInt(_0x33653b(0xd4)) / 0x2) + parseInt(_0x33653b(0xc3)) / 0x3 * (-parseInt(_0x33653b(0xcd)) / 0x4) + parseInt(_0x33653b(0xe0)) / 0x5 * (parseInt(_0x33653b(0xc2)) / 0x6) + -parseInt(_0x33653b(0xdf)) / 0x7 * (parseInt(_0x33653b(0xe7)) / 0x8) + parseInt(_0x33653b(0xeb)) / 0x9 + -parseInt(_0x33653b(0xc4)) / 0xa * (parseInt(_0x33653b(0xdb)) / 0xb) + parseInt(_0x33653b(0xd5)) / 0xc * (parseInt(_0x33653b(0xc1)) / 0xd);
            if (_0xcfa7a1 === _0x4ad364)
                break;
            else
                _0x4df52a['push'](_0x4df52a['shift']());
        } catch (_0x2671d9) {
            _0x4df52a['push'](_0x4df52a['shift']());
        }
    }
}(a0_0x2515, 0x9481b));
import { BlockRegistry } from '@ylhc_dashboard_base/ylhc_block_registry';
import { icons } from '@ylhc_dashboard_base/utils/ylhc_icons';
import { QWebBlock } from '@ylhc_dashboard_base/qweb_block/ylhc_qweb_block';
const QWebBlockModel = QWebBlock[a0_0xdf3b2c(0xd9)], QWebBlockView = QWebBlock[a0_0xdf3b2c(0xbe)];
import { _t } from '@web/core/l10n/translation';
class TimerModel extends QWebBlockModel {
    constructor() {
        const _0x30f218 = a0_0xdf3b2c;
        super(...arguments), this[_0x30f218(0xe2)](this, 'change:form_trait', this[_0x30f218(0xed)]);
    }
    get [a0_0xdf3b2c(0xc9)]() {
        const _0x582e5b = a0_0xdf3b2c;
        return {
            ...super[_0x582e5b(0xc9)],
            'name': _t('Timer'),
            'classes': ['ylhc_timer'],
            'draggable': ['.ylhc_timers'],
            'search_sensitive': ![],
            'load_config_async': ![],
            'dynamic_default_template': !![],
            'fetch_data': ![],
            'has_script': ![],
            'toolbar_config': { 'edit_config': ![] },
            'traits': [{
                    'type': 'form_trait',
                    'name': 'form_trait',
                    'label': _t('Timer Config'),
                    'model': 'ylhc_dashboard.timer_config',
                    'form_view_ref': 'ylhc_dashboard.timer_config_form',
                    'changeProp': 0x1
                }]
        };
    }
    [a0_0xdf3b2c(0xe1)]() {
        const _0x2a0c4c = a0_0xdf3b2c;
        return [{
                'name': 'form_trait',
                'key': 'form_trait_id',
                'res_model': 'ylhc_dashboard.timer_config',
                'res_id': this[_0x2a0c4c(0xcb)]('attributes')[_0x2a0c4c(0xc0)]
            }];
    }
    [a0_0xdf3b2c(0xed)]() {
        const _0x39757d = a0_0xdf3b2c;
        let _0xaf612a = this[_0x39757d(0xcb)]('form_trait');
        this['set']('timer_props', _0xaf612a), this[_0x39757d(0xcc)]();
    }
    [a0_0xdf3b2c(0xcf)](_0x504ef3) {
        const _0x20beff = a0_0xdf3b2c;
        this[_0x20beff(0xdc)]('timer_props', _0x504ef3 || {});
    }
    [a0_0xdf3b2c(0xf0)]() {
        let _0x169967 = this['get']('timer_props') || {};
        return _0x169967;
    }
    static [a0_0xdf3b2c(0xe3)](_0x186249) {
        const _0x3422f8 = a0_0xdf3b2c;
        if (_0x186249 && _0x186249['classList'] && _0x186249['classList'][_0x3422f8(0xee)]('ylhc_timer'))
            return { 'type': 'ylhc_timer' };
    }
}
function a0_0x5341() {
    const _0x4e6dcb = [
        '308720PMUDMp',
        '754288fBxEoW',
        '66829ZqTqcr',
        '837380FoTDbb',
        '16681020YuylaN',
        '46zbRNJb',
        '6753qHjshJ',
        '699756RNQdce',
        '228fsmKug',
        '63VBrogQ'
    ];
    a0_0x5341 = function () {
        return _0x4e6dcb;
    };
    return a0_0x5341();
}
class TimerView extends QWebBlockView {
    constructor() {
        super(...arguments);
    }
    [a0_0xdf3b2c(0xd7)]() {
        const _0x78a885 = a0_0xdf3b2c;
        super[_0x78a885(0xd7)](), this['listenTo'](this[_0x78a885(0xd1)], 'change:timer_props', this[_0x78a885(0xe5)]), this['start_timer']();
    }
    [a0_0xdf3b2c(0xe5)]() {
        const _0x8a896d = a0_0xdf3b2c;
        this[_0x8a896d(0xd3)]();
    }
    [a0_0xdf3b2c(0xce)]() {
        const _0x443c25 = a0_0xdf3b2c;
        this[_0x443c25(0xdd)] && (clearInterval(this[_0x443c25(0xdd)]), this[_0x443c25(0xdd)] = null);
    }
    ['start_timer']() {
        const _0x30ac65 = a0_0xdf3b2c;
        let _0x13eec4 = this[_0x30ac65(0xde)](), _0xfbea62 = _0x13eec4[_0x30ac65(0xd6)]();
        if (_0xfbea62 != 'view')
            return;
        let _0x2c37c0 = this['model']['get']('timer_props');
        if (!_0x2c37c0)
            return;
        if (Object['keys'](_0x2c37c0)[_0x30ac65(0xc6)] == 0x0)
            return;
        let _0x2c42ac = _0x2c37c0[_0x30ac65(0xca)] || 0x1388, _0x53c11f = _0x2c37c0[_0x30ac65(0xda)] || -0x1;
        this['timer'] && (clearInterval(this[_0x30ac65(0xdd)]), this[_0x30ac65(0xdd)] = null);
        if (_0x53c11f == -0x1)
            this[_0x30ac65(0xdd)] = setInterval(() => {
                const _0x175881 = _0x30ac65;
                this[_0x175881(0xea)]();
            }, _0x2c42ac);
        else {
            let _0x58012b = 0x0;
            this[_0x30ac65(0xdd)] = setInterval(() => {
                const _0x24ee26 = _0x30ac65;
                this[_0x24ee26(0xea)](), _0x58012b++, _0x58012b >= _0x53c11f && (clearInterval(this['timer']), this[_0x24ee26(0xdd)] = null);
            }, _0x2c42ac);
        }
    }
    ['update_timer']() {
        const _0x165a75 = a0_0xdf3b2c;
        if (!this[_0x165a75(0xdd)])
            return;
        let _0x2930b5 = this[_0x165a75(0xd1)]['get']('timer_props'), _0x408df9 = _0x2930b5[_0x165a75(0xc5)] || 'ylhc_dashboard.timer.reload_config';
        this[_0x165a75(0xd2)][_0x165a75(0xd8)]['trigger'](_0x408df9, _0x2930b5);
    }
    ['render'](..._0xafaf36) {
        const _0x482c77 = a0_0xdf3b2c;
        super[_0x482c77(0xe8)](..._0xafaf36);
        let _0x7e8508 = _0x482c77(0xe9) + icons['timer_svg'] + '</div>';
        return this['el'][_0x482c77(0xe6)] = _0x7e8508, this;
    }
    [a0_0xdf3b2c(0xd0)]() {
        const _0x1db197 = a0_0xdf3b2c;
        this[_0x1db197(0xce)](), super['removed']();
    }
}
function a0_0x2515() {
    const _0x22a53d = [
        '6226rHjjWc',
        '1776buMfjR',
        'get_mode',
        'init',
        'bus',
        'QWebBlockModel',
        'repeat',
        '13137179sKfHWu',
        'set',
        'timer',
        'get_dashboard',
        '8072197jxTTEU',
        '1270LNwRSC',
        'get_custom_config_infos',
        'listenTo',
        'isComponent',
        'add',
        'on_timer_props_change',
        'innerHTML',
        '8sGhqyE',
        'render',
        '<div class="ylhc-timer-svg">',
        'update_timer',
        '2526714XkXzWT',
        '59MXSBwQ',
        'on_form_trait_change',
        'contains',
        'addType',
        'get_custom_props',
        'BlockManager',
        'QWebBlockView',
        'timer_svg',
        'form_trait_id',
        '252759RQbmpC',
        '9762BBtYfc',
        '6uYWGVu',
        '10zfCbsE',
        'message',
        'length',
        '<div class="d-flex flex-column align-items-center justify-content-center"><div class="chart-icon">',
        '</div><div class=\'ylhc-block-label\'>',
        'defaults',
        'interval',
        'get',
        'save_custom_props',
        '1598984UwSJAs',
        'stop_timer',
        'set_custom_props',
        'removed',
        'model',
        'env',
        'start_timer'
    ];
    return a0_0x2515 = function () {
        return _0x22a53d;
    }, a0_0x2515();
}
function a0_0x5ce6(_0x158582, _0x41296b) {
    const _0x53418a = a0_0x5341();
    return a0_0x5ce6 = function (_0x5ce6c2, _0x4aa590) {
        _0x5ce6c2 = _0x5ce6c2 - 0x1cc;
        let _0x25a0c5 = _0x53418a[_0x5ce6c2];
        return _0x25a0c5;
    }, a0_0x5ce6(_0x158582, _0x41296b);
}
function a0_0x28bb(_0x2af958, _0x5911a1) {
    const _0x58e2d3 = a0_0x2515();
    return a0_0x28bb = function (_0x550fa6, _0x54aa49) {
        _0x550fa6 = _0x550fa6 - 0xbe;
        let _0x320139 = _0x58e2d3[_0x550fa6];
        return _0x320139;
    }, a0_0x28bb(_0x2af958, _0x5911a1);
}
function builder(_0x527a0a, _0x562651) {
    const _0x477270 = a0_0xdf3b2c, _0xc29767 = _0x527a0a['DomComponents'];
    _0x527a0a[_0x477270(0xf1)]['add']('timer', {
        'label': _t('Timer'),
        'category': _t('Timer'),
        'select': !![],
        'render': () => {
            const _0x5ea14a = _0x477270;
            return _0x5ea14a(0xc7) + icons[_0x5ea14a(0xbf)] + _0x5ea14a(0xc8) + _t('Timer') + '</div></div>';
        },
        'content': { 'type': 'ylhc_timer' }
    }), _0xc29767[_0x477270(0xef)]('ylhc_timer', {
        'model': TimerModel,
        'view': TimerView
    });
}
BlockRegistry[a0_0xdf3b2c(0xe4)]('ylhc_timer', builder);