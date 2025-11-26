(function (_0x4f752b, _0x18f856) {
    const _0x469e48 = a0_0x4a90, _0x377372 = _0x4f752b();
    while (!![]) {
        try {
            const _0x1c099c = parseInt(_0x469e48(0x16b)) / 0x1 * (-parseInt(_0x469e48(0x16f)) / 0x2) + -parseInt(_0x469e48(0x16c)) / 0x3 + parseInt(_0x469e48(0x168)) / 0x4 + -parseInt(_0x469e48(0x170)) / 0x5 * (-parseInt(_0x469e48(0x16a)) / 0x6) + -parseInt(_0x469e48(0x16d)) / 0x7 * (parseInt(_0x469e48(0x16e)) / 0x8) + parseInt(_0x469e48(0x172)) / 0x9 * (-parseInt(_0x469e48(0x171)) / 0xa) + parseInt(_0x469e48(0x169)) / 0xb;
            if (_0x1c099c === _0x18f856)
                break;
            else
                _0x377372['push'](_0x377372['shift']());
        } catch (_0x2a6564) {
            _0x377372['push'](_0x377372['shift']());
        }
    }
}(a0_0x383b, 0x4a83e));
const a0_0x4e2047 = a0_0x5923;
(function (_0x5790db, _0x21f8a9) {
    const _0x201259 = a0_0x5923, _0x27c8e3 = _0x5790db();
    while (!![]) {
        try {
            const _0x4cd115 = -parseInt(_0x201259(0xf9)) / 0x1 * (parseInt(_0x201259(0x104)) / 0x2) + -parseInt(_0x201259(0xf4)) / 0x3 + parseInt(_0x201259(0x101)) / 0x4 * (parseInt(_0x201259(0xf8)) / 0x5) + -parseInt(_0x201259(0xef)) / 0x6 + parseInt(_0x201259(0xfc)) / 0x7 * (-parseInt(_0x201259(0x100)) / 0x8) + parseInt(_0x201259(0xf6)) / 0x9 * (-parseInt(_0x201259(0xf7)) / 0xa) + parseInt(_0x201259(0xff)) / 0xb * (parseInt(_0x201259(0xf3)) / 0xc);
            if (_0x4cd115 === _0x21f8a9)
                break;
            else
                _0x27c8e3['push'](_0x27c8e3['shift']());
        } catch (_0x5bfac3) {
            _0x27c8e3['push'](_0x27c8e3['shift']());
        }
    }
}(a0_0x50b7, 0x336f1));
import { BlockRegistry } from '@ylhc_dashboard_base/ylhc_block_registry';
function a0_0x4a90(_0x53cead, _0x3620ae) {
    const _0x383bee = a0_0x383b();
    return a0_0x4a90 = function (_0x4a903e, _0x1caa00) {
        _0x4a903e = _0x4a903e - 0x168;
        let _0x265f80 = _0x383bee[_0x4a903e];
        return _0x265f80;
    }, a0_0x4a90(_0x53cead, _0x3620ae);
}
import { icons } from '@ylhc_dashboard_base/utils/ylhc_icons';
function a0_0x383b() {
    const _0x218426 = [
        '142152Fnjyxj',
        '14828715otjHCw',
        '9354aoKbhv',
        '22NbJVFp',
        '1644564wLhIWH',
        '105bwyxSx',
        '160096STZDFo',
        '31782vlEkdQ',
        '1325xtJuaD',
        '2935540DGFjnN',
        '9RdOXJH'
    ];
    a0_0x383b = function () {
        return _0x218426;
    };
    return a0_0x383b();
}
function a0_0x50b7() {
    const _0x43c8dc = [
        '136HJiwLi',
        'componentView',
        'defaults',
        '1641138WROCwQ',
        'add',
        '<div class="d-flex flex-column align-items-center justify-content-center"><div class="chart-icon">',
        'component',
        '12OIvonq',
        '1094244cUAwGk',
        'isComponent',
        '2403819OKuODf',
        '10CLdcfi',
        '465fJckBg',
        '201jPnefA',
        'init',
        'contains',
        '35fBsxOA',
        'classList',
        'render',
        '12644896XUFjJG',
        '462360VxifcW',
        '11576najupA',
        '</div><div class=\'anita-block-label\'>',
        'addType'
    ];
    return a0_0x50b7 = function () {
        return _0x43c8dc;
    }, a0_0x50b7();
}
import { _t } from '@web/core/l10n/translation';
const Component = grapesjs[a0_0x4e2047(0xf2)], ComponentView = grapesjs[a0_0x4e2047(0x105)];
class TimersModel extends Component {
    get [a0_0x4e2047(0x106)]() {
        const _0x2d1401 = a0_0x4e2047;
        return {
            ...super[_0x2d1401(0x106)],
            'name': _t('Timers'),
            'classes': ['ylhc_timers'],
            'droppable': ['.ylhc_timer'],
            'accept': ['ylhc_timer'],
            'copyable': ![]
        };
    }
    constructor() {
        super(...arguments);
    }
    static [a0_0x4e2047(0xf5)](_0x4a8229) {
        const _0x404429 = a0_0x4e2047;
        if (_0x4a8229 && _0x4a8229[_0x404429(0xfd)] && _0x4a8229['classList'][_0x404429(0xfb)]('ylhc_timers'))
            return { 'type': 'ylhc_timers' };
    }
}
class TimersView extends ComponentView {
    constructor(_0xfb1dce) {
        super(_0xfb1dce), this['events'] = {};
    }
    [a0_0x4e2047(0xfa)]() {
        const _0x4a2efa = a0_0x4e2047;
        super[_0x4a2efa(0xfa)](...arguments);
    }
    [a0_0x4e2047(0xfe)](..._0x4b9c9c) {
        return super['render'](..._0x4b9c9c), this;
    }
}
function builder(_0x1a8fe6, _0x216294) {
    const _0x3fd0b6 = a0_0x4e2047, _0x28ee5d = _0x1a8fe6['DomComponents'];
    _0x1a8fe6['BlockManager'][_0x3fd0b6(0xf0)]('ylhc_timers', {
        'label': _t('Timers'),
        'category': _t('Timer'),
        'select': !![],
        'render': () => {
            const _0x180c90 = _0x3fd0b6;
            return _0x180c90(0xf1) + icons['timers_svg'] + _0x180c90(0x102) + _t('Timers') + '</div></div>';
        },
        'content': { 'type': 'ylhc_timers' }
    }), _0x28ee5d[_0x3fd0b6(0x103)]('ylhc_timers', {
        'model': TimersModel,
        'view': TimersView
    });
}
function a0_0x5923(_0x46f20a, _0x43ac42) {
    const _0x3dc651 = a0_0x50b7();
    return a0_0x5923 = function (_0x47328d, _0x47ffb7) {
        _0x47328d = _0x47328d - 0xef;
        let _0x454c17 = _0x3dc651[_0x47328d];
        return _0x454c17;
    }, a0_0x5923(_0x46f20a, _0x43ac42);
}
BlockRegistry[a0_0x4e2047(0xf0)]('ylhc_timers', builder);