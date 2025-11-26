function a0_0x5ad5(_0x28e105, _0x381b33) {
    const _0x346567 = a0_0x3465();
    return a0_0x5ad5 = function (_0x5ad501, _0x5dd420) {
        _0x5ad501 = _0x5ad501 - 0xf4;
        let _0x4810dc = _0x346567[_0x5ad501];
        return _0x4810dc;
    }, a0_0x5ad5(_0x28e105, _0x381b33);
}
(function (_0x530546, _0x1ddd58) {
    const _0x753819 = a0_0x5ad5, _0x189fa6 = _0x530546();
    while (!![]) {
        try {
            const _0x63df1 = parseInt(_0x753819(0xfb)) / 0x1 * (-parseInt(_0x753819(0xfc)) / 0x2) + parseInt(_0x753819(0xf6)) / 0x3 + -parseInt(_0x753819(0xfa)) / 0x4 * (-parseInt(_0x753819(0xf9)) / 0x5) + -parseInt(_0x753819(0xf4)) / 0x6 * (parseInt(_0x753819(0xf5)) / 0x7) + -parseInt(_0x753819(0xf8)) / 0x8 + parseInt(_0x753819(0xfe)) / 0x9 + parseInt(_0x753819(0xfd)) / 0xa * (parseInt(_0x753819(0xf7)) / 0xb);
            if (_0x63df1 === _0x1ddd58)
                break;
            else
                _0x189fa6['push'](_0x189fa6['shift']());
        } catch (_0x52cf7a) {
            _0x189fa6['push'](_0x189fa6['shift']());
        }
    }
}(a0_0x3465, 0x999f5));
function a0_0x2e3b(_0x53521f, _0x53d7d0) {
    const _0x12e583 = a0_0x27b1();
    return a0_0x2e3b = function (_0x1f5066, _0x535433) {
        _0x1f5066 = _0x1f5066 - 0x9e;
        let _0x4a80a2 = _0x12e583[_0x1f5066];
        return _0x4a80a2;
    }, a0_0x2e3b(_0x53521f, _0x53d7d0);
}
const a0_0x3fdc16 = a0_0x2e3b;
(function (_0x433550, _0x2f7c29) {
    const _0x2d701d = a0_0x2e3b, _0x522242 = _0x433550();
    while (!![]) {
        try {
            const _0x4bdf02 = -parseInt(_0x2d701d(0xa5)) / 0x1 + parseInt(_0x2d701d(0xb0)) / 0x2 + parseInt(_0x2d701d(0xae)) / 0x3 + parseInt(_0x2d701d(0xab)) / 0x4 * (parseInt(_0x2d701d(0xa0)) / 0x5) + -parseInt(_0x2d701d(0xa7)) / 0x6 * (-parseInt(_0x2d701d(0xad)) / 0x7) + parseInt(_0x2d701d(0xb1)) / 0x8 + -parseInt(_0x2d701d(0xa2)) / 0x9 * (parseInt(_0x2d701d(0xa9)) / 0xa);
            if (_0x4bdf02 === _0x2f7c29)
                break;
            else
                _0x522242['push'](_0x522242['shift']());
        } catch (_0x525f0f) {
            _0x522242['push'](_0x522242['shift']());
        }
    }
}(a0_0x27b1, 0x58635));
import { BlockRegistry } from '@ylhc_dashboard_base/ylhc_block_registry';
import { icons } from '@ylhc_dashboard_base/utils/ylhc_icons';
import { _t } from '@web/core/l10n/translation';
import { waitForElement } from '@ylhc_dashboard_base/utils/ylhc_util';
import { TableEditor } from './table_editor';
class GrapesTableEditor extends TableEditor {
    constructor(_0x5580f3, _0x1a23a1 = {}) {
        super(_0x5580f3, _0x1a23a1);
    }
}
function builder(_0x1d5933, _0x5dc047) {
    const _0x4e8138 = a0_0x2e3b, _0x12d4f3 = _0x1d5933[_0x4e8138(0xa3)];
    _0x12d4f3[_0x4e8138(0xac)]('table', {
        'extend': ['toHTML'],
        'model': {
            'toHTML'(_0x447172) {
                const _0x1c32fd = _0x4e8138;
                if (this[_0x1c32fd(0xa8)])
                    return this[_0x1c32fd(0xa8)]['el'][_0x1c32fd(0xa4)];
                return this._super.apply(this, arguments);
            }
        },
        'extendFnView': [
            'render',
            'destroy',
            'remove'
        ],
        'view': {
            'render': function () {
                const _0x2e9a93 = _0x4e8138;
                this._super.apply(this, arguments);
                if (this['el'][_0x2e9a93(0xaf)][_0x2e9a93(0x9e)]('ylhc_table_class')) {
                    let _0x5c38e8 = { 'excludeHeader': ![] };
                    this[_0x2e9a93(0xa6)] && this['tableEditor'][_0x2e9a93(0xaa)](), waitForElement(this['el'])['then'](() => {
                        const _0x3d1445 = _0x2e9a93;
                        _0x5c38e8[_0x3d1445(0xa1)] = this[_0x3d1445(0xa1)], _0x5c38e8[_0x3d1445(0xa8)] = this, this[_0x3d1445(0xa6)] = new GrapesTableEditor(this['el'], _0x5c38e8);
                    });
                }
                return this;
            },
            'remove': function () {
                const _0x45e6c5 = _0x4e8138;
                this._super.apply(this, arguments), this[_0x45e6c5(0xa6)] && this[_0x45e6c5(0xa6)][_0x45e6c5(0xaa)]();
            },
            'destroy': function () {
                const _0x18bdee = _0x4e8138;
                this._super.apply(this, arguments), this[_0x18bdee(0xa6)] && this[_0x18bdee(0xa6)]['destroy']();
            }
        }
    });
}
function a0_0x3465() {
    const _0x2beb5e = [
        '661527ipfPlc',
        '1800THAsZo',
        '7049uPPIgc',
        '2162484mcnSEX',
        '11473GZRqwu',
        '7114160SvbILU',
        '1045wvxKNv',
        '12768WgsvdJ',
        '605627GKkSVA',
        '2YnDuGC',
        '9250RNrXqQ'
    ];
    a0_0x3465 = function () {
        return _0x2beb5e;
    };
    return a0_0x3465();
}
function a0_0x27b1() {
    const _0x5caf8e = [
        'DomComponents',
        'outerHTML',
        '21540hZgMSw',
        'tableEditor',
        '318fuTNpI',
        'view',
        '550rHxitl',
        'destroy',
        '256852KrRGDM',
        'addType',
        '19271KQtEqZ',
        '927207zYIWON',
        'classList',
        '354554wVgccc',
        '2798648TkQdeq',
        'contains',
        'add',
        '10BPrJGl',
        'model',
        '118953LLmCjR'
    ];
    return a0_0x27b1 = function () {
        return _0x5caf8e;
    }, a0_0x27b1();
}
BlockRegistry[a0_0x3fdc16(0x9f)]('table_editor', builder);