const a0_0x16eca6 = a0_0x3ffa;
(function (_0xcc0a1e, _0x1796fd) {
    const _0x20e07a = a0_0x3ffa, _0x17ab06 = _0xcc0a1e();
    while (!![]) {
        try {
            const _0x1929e2 = -parseInt(_0x20e07a(0x12d)) / 0x1 + -parseInt(_0x20e07a(0x127)) / 0x2 * (-parseInt(_0x20e07a(0x129)) / 0x3) + -parseInt(_0x20e07a(0x11c)) / 0x4 * (parseInt(_0x20e07a(0x122)) / 0x5) + parseInt(_0x20e07a(0x124)) / 0x6 + -parseInt(_0x20e07a(0x11b)) / 0x7 * (-parseInt(_0x20e07a(0x12f)) / 0x8) + parseInt(_0x20e07a(0x12e)) / 0x9 * (parseInt(_0x20e07a(0x125)) / 0xa) + parseInt(_0x20e07a(0x123)) / 0xb;
            if (_0x1929e2 === _0x1796fd)
                break;
            else
                _0x17ab06['push'](_0x17ab06['shift']());
        } catch (_0x2e31ac) {
            _0x17ab06['push'](_0x17ab06['shift']());
        }
    }
}(a0_0x68da, 0xc085e));
import { _lt } from '@web/core/l10n/translation';
import {
    Component,
    onWillStart,
    onWillUnmount,
    useRef,
    onMounted
} from '@odoo/owl';
import {
    loadCSS,
    loadJS
} from '@web/core/assets';
export default class YlhcColorPicker extends Component {
    [a0_0x16eca6(0x121)]() {
        const _0x461d0d = a0_0x16eca6;
        super['setup'](), this[_0x461d0d(0x11f)] = useRef('root'), this[_0x461d0d(0x11e)] = this[_0x461d0d(0x131)][_0x461d0d(0x12a)], onWillStart(async () => {
            await loadJS('/json_editor_widget/static/libs/jsoneditor/jsoneditor.min.js'), await loadJS('/json_editor_widget/static/libs/color_picker/pickr.min.js'), await loadCSS('/json_editor_widget/static/libs/color_picker/themes/classic.min.css');
        }), onMounted(() => {
            const _0x2a493c = _0x461d0d;
            this['pickr'] = Pickr[_0x2a493c(0x128)]({
                'el': this[_0x2a493c(0x11f)]['el'],
                'theme': 'classic',
                'container': 'body',
                'default': this[_0x2a493c(0x11e)],
                'swatches': [
                    'rgba(244, 67, 54, 1)',
                    'rgba(233, 30, 99, 0.95)',
                    'rgba(156, 39, 176, 0.9)',
                    'rgba(103, 58, 183, 0.85)',
                    'rgba(63, 81, 181, 0.8)',
                    'rgba(33, 150, 243, 0.75)',
                    'rgba(3, 169, 244, 0.7)',
                    'rgba(0, 188, 212, 0.7)',
                    'rgba(0, 150, 136, 0.75)',
                    'rgba(76, 175, 80, 0.8)',
                    'rgba(139, 195, 74, 0.85)',
                    'rgba(205, 220, 57, 0.9)',
                    'rgba(255, 235, 59, 0.95)',
                    'rgba(255, 193, 7, 1)'
                ],
                'components': {
                    'preview': !![],
                    'opacity': !![],
                    'hue': !![],
                    'interaction': {
                        'hex': !![],
                        'rgba': !![],
                        'hsla': !![],
                        'hsva': !![],
                        'cmyk': !![],
                        'input': !![],
                        'clear': !![],
                        'save': !![]
                    }
                }
            }), this[_0x2a493c(0x11d)]['setColor'](this[_0x2a493c(0x11e)]), this[_0x2a493c(0x11d)]['on']('save', _0x282af4 => {
                const _0x22d5ba = _0x2a493c;
                let _0x2f0116 = undefined;
                _0x282af4['_a'] !== 0x1 ? _0x2f0116 = _0x282af4[_0x22d5ba(0x12c)]()[_0x22d5ba(0x11a)]() : _0x2f0116 = _0x282af4[_0x22d5ba(0x12c)]()['toString'](), this[_0x22d5ba(0x11e)] !== _0x2f0116 && (this[_0x22d5ba(0x11e)] = _0x2f0116, this[_0x22d5ba(0x131)][_0x22d5ba(0x126)](_0x2f0116)), this[_0x22d5ba(0x11d)]['hide']();
            });
        }), onWillUnmount(() => {
            const _0x58a7df = _0x461d0d;
            this[_0x58a7df(0x11d)] && this[_0x58a7df(0x11d)][_0x58a7df(0x12b)]();
        });
    }
}
;
function a0_0x68da() {
    const _0x201a3c = [
        'props',
        'toString',
        '1792zTfXps',
        '13856mOVVRN',
        'pickr',
        'value',
        'rootRef',
        'defaultProps',
        'setup',
        '1185vhUZKj',
        '843073CJHypk',
        '4550796SOTIyq',
        '987940AKxUgu',
        'onChange',
        '2WuSCQa',
        'create',
        '289452olvDul',
        'color',
        'destroy',
        'toRGBA',
        '654377RjIOoG',
        '63UlLYTS',
        '20024FRQSjc',
        'template'
    ];
    a0_0x68da = function () {
        return _0x201a3c;
    };
    return a0_0x68da();
}
function a0_0x3ffa(_0x389601, _0x11e937) {
    const _0x68da0d = a0_0x68da();
    return a0_0x3ffa = function (_0x3ffa3e, _0x18df47) {
        _0x3ffa3e = _0x3ffa3e - 0x11a;
        let _0x16aef6 = _0x68da0d[_0x3ffa3e];
        return _0x16aef6;
    }, a0_0x3ffa(_0x389601, _0x11e937);
}
YlhcColorPicker['props'] = {
    'title': {
        'type': String,
        'optional': 0x1
    },
    'color': {
        'type': String,
        'optional': 0x1
    },
    'onChange': {
        'type': Function,
        'optional': !![]
    }
}, YlhcColorPicker[a0_0x16eca6(0x120)] = { 'color': '#ffffff' }, YlhcColorPicker[a0_0x16eca6(0x130)] = 'ylhc_dashboard.color_picker';