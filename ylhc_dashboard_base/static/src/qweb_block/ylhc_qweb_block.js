const a0_0x3ad19b = a0_0x47b9;
(function (_0x38b026, _0x9647d9) {
    const _0x4b255f = a0_0x47b9, _0x3873c9 = _0x38b026();
    while (!![]) {
        try {
            const _0xe1bccf = parseInt(_0x4b255f(0x1e4)) / 0x1 + -parseInt(_0x4b255f(0x1d9)) / 0x2 * (parseInt(_0x4b255f(0x1f1)) / 0x3) + -parseInt(_0x4b255f(0x1e0)) / 0x4 + -parseInt(_0x4b255f(0x1e7)) / 0x5 * (-parseInt(_0x4b255f(0x1d3)) / 0x6) + -parseInt(_0x4b255f(0x1f2)) / 0x7 + -parseInt(_0x4b255f(0x1ce)) / 0x8 + parseInt(_0x4b255f(0x1d2)) / 0x9;
            if (_0xe1bccf === _0x9647d9)
                break;
            else
                _0x3873c9['push'](_0x3873c9['shift']());
        } catch (_0x3f8873) {
            _0x3873c9['push'](_0x3873c9['shift']());
        }
    }
}(a0_0x59da, 0xb6be5));
function a0_0x59da() {
    const _0x576715 = [
        'renderChildren',
        'substring',
        '<div\x20class=\x22alert\x20alert-danger\x22>',
        '_update_script',
        'isComponent',
        'error',
        'render_template',
        'html',
        '9ixGXxO',
        '6830222BBLNoR',
        'get_qweb_demo_template_id',
        'has_template',
        'components',
        'get_config',
        'classes',
        'getScriptString',
        'get_data_sources',
        'endsWith',
        '10841304xLuVWU',
        ';\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x20catch\x20(error)\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20console.error(\x27Error\x20when\x20execute\x20script:\x20${error}\x27);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20return\x20new\x20CustomQweb(el,\x20{}).render();\x0a\x20\x20\x20\x20\x20\x20\x20\x20',
        'defaults',
        'data_source_type',
        '26488170HIzQSg',
        '2994FODrKf',
        'listenTo',
        'classList',
        'BaseModel',
        '$el',
        '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20let\x20el\x20=\x20this;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20class\x20CustomQweb\x20extends\x20YlhcQweb\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20render()\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20try\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20',
        '326062HaHKnU',
        'startsWith',
        'render',
        'message',
        'trim',
        '_on_loading_change',
        'BaseView',
        '4864216ESCrTy',
        'reset',
        'contains',
        '</div>',
        '1376874jiZHsi',
        'model',
        'get',
        '4655XkgLzF',
        'length'
    ];
    a0_0x59da = function () {
        return _0x576715;
    };
    return a0_0x59da();
}
import { BlockBase } from '@ylhc_dashboard_base/ylhc_block_base';
function a0_0x47b9(_0x357d87, _0xa1f300) {
    const _0x59daa5 = a0_0x59da();
    return a0_0x47b9 = function (_0x47b919, _0x2f9f39) {
        _0x47b919 = _0x47b919 - 0x1ca;
        let _0x2805f7 = _0x59daa5[_0x47b919];
        return _0x2805f7;
    }, a0_0x47b9(_0x357d87, _0xa1f300);
}
import { renderToString } from '@web/core/utils/render';
import { _t } from '@web/core/l10n/translation';
const BaseModel = BlockBase[a0_0x3ad19b(0x1d6)], BaseView = BlockBase[a0_0x3ad19b(0x1df)];
class QWebBlockModel extends BaseModel {
    [a0_0x3ad19b(0x1ed)](_0x30740c) {
        const _0x2c5ad8 = a0_0x3ad19b;
        if (_0x30740c && _0x30740c[_0x2c5ad8(0x1d5)] && _0x30740c[_0x2c5ad8(0x1d5)][_0x2c5ad8(0x1e2)]('qweb_block'))
            return { 'type': 'qweb_block' };
    }
    get ['defaults']() {
        const _0x222f3f = a0_0x3ad19b;
        return {
            ...super['defaults'],
            'name': _t('QWeb Block'),
            'classes': [
                ...super[_0x222f3f(0x1d0)][_0x222f3f(0x1ca)],
                'qweb_block'
            ],
            'has_template': !![],
            'disable_children': ![],
            'render_mode': 'components'
        };
    }
    [a0_0x3ad19b(0x1ec)](_0x51261d, _0x2963e6 = ![]) {
        this['set']('script', _0x51261d, { 'silent': _0x2963e6 });
    }
    [a0_0x3ad19b(0x1cb)](_0x2a4ca8, _0x1a4551 = ![]) {
        const _0x93eb0a = a0_0x3ad19b;
        if (!_0x1a4551)
            return super['getScriptString'](_0x2a4ca8);
        let _0x39ead4 = _0x2a4ca8 || this['get']('script') || '', _0x1ea237 = _0x93eb0a(0x1d8) + _0x39ead4 + _0x93eb0a(0x1cf);
        return _0x1ea237;
    }
}
class QWebBlockView extends BaseView {
    constructor() {
        const _0x2a2768 = a0_0x3ad19b;
        super(...arguments), this[_0x2a2768(0x1d4)](this, 'change:loading_config', this[_0x2a2768(0x1de)]);
    }
    [a0_0x3ad19b(0x1de)]() {
    }
    ['is_data_source_valid']() {
        const _0x3b0dad = a0_0x3ad19b;
        let _0x553caa = this[_0x3b0dad(0x1cc)]();
        if (!_0x553caa) {
            let _0xc5bb12 = this[_0x3b0dad(0x1f6)](), _0xfc84f8 = _0xc5bb12[_0x3b0dad(0x1d1)];
            return _0xfc84f8 == 'none' ? !![] : ![];
        }
        for (let _0x5c4f0a = 0x0; _0x5c4f0a < _0x553caa[_0x3b0dad(0x1e8)]; _0x5c4f0a++) {
            let _0x51af2c = _0x553caa[_0x5c4f0a];
            if (!_0x51af2c || !_0x51af2c['is_valid']())
                return ![];
        }
        return !![];
    }
    [a0_0x3ad19b(0x1db)]() {
        const _0x3e684b = a0_0x3ad19b;
        return super[_0x3e684b(0x1db)](), this;
    }
    [a0_0x3ad19b(0x1ef)](_0x322988, _0x262781 = !![]) {
        const _0x7562a9 = a0_0x3ad19b;
        if (!this[_0x7562a9(0x1f4)]())
            return;
        debugger;
        if (this['model']['get']('loading_config'))
            return;
        try {
            let _0x3b054 = this[_0x7562a9(0x1e5)][_0x7562a9(0x1e6)]('template');
            if (_0x3b054) {
                let _0x5a33d2 = undefined, _0x12eb76 = ![];
                if (!this['is_data_source_valid']()) {
                    let _0x5e3978 = this['model']['get']('demo_template');
                    _0x5e3978 && (_0x5a33d2 = this[_0x7562a9(0x1e5)][_0x7562a9(0x1f3)]()), _0x12eb76 = !![];
                }
                !_0x5a33d2 && (_0x5a33d2 = this[_0x7562a9(0x1e5)]['get_qweb_template_id']());
                _0x12eb76 && !_0x322988 && (_0x322988 = this[_0x7562a9(0x1e5)][_0x7562a9(0x1e6)]('demo_data') || {});
                Array['isArray'](_0x322988) ? _0x322988 = {
                    'datas': _0x322988,
                    ...this[_0x7562a9(0x1e5)][_0x7562a9(0x1e6)]('template_data') || {}
                } : _0x322988 = {
                    ..._0x322988,
                    ...this[_0x7562a9(0x1e5)][_0x7562a9(0x1e6)]('template_data') || {}
                };
                let _0x3efdd5 = renderToString(_0x5a33d2, Object['assign']({
                    'view': this,
                    'config': this[_0x7562a9(0x1e5)][_0x7562a9(0x1e6)]('config')
                }, _0x322988 || {}));
                _0x3efdd5 = _0x3efdd5[_0x7562a9(0x1dd)](), _0x3efdd5['startsWith']('<div class="ylhc_wrapper">') && (_0x3efdd5 = _0x3efdd5[_0x7562a9(0x1da)]('<div class="ylhc_wrapper">') ? _0x3efdd5[_0x7562a9(0x1ea)]('<div class="ylhc_wrapper">'['length']) : _0x3efdd5, _0x3efdd5[_0x7562a9(0x1cd)]('</div>') && (_0x3efdd5 = _0x3efdd5['slice'](0x0, -0x6))), this[_0x7562a9(0x1e5)][_0x7562a9(0x1f5)]()[_0x7562a9(0x1e1)](), this['model'][_0x7562a9(0x1f5)]()['add'](_0x3efdd5);
            }
        } catch (_0x3e0139) {
            let _0x2a7066 = _0x7562a9(0x1eb) + _0x3e0139[_0x7562a9(0x1dc)] + _0x7562a9(0x1e3);
            this[_0x7562a9(0x1d7)][_0x7562a9(0x1f0)](_0x2a7066), console[_0x7562a9(0x1ee)](_0x3e0139);
        }
    }
    [a0_0x3ad19b(0x1e9)]() {
        const _0x84821 = a0_0x3ad19b;
        super[_0x84821(0x1e9)](), this['_on_loading_change']();
    }
}
export const QWebBlock = {
    'QWebBlockModel': QWebBlockModel,
    'QWebBlockView': QWebBlockView
};