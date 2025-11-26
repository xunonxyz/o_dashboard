const a0_0x2ad0df = a0_0x3757;
(function (_0xec06d2, _0x2cc173) {
    const _0x328077 = a0_0x3757, _0xeeb373 = _0xec06d2();
    while (!![]) {
        try {
            const _0x3768ba = -parseInt(_0x328077(0x1a6)) / 0x1 + -parseInt(_0x328077(0x10d)) / 0x2 + -parseInt(_0x328077(0x1bc)) / 0x3 + parseInt(_0x328077(0x112)) / 0x4 + parseInt(_0x328077(0x1a1)) / 0x5 + parseInt(_0x328077(0x120)) / 0x6 * (-parseInt(_0x328077(0x10b)) / 0x7) + parseInt(_0x328077(0x1f4)) / 0x8;
            if (_0x3768ba === _0x2cc173)
                break;
            else
                _0xeeb373['push'](_0xeeb373['shift']());
        } catch (_0x1cb449) {
            _0xeeb373['push'](_0xeeb373['shift']());
        }
    }
}(a0_0x5345, 0xdbdf6));
import {
    Component,
    useRef,
    useState,
    onMounted,
    onWillStart,
    onWillUnmount,
    useEffect
} from '@odoo/owl';
import { _t } from '@web/core/l10n/translation';
import {
    useService,
    useOwnedDialogs,
    useBus
} from '@web/core/utils/hooks';
import { registry } from '@web/core/registry';
import { editor_preset } from '@ylhc_dashboard/editor_preset/editor_preset';
import { BlockRegistry } from '@ylhc_dashboard_base/ylhc_block_registry';
import { SelectCreateDialog } from '@web/views/view_dialogs/select_create_dialog';
function a0_0x3757(_0x146f33, _0x342668) {
    const _0x534564 = a0_0x5345();
    return a0_0x3757 = function (_0x37570c, _0x25442a) {
        _0x37570c = _0x37570c - 0x109;
        let _0x359a0b = _0x534564[_0x37570c];
        return _0x359a0b;
    }, a0_0x3757(_0x146f33, _0x342668);
}
import { FormViewDialog } from '@web/views/view_dialogs/form_view_dialog';
import { session } from '@web/session';
import { evaluateExpr } from '@web/core/py_js/py';
import { DefaultComponents } from '../utils/util';
import {
    loadCSS,
    loadJS
} from '@web/core/assets';
import { ensureJQuery } from '@web/core/ensure_jquery';
import { FormTrait } from '@ylhc_dashboard_base/traits/form_trait';
import { OptionTrait } from '@ylhc_dashboard_base/traits/option_trait';
export const dashboards = {};
const swv = 'sw-visibility', osm = 'open-sm', otm = 'open-tm', ola = 'open-layers', obl = 'open-blocks', ful = 'fullscreen', prv = 'preview';
export class YlhcDashboard extends Component {
    [a0_0x2ad0df(0x113)]() {
        const _0x110268 = a0_0x2ad0df;
        super['setup'](arguments), this[_0x110268(0x119)] = useState({ 'collapsed': ![] }), this[_0x110268(0x1bd)] = {
            'ylhc_dashboard.drill_down': this[_0x110268(0x1c2)]['bind'](this),
            'ylhc_dashboard.drill_up': this[_0x110268(0x156)][_0x110268(0x194)](this),
            'ylhc_dashboard.view_chart_data': this[_0x110268(0x19a)][_0x110268(0x194)](this),
            'ylhc_dashboard.linked_actions': this[_0x110268(0x166)][_0x110268(0x194)](this),
            'ylhc_dashboard.do_search': this[_0x110268(0x141)]['bind'](this)
        };
        let _0x12de61 = this[_0x110268(0x1a4)]['action']['params'];
        this[_0x110268(0x143)] = _0x12de61, this[_0x110268(0x1b3)] = _0x12de61[_0x110268(0x1b3)], this['mode'] = _0x12de61[_0x110268(0x140)] || 'view', this[_0x110268(0x183)] = useOwnedDialogs();
        _0x12de61[_0x110268(0x1eb)] && (this[_0x110268(0x18b)] = !![], this[_0x110268(0x1eb)] = _0x12de61[_0x110268(0x1eb)], this['dashboard_id'] = this['parent_id'], this['config_id'] = _0x12de61[_0x110268(0x16a)], this[_0x110268(0x128)] = _0x12de61['parent_editor']);
        this[_0x110268(0x1c4)] = useRef('root'), this['bodyRef'] = useRef('body'), this['orm'] = useService('orm'), this['notification'] = useService('notification'), this['dialog'] = useService('dialog'), this[_0x110268(0x12d)] = useService('action');
        if (!this['dashboard_id']) {
            this[_0x110268(0x12d)][_0x110268(0x1c9)]({
                'name': _t('Dashboard'),
                'type': 'ir.actions.act_window',
                'res_model': 'ylhc_dashboard.dashboard',
                'target': 'current',
                'views': [
                    [
                        ![],
                        'list'
                    ],
                    [
                        ![],
                        'form'
                    ]
                ]
            }, { 'clearBreadcrumbs': !![] });
            return;
        }
        this[_0x110268(0x11d)] = [], this[_0x110268(0x1ad)] = {}, this[_0x110268(0x17b)] = {}, this[_0x110268(0x188)] = {}, dashboards[this[_0x110268(0x1b3)]] = this, useEffect(_0x4f0928 => {
            const _0x10438d = _0x110268;
            _0x4f0928[_0x10438d(0x132)]('click', _0x270f66 => {
                const _0x2bc180 = _0x10438d;
                let _0x489929 = _0x270f66[_0x2bc180(0x1b7)];
                (_0x489929[_0x2bc180(0x142)] == 'BUTTON' || _0x489929['tagName'] == 'A') && this['_onButtonClick'](_0x270f66);
            });
        }, () => [this['rootRef']['el']]), onWillStart(async () => {
            const _0x4ca619 = _0x110268;
            await ensureJQuery(), await this[_0x4ca619(0x1d0)](), await this['_loaDashboard']();
        }), onWillUnmount(() => {
            const _0x585218 = _0x110268;
            this[_0x585218(0x13d)]();
        }), onMounted(() => {
            this['init_dashboard']();
        }), useBus(this['env'][_0x110268(0x121)], 'ylhc_dashboard.block_saved', this['_onSubBlockSaved']);
    }
    async [a0_0x2ad0df(0x1d0)]() {
        let _0x5271d2 = [
            '/ylhc_dashboard_base/static/libs/select2/select2.min.css',
            '/ylhc_dashboard/static/libs/daterangepicker/daterangepicker.css'
        ];
        for (let _0x1bcd84 of _0x5271d2) {
            await loadCSS(_0x1bcd84);
        }
        let _0x1c21c8 = [
            '/ylhc_dashboard_base/static/libs/select2/select2.min.js',
            '/ylhc_dashboard/static/libs/daterangepicker/daterangepicker.js'
        ];
        for (let _0x3492fe of _0x1c21c8) {
            await loadJS(_0x3492fe);
        }
    }
    [a0_0x2ad0df(0x189)]() {
        const _0x338e77 = a0_0x2ad0df;
        return this[_0x338e77(0x140)];
    }
    [a0_0x2ad0df(0x1af)]() {
        const _0x4a29e7 = a0_0x2ad0df;
        this[_0x4a29e7(0x12d)]['doAction'][_0x4a29e7(0x1ed)](this[_0x4a29e7(0x12d)], arguments);
    }
    [a0_0x2ad0df(0x154)]() {
        const _0xf3bb10 = a0_0x2ad0df;
        return this[_0xf3bb10(0x1db)];
    }
    [a0_0x2ad0df(0x1a0)](_0x3d3a4d, _0x5de3f5) {
        const _0x2ff463 = a0_0x2ad0df;
        _0x3d3a4d in this[_0x2ff463(0x1bd)] && this[_0x2ff463(0x1bd)][_0x3d3a4d](_0x5de3f5);
    }
    async [a0_0x2ad0df(0x167)]() {
        const _0x2e94e0 = a0_0x2ad0df;
        this[_0x2e94e0(0x18b)] ? this[_0x2e94e0(0x12d)][_0x2e94e0(0x1c9)]({ 'type': 'ir.actions.act_window_close' }) : (this[_0x2e94e0(0x1aa)] && (this[_0x2e94e0(0x140)] == 'edit' && await this[_0x2e94e0(0x17e)](this[_0x2e94e0(0x1aa)], ![])), window[_0x2e94e0(0x1ca)][_0x2e94e0(0x19f)]());
    }
    [a0_0x2ad0df(0x17d)]() {
        return DefaultComponents;
    }
    async [a0_0x2ad0df(0x1c0)]() {
        const _0xc7b761 = a0_0x2ad0df;
        this['mode'] == 'view' && this[_0xc7b761(0x1c4)]['el'][_0xc7b761(0x151)][_0xc7b761(0x1f3)]('ylhc-view-mode');
        let _0x49e0b1 = this[_0xc7b761(0x1bb)]();
        const _0x47b209 = !this['hasParent'] ? _0xc7b761(0x155) + this[_0xc7b761(0x1b3)] : _0xc7b761(0x155) + this[_0xc7b761(0x1b3)] + _0xc7b761(0x1e7);
        this[_0xc7b761(0x1c4)]['el']['classList'][_0xc7b761(0x1f3)](_0x47b209), this[_0xc7b761(0x109)] = _0x47b209;
        let _0x801da0 = this['get_dashboard_options']();
        _0x801da0[_0xc7b761(0x13e)] = _0x49e0b1, _0x801da0[_0xc7b761(0x1a3)] = { 'grapesjs-style-bg': {} };
        this[_0xc7b761(0x140)] == 'view' && (_0x801da0['panels'] = { 'defaults': [] });
        let _0x27bd32 = this['dashboard_data'][_0xc7b761(0x134)];
        this[_0xc7b761(0x18b)] && (_0x27bd32 = this['params'][_0xc7b761(0x1df)], !_0x27bd32 && (_0x27bd32 = ''));
        if (_0x27bd32) {
            _0x801da0[_0xc7b761(0x1a2)] = _0x27bd32;
            let _0x542778 = this[_0xc7b761(0x18e)][_0xc7b761(0x10f)];
            _0x542778 && (_0x542778 = _0x542778[_0xc7b761(0x18f)](/body\s*\{/g, '[data-gjs-type="wrapper"]{'));
            if (this[_0xc7b761(0x18b)]) {
                let _0x489dc0 = this[_0xc7b761(0x143)]['block_style'];
                _0x542778 = _0x542778 + '\x0a' + _0x489dc0;
            }
            _0x801da0[_0xc7b761(0x137)] = _0x542778, _0x801da0[_0xc7b761(0x150)] = this[_0xc7b761(0x18e)]['dashboard_js'];
            if (this['dashboard_data'][_0xc7b761(0x17a)]) {
                let _0x125a0c = this[_0xc7b761(0x18e)]['style_urls'] || [];
                _0x125a0c[_0xc7b761(0x158)](async _0x45ac3c => {
                    await this['load_css'](_0x45ac3c);
                });
            }
            if (this[_0xc7b761(0x18e)][_0xc7b761(0x11e)]) {
                let _0x4142eb = this[_0xc7b761(0x18e)]['js_urls'] || [];
                _0x4142eb[_0xc7b761(0x158)](async _0x77817c => {
                    await this['load_js'](_0x77817c);
                });
            }
        } else
            _0x801da0[_0xc7b761(0x1a2)] = this[_0xc7b761(0x17d)]();
        this[_0xc7b761(0x1aa)] = grapesjs[_0xc7b761(0x1e3)](_0x801da0), this[_0xc7b761(0x1aa)]['on']('command:run:before:tlb-move', _0x229b92 => {
            const _0x1c5647 = _0xc7b761;
            _0x229b92[_0x1c5647(0x1b0)][_0x1c5647(0x1e8)] = this[_0x1c5647(0x1aa)][_0x1c5647(0x159)][_0x1c5647(0x1ef)]('preview');
        }), editor['on']('component:drag:start', _0x3fbc5b => {
            const _0x537f80 = _0xc7b761, _0x45e64e = _0x3fbc5b?.[_0x537f80(0x1b7)], _0x420aae = _0x45e64e?.[_0x537f80(0x1d1)]?.['el'];
            _0x420aae && _0x420aae['classList'][_0x537f80(0x1f3)]('no-transition');
        }), editor['on']('component:drag:end', _0x5b906b => {
            const _0x9b7e79 = _0xc7b761, _0x3cd83c = _0x5b906b?.[_0x9b7e79(0x1b7)], _0x3e6d80 = _0x3cd83c?.[_0x9b7e79(0x1d1)]?.['el'];
            _0x3e6d80 && setTimeout(() => {
                const _0x49c339 = _0x9b7e79;
                _0x3e6d80['classList'][_0x49c339(0x10e)]('no-transition');
            }, 0x0);
        }), editor['on']('component:resize:start', ({el: _0x4560cb}) => {
            const _0x3694d3 = _0xc7b761;
            _0x4560cb && _0x4560cb[_0x3694d3(0x151)]['add']('no-transition');
        }), editor['on']('component:resize:end', ({el: _0x17f346}) => {
            _0x17f346 && setTimeout(() => {
                const _0x3fc6ca = a0_0x3757;
                _0x17f346['classList'][_0x3fc6ca(0x10e)]('no-transition');
            }, 0x0);
        }), this['editor'][_0xc7b761(0x178)][_0xc7b761(0x1ab)]('views', {
            'id': 'theme-builder',
            'className': 'fa fa-adjust',
            'command': 'open-theme-builder',
            'attributes': { 'title': _t('Theme') }
        }), this[_0xc7b761(0x1aa)][_0xc7b761(0x196)][_0xc7b761(0x177)]({
            'en': {
                'styleManager': {
                    'properties': {
                        'background-repeat': _t('Repeat'),
                        'background-position': _t('Position'),
                        'background-attachment': _t('Attachment'),
                        'background-size': _t('Size')
                    }
                }
            }
        }), this['mode'] == 'view' ? this[_0xc7b761(0x1c8)]() : (FormTrait(this[_0xc7b761(0x1aa)], { 'dashboard': this }), OptionTrait(this['editor'], { 'dashboard': this }), this['_bind_editor_events'](), this[_0xc7b761(0x1b1)]()), this[_0xc7b761(0x1aa)][_0xc7b761(0x1f0)](() => {
            const _0xa6c8d1 = _0xc7b761;
            this[_0xa6c8d1(0x140)] == 'view' && setTimeout(() => {
                const _0x41b77b = _0xa6c8d1;
                this[_0x41b77b(0x1aa)]['runCommand']('preview');
            }, 0x0), this[_0xa6c8d1(0x1d9)]();
        });
    }
    [a0_0x2ad0df(0x1bb)]() {
        const _0x1c0524 = a0_0x2ad0df;
        let _0x1d157c = [];
        _0x1d157c[_0x1c0524(0x185)]('grapesjs-blocks-bootstrap-5'), _0x1d157c['push']('grapesjs-style-gradient'), _0x1d157c['push']('grapesjs-style-bg'), _0x1d157c[_0x1c0524(0x185)]('grapesjs-style-filter'), _0x1d157c[_0x1c0524(0x185)]('grapesjs-tabs'), _0x1d157c[_0x1c0524(0x185)]('grapesjs-style-border-image');
        this[_0x1c0524(0x140)] != 'view' && _0x1d157c[_0x1c0524(0x185)](editor_preset);
        let _0x36347c = BlockRegistry[_0x1c0524(0x138)]();
        for (var _0x345400 = 0x0; _0x345400 < _0x36347c[_0x1c0524(0x1c5)]; _0x345400++) {
            _0x1d157c[_0x1c0524(0x185)](_0x36347c[_0x345400]);
        }
        return _0x1d157c;
    }
    [a0_0x2ad0df(0x1d4)]() {
        const _0x313822 = a0_0x2ad0df;
        let _0x4c4290 = this, _0x396127 = {
                'container': this[_0x313822(0x170)]['el'],
                'height': 'auto',
                'noticeOnUnload': 0x0,
                'fromElement': ![],
                'editor_mode': this[_0x313822(0x140)],
                'style': { 'overflow': 'auto' },
                'allowScripts': ![],
                'jsInHtml': ![],
                'dashboard': this,
                'env': this[_0x313822(0x1db)],
                'log': 'debug',
                'storageManager': {
                    'autoload': ![],
                    'autosave': ![]
                },
                'styleManager': {
                    'sectors': [
                        {
                            'name': _t('General'),
                            'open': ![],
                            'properties': [
                                'display',
                                'z-index',
                                'float',
                                'position',
                                'top',
                                'right',
                                'left',
                                'bottom'
                            ]
                        },
                        {
                            'name': _t('Flex'),
                            'open': ![],
                            'properties': [
                                'flex-direction',
                                'flex-wrap',
                                'justify-content',
                                'align-items',
                                'align-content',
                                'order',
                                'flex-basis',
                                'flex-grow',
                                'flex-shrink',
                                'align-self'
                            ]
                        },
                        {
                            'name': _t('Dimension'),
                            'open': ![],
                            'properties': [
                                'width',
                                'height',
                                'max-width',
                                'min-height',
                                'margin',
                                'padding'
                            ]
                        },
                        {
                            'name': _t('Typography'),
                            'open': ![],
                            'properties': [
                                'font-family',
                                'font-size',
                                'font-weight',
                                'letter-spacing',
                                'color',
                                'line-height',
                                'text-align',
                                'text-shadow'
                            ]
                        },
                        {
                            'name': _t('Decorations'),
                            'open': ![],
                            'properties': [
                                'background-color',
                                'border-radius',
                                'border',
                                'box-shadow',
                                'background',
                                'border-image'
                            ]
                        },
                        {
                            'name': _t('Extra'),
                            'open': ![],
                            'properties': [
                                'opacity',
                                'transition',
                                'transform'
                            ]
                        },
                        {
                            'name': _t('Animation'),
                            'open': ![],
                            'buildProps': ['animation']
                        }
                    ]
                },
                'panels': {
                    'defaults': [
                        {
                            'id': 'options',
                            'appendTo': '.' + this[_0x313822(0x109)] + _0x313822(0x1b4),
                            'buttons': [
                                {
                                    'active': !![],
                                    'id': swv,
                                    'className': 'fa fa-square-o',
                                    'command': 'core:component-outline',
                                    'context': swv,
                                    'attributes': { 'title': 'View components' }
                                },
                                {
                                    'id': prv,
                                    'className': 'fa fa-eye',
                                    'command': prv,
                                    'context': prv,
                                    'attributes': { 'title': 'Preview' }
                                },
                                {
                                    'id': ful,
                                    'className': 'fa fa-arrows-alt',
                                    'command': ful,
                                    'context': ful,
                                    'attributes': { 'title': 'Fullscreen' }
                                }
                            ]
                        },
                        {
                            'id': 'views-container',
                            'appendTo': '.' + this[_0x313822(0x109)] + _0x313822(0x12e)
                        },
                        {
                            'id': 'devices-c',
                            'appendTo': '.' + this[_0x313822(0x109)] + _0x313822(0x11b)
                        },
                        {
                            'id': 'views',
                            'appendTo': '.' + this[_0x313822(0x109)] + _0x313822(0x1f5),
                            'buttons': [
                                {
                                    'id': obl,
                                    'className': 'fa fa-th-large',
                                    'command': obl,
                                    'togglable': ![],
                                    'attributes': { 'title': 'Open Blocks' }
                                },
                                {
                                    'id': osm,
                                    'className': 'fa fa-paint-brush',
                                    'command': osm,
                                    'active': !![],
                                    'togglable': ![],
                                    'attributes': { 'title': 'Open Style Manager' }
                                },
                                {
                                    'id': otm,
                                    'className': 'fa fa-cog',
                                    'command': otm,
                                    'togglable': ![],
                                    'attributes': { 'title': 'Settings' }
                                },
                                {
                                    'id': ola,
                                    'className': 'fa fa-bars',
                                    'command': ola,
                                    'togglable': ![],
                                    'attributes': { 'title': 'Open Layer Manager' }
                                }
                            ]
                        }
                    ]
                },
                'assetManager': {
                    'custom': {
                        'open'(_0x2af765) {
                            const _0x9c1cd7 = _0x313822;
                            _0x4c4290[_0x9c1cd7(0x183)](SelectCreateDialog, {
                                'title': _t('Choose Image'),
                                'noCreate': ![],
                                'multiSelect': ![],
                                'resModel': 'ylhc_dashboard.assets',
                                'context': {
                                    'view_mode': 'kanban',
                                    'modal_style': 'max-width: 90%',
                                    'show_search_panel': !![],
                                    'expand': 0x1,
                                    'dropzone_panel': 'assets_dropzone_panel'
                                },
                                'onSelected': async _0x194080 => {
                                    const _0x4fe699 = _0x9c1cd7;
                                    let _0x212258 = _0x194080[0x0], _0x43e059 = await _0x4c4290[_0x4fe699(0x12c)][_0x4fe699(0x1ee)]('ylhc_dashboard.assets', 'get_asset_data', [_0x212258]);
                                    _0x2af765['select'] && _0x2af765[_0x4fe699(0x1a8)](_0x43e059, !![]);
                                }
                            }, {
                                'onClose': () => {
                                    const _0x23de1b = _0x9c1cd7;
                                    _0x2af765[_0x23de1b(0x18d)]();
                                }
                            });
                        },
                        'close'(_0x29b7e7) {
                            const _0x5f8237 = _0x313822;
                            _0x4c4290['action'][_0x5f8237(0x1c9)]({ 'type': 'ir.actions.act_window_close' });
                        }
                    }
                }
            }, _0x4d3775 = this[_0x313822(0x18e)][_0x313822(0x1be)];
        return _0x4d3775 && _0x4d3775 != 'normal' && (_0x396127['dragMode'] = _0x4d3775), _0x396127;
    }
    get [a0_0x2ad0df(0x16f)]() {
        const _0x3d719f = a0_0x2ad0df;
        if (this[_0x3d719f(0x18e)][_0x3d719f(0x1d3)] == 'custom')
            return '';
        return _0x3d719f(0x18c) + this[_0x3d719f(0x18e)][_0x3d719f(0x125)] + _0x3d719f(0x136) + this['dashboard_data'][_0x3d719f(0x1f1)] + 'px;\x20margin:\x200\x20auto;';
    }
    [a0_0x2ad0df(0x15d)]() {
        const _0x5eb634 = a0_0x2ad0df;
        return this[_0x5eb634(0x140)];
    }
    ['set_cavas_preview']() {
        const _0x1cb3dd = a0_0x2ad0df;
        this[_0x1cb3dd(0x1c4)]['el'][_0x1cb3dd(0x151)][_0x1cb3dd(0x1f3)]('ylhc-view-mode'), this[_0x1cb3dd(0x1c4)]['el']['classList'][_0x1cb3dd(0x1f3)]('ylhc-preview');
    }
    ['get_dashboard_id']() {
        const _0xd6283c = a0_0x2ad0df;
        return this[_0xd6283c(0x1b3)];
    }
    [a0_0x2ad0df(0x1cb)]() {
        const _0x4d3cf3 = a0_0x2ad0df;
        return this[_0x4d3cf3(0x1aa)] && this[_0x4d3cf3(0x123)];
    }
    [a0_0x2ad0df(0x1d5)](_0x1e382c) {
        const _0x231661 = a0_0x2ad0df;
        let _0xc6366d = _0x1e382c['model'], _0x330314 = _0x1e382c[_0x231661(0x152)], _0x925ad5 = _0x1e382c[_0x231661(0x116)] || [], _0x4d0ed1 = _0x1e382c[_0x231661(0x16e)] || {}, _0x59875a = _0x1e382c['domain'] || [];
        _0x1e382c[_0x231661(0x117)] && (_0x4d0ed1['domain'] = _0x59875a, delete _0x1e382c['domain']);
        let _0x51eb73 = _0x1e382c[_0x231661(0x1b9)] || {};
        return _0x1e382c[_0x231661(0x1b9)] && (_0x4d0ed1['context'] = _0x51eb73, delete _0x1e382c['context']), (!_0xc6366d || !_0x330314) && raise('model and method is required'), this[_0x231661(0x12c)][_0x231661(0x1ee)](_0xc6366d, _0x330314, _0x925ad5, _0x4d0ed1);
    }
    async [a0_0x2ad0df(0x1d9)]() {
        const _0xe7e6da = a0_0x2ad0df;
        let _0x5425bc = this[_0xe7e6da(0x18e)]['custom_css'];
        this[_0xe7e6da(0x14a)](_0x5425bc), this[_0xe7e6da(0x123)] = !![], this[_0xe7e6da(0x18e)][_0xe7e6da(0x184)] && !this['dashboard_data'][_0xe7e6da(0x1ea)] && !this[_0xe7e6da(0x18e)][_0xe7e6da(0x111)] && this[_0xe7e6da(0x1db)][_0xe7e6da(0x121)][_0xe7e6da(0x13c)]('ylhc_dashboard.init_config', this[_0xe7e6da(0x1b3)]), await this[_0xe7e6da(0x141)](), this[_0xe7e6da(0x1db)]['bus']['trigger']('ylhc_dashboard.editor_ready', this[_0xe7e6da(0x1b3)]);
    }
    ['_bind_editor_events']() {
        const _0x16f926 = a0_0x2ad0df;
        this[_0x16f926(0x1aa)]['on']('canvas:drop', this[_0x16f926(0x14b)][_0x16f926(0x194)](this)), this[_0x16f926(0x1aa)]['on']('component:remove:before', this['_on_component_remove'][_0x16f926(0x194)](this)), this['editor']['on']('ylhc_dashboard.config_ready', this['_on_config_ready']['bind'](this)), this[_0x16f926(0x1aa)]['on']('selectorManager:select_class', this[_0x16f926(0x1e6)][_0x16f926(0x194)](this)), this[_0x16f926(0x1aa)]['on']('preview.start', () => {
            const _0x17e9c1 = _0x16f926;
            this[_0x17e9c1(0x1c4)]['el'][_0x17e9c1(0x151)]['add']('ylhc-preview'), this[_0x17e9c1(0x140)] = 'view';
        }), this[_0x16f926(0x1aa)]['on']('preview.stop', () => {
            const _0x430135 = _0x16f926;
            this[_0x430135(0x1c4)]['el'][_0x430135(0x151)][_0x430135(0x10e)]('ylhc-preview'), this[_0x430135(0x140)] = 'edit';
        });
    }
    [a0_0x2ad0df(0x1dd)]() {
        const _0x47c257 = a0_0x2ad0df;
        if (!this[_0x47c257(0x1aa)])
            return;
        this[_0x47c257(0x1aa)][_0x47c257(0x148)]('canvas:drop'), this['editor'][_0x47c257(0x148)]('component:remove:before'), this['editor'][_0x47c257(0x148)]('ylhc_dashboard.config_ready'), this[_0x47c257(0x1aa)]['off']('selectorManager:select_class'), this[_0x47c257(0x1aa)]['off']('preview.start'), this['editor'][_0x47c257(0x148)]('preview.stop');
    }
    ['is_all_depend_config_ready'](_0x4c33c6) {
        const _0x2bbd8d = a0_0x2ad0df;
        for (let _0x525839 of _0x4c33c6) {
            if (!(_0x525839 in this[_0x2bbd8d(0x17b)]))
                return ![];
        }
        return !![];
    }
    [a0_0x2ad0df(0x122)](_0x331a9a) {
        const _0x52cf6d = a0_0x2ad0df;
        let _0x4ca2eb = _0x331a9a['get']('attributes'), _0x382849 = _0x4ca2eb['config_id'];
        if (_0x382849) {
            _0x382849 = parseInt(_0x382849);
            if (_0x382849 in this['ready_configs'])
                return;
            this['ready_configs'][_0x382849] = _0x331a9a, this[_0x52cf6d(0x1db)][_0x52cf6d(0x121)][_0x52cf6d(0x13c)]('ylhc_dashboard.config_ready', this[_0x52cf6d(0x1b3)], _0x382849);
        }
    }
    [a0_0x2ad0df(0x1e6)]() {
        this['addDialog'](SelectCreateDialog, {
            'title': _t('Select or Create Class'),
            'noCreate': ![],
            'multiSelect': ![],
            'resModel': 'ylhc_dashboard.classes',
            'context': {
                'view_mode': 'kanban',
                'modal_style': 'max-width: 90%',
                'show_search_panel': !![],
                'expand': 0x1
            },
            'onSelected': async _0x405097 => {
                const _0xc3e8d7 = a0_0x3757;
                let _0xab1515 = _0x405097[0x0], _0x376d17 = await this['orm'][_0xc3e8d7(0x190)]('ylhc_dashboard.classes', [[
                            'id',
                            '=',
                            _0xab1515
                        ]], ['name']);
                if (_0x376d17 && _0x376d17['length'] > 0x0) {
                    let _0xbc43e0 = _0x376d17[0x0];
                    await this[_0xc3e8d7(0x144)]([_0xbc43e0['id']]);
                    if (_0xbc43e0[_0xc3e8d7(0x14e)]) {
                        let _0x56b59d = _0xbc43e0[_0xc3e8d7(0x14e)][_0xc3e8d7(0x13a)](' ');
                        for (let _0x4ebf64 of _0x56b59d) {
                            this[_0xc3e8d7(0x1aa)]['SelectorManager'][_0xc3e8d7(0x1c6)]('' + _0x4ebf64), this[_0xc3e8d7(0x128)] && this[_0xc3e8d7(0x128)][_0xc3e8d7(0x118)][_0xc3e8d7(0x1c6)]('' + _0x4ebf64);
                        }
                    }
                }
            }
        }, {
            'onClose': () => {
            }
        });
    }
    async [a0_0x2ad0df(0x191)](_0x1d79e3) {
        const _0x2bc282 = a0_0x2ad0df;
        if (this['drilling'])
            return;
        let _0x9eb1cf = _0x1d79e3[_0x2bc282(0x16d)]('attributes');
        if (!_0x9eb1cf)
            return;
        let _0x22ec44 = parseInt(_0x9eb1cf['config_id']), _0xc99236 = [_0x22ec44], _0x398867 = _0x1d79e3['get']('components') || [], _0x2cb085 = function (_0x2e3c2c) {
                const _0x329478 = _0x2bc282;
                _0x2e3c2c[_0x329478(0x158)](function (_0x136521) {
                    const _0x331b71 = _0x329478;
                    let _0x2937dd = _0x136521[_0x331b71(0x16d)]('attributes');
                    if (_0x2937dd) {
                        let _0x5f0a47 = _0x2937dd['config_id'];
                        _0x5f0a47 && (_0x5f0a47 = parseInt(_0x5f0a47), _0xc99236[_0x331b71(0x185)](_0x5f0a47));
                    }
                    let _0x3ac0c6 = _0x136521[_0x331b71(0x16d)]('components');
                    _0x3ac0c6 && _0x2cb085(_0x3ac0c6);
                });
            };
        _0x2cb085(_0x398867), _0x22ec44 && this[_0x2bc282(0x12c)][_0x2bc282(0x1ee)]('ylhc_dashboard.any_config', 'unlink', [_0xc99236]);
    }
    [a0_0x2ad0df(0x130)](_0x3fb217) {
        const _0x51d150 = a0_0x2ad0df;
        return this[_0x51d150(0x1ad)][_0x3fb217];
    }
    async [a0_0x2ad0df(0x14b)](_0x437af6, _0x48eaea) {
        const _0x556b16 = a0_0x2ad0df;
        let _0x251233 = [];
        Array['isArray'](_0x48eaea) ? _0x251233[_0x556b16(0x185)](..._0x48eaea) : _0x251233['push'](_0x48eaea);
        for (let _0x521399 of _0x251233) {
            if (_0x521399['get']('type') === 'html_block')
                return this[_0x556b16(0x181)](_0x521399);
            let _0xf85f2 = _0x521399['get']('config_model');
            if (_0x521399[_0x556b16(0x16d)]('has_config')) {
                let _0x11047b = _0x521399[_0x556b16(0x16d)]('type'), _0x50d79c = _0x521399[_0x556b16(0x16d)]('attributes')['template'];
                !_0x50d79c && (_0x50d79c = this[_0x556b16(0x1ad)][_0x11047b] || _0x521399[_0x556b16(0x16d)]('default_template'));
                let _0x4492b1 = _0x521399['toHTML']();
                _0x4492b1 = _0x4492b1[_0x556b16(0x18f)](/\s+id="[^"]*"/g, '');
                let _0x4ebc19 = await this['orm']['call']('ylhc_dashboard.any_config', 'create_config', [
                    this[_0x556b16(0x1b3)],
                    _0xf85f2,
                    {
                        'default_template': _0x50d79c,
                        'block_category': _0x521399[_0x556b16(0x16d)]('block_category'),
                        'auto_load_config': _0x521399[_0x556b16(0x16d)]('auto_load_config'),
                        'load_config_async': _0x521399[_0x556b16(0x16d)]('load_config_async'),
                        'fetch_data': _0x521399[_0x556b16(0x16d)]('fetch_data'),
                        'content': _0x4492b1,
                        'traits': _0x521399[_0x556b16(0x16d)]('traits')
                    }
                ]);
                _0x521399[_0x556b16(0x15c)]({
                    'config_id': _0x4ebc19[_0x556b16(0x16a)],
                    'form_trait_id': _0x4ebc19['form_trait_id']
                }), _0x4ebc19['form_trait_id'] && (this[_0x556b16(0x16c)](_0x4ebc19[_0x556b16(0x16a)], _0x4ebc19[_0x556b16(0x147)]), _0x521399[_0x556b16(0x195)]('form_trait', _0x4ebc19[_0x556b16(0x147)])), this[_0x556b16(0x149)](_0x4ebc19[_0x556b16(0x16a)], _0x4ebc19), this[_0x556b16(0x17e)](this['editor'], ![]);
            }
        }
    }
    ['choose_html_block'](_0x47b451) {
        const _0x2d0cbb = a0_0x2ad0df;
        this[_0x2d0cbb(0x183)](SelectCreateDialog, {
            'title': _t('Select Html Block'),
            'noCreate': ![],
            'multiSelect': ![],
            'resModel': 'ylhc_dashboard_base.html_block',
            'context': {
                'view_mode': 'kanban',
                'modal_style': 'max-width: 90%',
                'show_search_panel': !![],
                'expand': 0x1
            },
            'onSelected': async _0x477bcb => {
                const _0x2f7d6d = _0x2d0cbb;
                let _0x534741 = _0x477bcb[0x0], _0x1950ce = await this[_0x2f7d6d(0x12c)][_0x2f7d6d(0x190)]('ylhc_dashboard_base.html_block', [[
                            'id',
                            '=',
                            _0x534741
                        ]], [
                        'html_content',
                        'css_content',
                        'preview_html'
                    ]);
                if (_0x1950ce && _0x1950ce[_0x2f7d6d(0x1c5)] > 0x0) {
                    let _0x458f98 = _0x1950ce[0x0];
                    this[_0x2f7d6d(0x183)](FormViewDialog, {
                        'title': _t('Edit HTML Block'),
                        'resModel': 'ylhc_dashboard.html_block_editor_wizard',
                        'preventCreate': !![],
                        'size': 'max-width-90',
                        'context': {
                            'default_html_block_id': _0x534741,
                            'default_html_content': _0x458f98['html_content'],
                            'default_css_content': _0x458f98['css_content']
                        },
                        'onRecordSaved': async _0x27553e => {
                            const _0x3f7a61 = _0x2f7d6d;
                            let _0x4a14d0 = _0x27553e[_0x3f7a61(0x1da)][_0x3f7a61(0x1b6)], _0x598cb4 = _0x27553e[_0x3f7a61(0x1da)][_0x3f7a61(0x1de)];
                            _0x4a14d0 += '<style>' + _0x598cb4 + '</style>', _0x47b451[_0x3f7a61(0x163)](_0x4a14d0);
                        }
                    });
                }
            }
        }, {
            'onClose': () => {
            }
        });
    }
    [a0_0x2ad0df(0x187)]() {
        return this['theme_info'];
    }
    ['get_theme_data']() {
        const _0x16494c = a0_0x2ad0df;
        return this[_0x16494c(0x161)];
    }
    [a0_0x2ad0df(0x182)](_0x534ccf, _0xd22273 = ![]) {
        const _0x238faf = a0_0x2ad0df;
        this[_0x238faf(0x161)] = _0x534ccf[_0x238faf(0x161)], this[_0x238faf(0x1cf)] = _0x534ccf[_0x238faf(0x1cf)], this[_0x238faf(0x11f)] = _0x534ccf, echarts[_0x238faf(0x1a5)](this['get_theme_name'](), this[_0x238faf(0x1cf)]), !_0xd22273 && this[_0x238faf(0x1db)][_0x238faf(0x121)][_0x238faf(0x13c)]('ylhc_dashboard.dashboard_theme_changed', this[_0x238faf(0x1cf)]);
    }
    [a0_0x2ad0df(0x1ec)]() {
        const _0x179d02 = a0_0x2ad0df;
        return 'ylhc_dashboard.theme_' + this[_0x179d02(0x1b3)];
    }
    async ['save_dashboard'](_0x5492e0, _0x40f60f = !![]) {
        const _0x40a0db = a0_0x2ad0df;
        let _0x1d9335 = _0x5492e0[_0x40a0db(0x114)](!![]);
        if (!this[_0x40a0db(0x18b)]) {
            let _0xa0f9a4 = _0x5492e0['getHtml'](), _0x5350d3 = _0x5492e0['getHtml']({ 'standAlone': !![] });
            await this[_0x40a0db(0x12c)]['call']('ylhc_dashboard.dashboard', 'write', [
                this[_0x40a0db(0x1b3)],
                {
                    'dashboard_html': _0xa0f9a4,
                    'dashboard_standalone_html': _0x5350d3,
                    'dashboard_css': _0x1d9335
                }
            ]), _0x40f60f && this['notification'][_0x40a0db(0x1f3)](_t('Success'), { 'type': 'success' });
        } else {
            let _0x5c5c0c = this['rootRef']['el']['querySelector'](_0x40a0db(0x1cd) + this[_0x40a0db(0x16a)] + '\x22]'), _0x37c248 = grapesjs['$'](_0x5c5c0c)[_0x40a0db(0x1da)]('model'), _0xd009ef = _0x37c248[_0x40a0db(0x139)](), _0x35e37d = _0x5492e0['getCss']({ 'component': _0x37c248 });
            this['env']['bus'][_0x40a0db(0x13c)]('ylhc_dashboard.block_saved', {
                'dashboard_id': this[_0x40a0db(0x1b3)],
                'config_id': this[_0x40a0db(0x16a)],
                'content': _0xd009ef,
                'css': _0x35e37d
            });
        }
    }
    [a0_0x2ad0df(0x1b1)]() {
        const _0x2bf320 = a0_0x2ad0df;
        let _0x2e5e36 = this;
        const _0x5b8a05 = this[_0x2bf320(0x1aa)][_0x2bf320(0x159)];
        _0x5b8a05[_0x2bf320(0x1f3)]('save-html', _0x2f132f => {
            const _0x22bb06 = _0x2bf320;
            this[_0x22bb06(0x17e)](_0x2f132f, !![]);
        }), _0x5b8a05['add']('bind-data', _0xb94641 => {
            const _0x172380 = _0x2bf320;
            this[_0x172380(0x1f2)](_0xb94641);
        }), _0x5b8a05['add']('history-back', async _0x542e57 => {
            const _0x3e15cf = _0x2bf320;
            await this[_0x3e15cf(0x157)](), this[_0x3e15cf(0x12d)][_0x3e15cf(0x1c9)]({
                'type': 'ir.actions.act_window',
                'res_model': 'ylhc_dashboard.dashboard',
                'target': 'current',
                'views': [
                    [
                        ![],
                        'list'
                    ],
                    [
                        ![],
                        'form'
                    ]
                ]
            }, { 'clearBreadcrumbs': !![] });
        }), _0x5b8a05[_0x2bf320(0x1f3)]('view-code', _0x4893fb => {
        }), _0x5b8a05[_0x2bf320(0x1f3)]('edit_config', async (_0x4ad5d8, _0x551fb5, _0x53466e) => {
            const _0x218f65 = _0x2bf320;
            await this[_0x218f65(0x198)](_0x4ad5d8, _0x551fb5, _0x53466e);
        }), _0x5b8a05['add']('edit_sub_block', async (_0x302b63, _0x6c556b, _0x5d336f) => {
            const _0x38f922 = _0x2bf320;
            await this[_0x38f922(0x11a)](_0x302b63, _0x6c556b, _0x5d336f);
        }), _0x5b8a05['add']('edit_svg', async (_0x291e61, _0x40434b, _0x2b2351) => {
            const _0x3f7e8c = _0x2bf320;
            let _0x24056e = _0x291e61['getSelected'](), _0x373953 = _0x24056e[_0x3f7e8c(0x139)]();
            this[_0x3f7e8c(0x183)](FormViewDialog, {
                'title': _t('Edit SVG'),
                'resModel': 'ylhc_dashboard.content_editor',
                'preventCreate': !![],
                'size': 'max-width-90',
                'context': {
                    'default_content': _0x373953,
                    'form_view_ref': 'ylhc_dashboard.svg_editor_form'
                },
                'onRecordSaved': async _0x95fb0b => {
                    const _0x17169f = _0x3f7e8c;
                    let _0x3eafd3 = _0x95fb0b['data'][_0x17169f(0x1ae)], _0x14344d = _0x24056e[_0x17169f(0x146)](), _0x43bfc1 = _0x24056e[_0x17169f(0x1e0)]();
                    _0x24056e['remove'](), _0x14344d[_0x17169f(0x163)](_0x3eafd3, { 'at': _0x43bfc1 });
                }
            });
        }), _0x5b8a05[_0x2bf320(0x1f3)]('drill_down', async (_0x15fc35, _0x2c1f21, _0x1174e1) => {
            const _0x4a3511 = _0x2bf320;
            let _0x54b9ad = _0x15fc35[_0x4a3511(0x129)](), _0x4f3eea = _0x54b9ad[_0x4a3511(0x16d)]('attributes')['config_id'];
            _0x4f3eea = parseInt(_0x4f3eea);
            let _0x2bd768 = _0x54b9ad[_0x4a3511(0x16d)]('config_model'), _0x4d778e = _0x54b9ad[_0x4a3511(0x16d)]('config_form_res_id'), _0x537246 = _0x54b9ad[_0x4a3511(0x16d)]('config');
            if (!_0x537246) {
                this[_0x4a3511(0x174)]['add'](_t('No config found'), { 'type': 'danger' });
                return;
            }
            let _0x306fe2 = _0x537246[_0x4a3511(0x10a)]();
            if (!_0x306fe2) {
                this['notification'][_0x4a3511(0x1f3)](_t('No data source found'), { 'type': 'danger' });
                return;
            }
            if (!_0x306fe2[_0x4a3511(0x12f)]()) {
                this[_0x4a3511(0x174)][_0x4a3511(0x1f3)](_t('Data source is not valid, please config the origin datasource first!'), { 'type': 'danger' });
                return;
            }
            let _0x29717e = _0x306fe2['get_categories']();
            if (!_0x29717e || _0x29717e['length'] == 0x0) {
                this['notification']['add'](_t('No category found'), { 'type': 'danger' });
                return;
            }
            let _0x2b0d75 = _0x29717e[0x0], _0x18e8dc = await this[_0x4a3511(0x12c)]['call']('ylhc_dashboard.any_config', 'get_drill_down_config', [
                    _0x4f3eea,
                    {
                        'config_form_res_id': _0x4d778e,
                        'config_model': _0x2bd768,
                        'config_id': _0x4f3eea,
                        'dialog_size': 'max-width-90',
                        'category_names': _0x2b0d75,
                        'theme_name': this[_0x4a3511(0x1ec)](),
                        'fullscreen': !![],
                        'inDialog': !![],
                        'dashboard_id': this['dashboard_id']
                    }
                ]);
            if (!_0x18e8dc) {
                this[_0x4a3511(0x174)][_0x4a3511(0x1f3)](_t('No drill down config'), { 'type': 'danger' });
                return;
            }
            let _0x396f22 = _0x54b9ad[_0x4a3511(0x139)]();
            _0x396f22 = _0x396f22[_0x4a3511(0x18f)](/\s+id="[^"]*"/g, ''), _0x396f22 = _0x396f22[_0x4a3511(0x18f)](/config_id="[^"]*"/g, 'config_id="' + _0x18e8dc[_0x4a3511(0x14c)] + '"'), _0x18e8dc[_0x4a3511(0x1b9)] = Object[_0x4a3511(0x179)]({}, _0x18e8dc['context'] || {}, {
                'content': _0x396f22,
                'dashboard_id': this[_0x4a3511(0x1b3)]
            }), this[_0x4a3511(0x12d)][_0x4a3511(0x1c9)](_0x18e8dc, {
                'onClose': _0x462cba => {
                    const _0x3a01b3 = _0x4a3511;
                    if (!_0x462cba || _0x462cba['special'] == !![])
                        return;
                    _0x54b9ad[_0x3a01b3(0x15c)]({ 'drill_down_config_id': _0x462cba[_0x3a01b3(0x14c)] }), _0x54b9ad[_0x3a01b3(0x1e4)]();
                }
            });
        });
    }
    async ['choose_script_type']() {
        return new Promise((_0x149c2a, _0x54f8f0) => {
            const _0x568dea = a0_0x3757;
            this[_0x568dea(0x183)](SelectCreateDialog, {
                'title': _t('Choose Script Type'),
                'noCreate': ![],
                'multiSelect': ![],
                'resModel': 'ylhc_dashboard.script_type',
                'context': {
                    'view_mode': 'kanban',
                    'modal_style': 'max-width: 90%'
                },
                'onSelected': _0x24534c => {
                    const _0x38fa6e = _0x568dea;
                    _0x24534c && _0x24534c[_0x38fa6e(0x1c5)] > 0x0 ? _0x149c2a(_0x24534c[0x0]) : _0x54f8f0(new Error('No script type selected'));
                }
            }, {
                'onClose': () => {
                    _0x54f8f0(new Error('Dialog closed'));
                }
            });
        });
    }
    [a0_0x2ad0df(0x149)](_0x3ee828, _0x548da1) {
        const _0x3ac76f = a0_0x2ad0df;
        this[_0x3ac76f(0x188)][_0x3ee828] = _0x548da1;
    }
    [a0_0x2ad0df(0x1a9)](_0x34705c) {
        const _0x175b14 = a0_0x2ad0df;
        return this[_0x175b14(0x188)][_0x34705c];
    }
    async ['bind_data'](_0x104566) {
        const _0x207252 = a0_0x2ad0df;
        let _0x523181 = _0x104566['getSelected'](), _0x25e5a2 = _0x523181[_0x207252(0x16d)]('attributes')['config_id'];
        _0x25e5a2 = parseInt(_0x25e5a2);
        let _0x408258 = 'ylhc_dashboard.config';
        if (!_0x25e5a2) {
            let _0x2afc44 = await this['orm'][_0x207252(0x1ee)]('ylhc_dashboard.any_config', 'create_config', [
                this[_0x207252(0x1b3)],
                _0x408258,
                {
                    'auto_load_config': _0x523181[_0x207252(0x16d)]('auto_load_config'),
                    'load_config_async': ![],
                    'fetch_data': !![]
                }
            ]);
            _0x523181[_0x207252(0x15c)]({ 'config_id': _0x2afc44[_0x207252(0x16a)] }), _0x25e5a2 = _0x2afc44[_0x207252(0x16a)], this['cache_config'](_0x2afc44[_0x207252(0x16a)], _0x2afc44);
        }
        let _0x3af270 = this['config_cahce'][_0x25e5a2];
        if (!_0x3af270) {
            this['notification'][_0x207252(0x1f3)](_t('No config found'), { 'type': 'danger' });
            return;
        }
        let _0x21e015 = _0x3af270['ref_config_id'], _0x550f8d = _0x523181[_0x207252(0x139)]();
        _0x550f8d = _0x207252(0x1b5) + _0x550f8d + _0x207252(0x135), _0x550f8d = _0x550f8d[_0x207252(0x18f)](/\s+id="[^"]*"/g, '');
        if (!/class=["'][^"']*\bscript_block\b[^"']*["']/[_0x207252(0x164)](_0x550f8d)) {
            let _0x4ffa2c = _0x550f8d[_0x207252(0x126)](/class=["'][^"']*/);
            _0x4ffa2c ? _0x550f8d = _0x550f8d[_0x207252(0x18f)](_0x4ffa2c[0x0], _0x4ffa2c[0x0] + ' script_block') : _0x550f8d = _0x550f8d[_0x207252(0x18f)](/<[^>]+>/, _0x4afd90 => {
                return _0x4afd90['replace'](/^</, '<div class="script_block">');
            });
        }
        _0x550f8d = _0x550f8d[_0x207252(0x18f)](/data-gjs-type="[^"]*"/g, '');
        let _0x120f97 = _0x104566[_0x207252(0x114)](!![]);
        _0x550f8d = _0x550f8d + '\x0a<style>' + _0x120f97 + _0x207252(0x14f), this['addDialog'](FormViewDialog, {
            'title': _t('Edit Config'),
            'resModel': _0x408258,
            'resId': _0x25e5a2,
            'preventCreate': !![],
            'modal_style': 'max-width: 90%',
            'size': 'max-width-90',
            'context': {
                'dialog_size': 'max-width-90',
                'form_view_ref': 'ylhc_dashboard.config_form_bind_data',
                'content': _0x550f8d,
                'fullscreen': !![],
                'inDialog': !![],
                'config_id': _0x21e015,
                'any_config_id': _0x25e5a2,
                'dashboard_id': this['dashboard_id']
            },
            'onRecordSaved': async _0x1f6e0f => {
                const _0x8c2f08 = _0x207252;
                _0x523181[_0x8c2f08(0x160)](_0x550f8d);
                let _0x42cb85 = _0x1f6e0f['data']['link_to_config_id'];
                if (_0x42cb85) {
                    let _0x266892 = _0x266892[0x0];
                    this['env'][_0x8c2f08(0x121)][_0x8c2f08(0x13c)]('ylhc_dashboard.reload_config', _0x266892);
                }
            }
        });
    }
    async [a0_0x2ad0df(0x198)](_0x2eef24, _0xd34228, _0x2c5827) {
        const _0xc1ba0c = a0_0x2ad0df;
        let _0x139584 = _0x2eef24[_0xc1ba0c(0x129)](), _0x110b0c = _0x139584[_0xc1ba0c(0x16d)]('attributes')['config_id'];
        _0x110b0c = parseInt(_0x110b0c);
        let _0x331cff = _0x110b0c, _0x1d2325 = _0x139584[_0xc1ba0c(0x16d)]('config_model'), _0x5377a0 = _0x139584[_0xc1ba0c(0x16d)]('config_form_res_id');
        if (!_0x110b0c) {
            let _0x32ce43 = _0x139584[_0xc1ba0c(0x139)]();
            _0x32ce43 = _0x32ce43[_0xc1ba0c(0x18f)](/\s+id="[^"]*"/g, '');
            let _0x184337 = await this[_0xc1ba0c(0x12c)][_0xc1ba0c(0x1ee)]('ylhc_dashboard.any_config', 'create_config', [
                this['dashboard_id'],
                _0x1d2325,
                {
                    'default_template': _0x139584['get']('default_template'),
                    'block_category': _0x139584['get']('block_category'),
                    'auto_load_config': _0x139584[_0xc1ba0c(0x16d)]('auto_load_config'),
                    'load_config_async': _0x139584['get']('load_config_async'),
                    'content': _0x139584[_0xc1ba0c(0x16d)]('content')
                }
            ]);
            _0x139584[_0xc1ba0c(0x15c)]({ 'config_id': _0x184337[_0xc1ba0c(0x16a)] }), _0x110b0c = _0x184337['ref_config_id'];
        } else {
            let _0x1a9b92 = _0x139584['get']('config') || this['config_cahce'][_0x110b0c];
            if (!_0x1a9b92) {
                this[_0xc1ba0c(0x174)][_0xc1ba0c(0x1f3)](_t('Can not find the config'), { 'type': 'danger' });
                return;
            }
            _0x110b0c = _0x1a9b92['config_id'] || _0x1a9b92['id'];
        }
        let _0x156f2a = _0x139584[_0xc1ba0c(0x139)]();
        _0x156f2a = _0x156f2a[_0xc1ba0c(0x18f)](/\s+id="[^"]*"/g, '');
        let _0x43215a = _0x2eef24[_0xc1ba0c(0x114)]({ 'component': _0x139584 });
        _0x156f2a = '' + _0x156f2a, this['addDialog'](FormViewDialog, {
            'title': _t('Edit Config'),
            'resModel': _0x1d2325,
            'resId': _0x110b0c,
            'preventCreate': !![],
            'modal_style': 'max-width: 90%',
            'size': 'max-width-90',
            'context': {
                'dialog_size': 'max-width-90',
                'form_view_ref': _0x5377a0,
                'content': _0x156f2a,
                'styles': _0x43215a,
                'theme_name': this[_0xc1ba0c(0x1ec)](),
                'fullscreen': !![],
                'inDialog': !![],
                'config_id': _0x110b0c,
                'any_config_id': _0x331cff,
                'dashboard_id': this['dashboard_id']
            },
            'onRecordSaved': async _0x1d979d => {
                const _0x588394 = _0xc1ba0c;
                let _0x3ebf9f = _0x139584[_0x588394(0x1d1)];
                _0x3ebf9f && _0x139584[_0x588394(0x1e4)](!![]);
                let _0xff5b67 = _0x1d979d['data'][_0x588394(0x13f)];
                if (_0xff5b67) {
                    let _0x4d6970 = _0x4d6970[0x0];
                    this[_0x588394(0x1db)][_0x588394(0x121)]['trigger']('ylhc_dashboard.reload_config', _0x4d6970);
                }
            }
        });
    }
    async [a0_0x2ad0df(0x11a)](_0x5ed99f, _0x50bd2a, _0x6eb500) {
        const _0x14dc90 = a0_0x2ad0df;
        let _0x527eac = _0x5ed99f['getSelected'](), _0x843033 = _0x527eac['get']('attributes')['config_id'];
        _0x843033 = parseInt(_0x843033);
        if (!_0x843033) {
            this[_0x14dc90(0x174)][_0x14dc90(0x1f3)](_t('No config found for sub block'), { 'type': 'danger' });
            return;
        }
        let _0x3dd30b = _0x527eac[_0x14dc90(0x16d)]('config') || this[_0x14dc90(0x188)][_0x843033];
        if (!_0x3dd30b) {
            this[_0x14dc90(0x174)][_0x14dc90(0x1f3)](_t('Can not find the config'), { 'type': 'danger' });
            return;
        }
        _0x843033 = _0x3dd30b[_0x14dc90(0x16a)] || _0x3dd30b['id'];
        let _0x15275a = _0x527eac[_0x14dc90(0x139)](), _0x5244b4 = _0x5ed99f[_0x14dc90(0x114)]({ 'component': _0x527eac }), _0x50ea94 = window[_0x14dc90(0x1c1)], _0x8b3560 = window[_0x14dc90(0x180)];
        this[_0x14dc90(0x12d)][_0x14dc90(0x1c9)]({
            'type': 'ir.actions.client',
            'tag': 'ylhc_dashboard',
            'params': {
                'block_content': _0x15275a,
                'block_style': _0x5244b4,
                'parent_id': this[_0x14dc90(0x1b3)],
                'parent_editor': this[_0x14dc90(0x128)],
                'config_id': _0x843033,
                'mode': 'edit',
                'position_mode': 'normal'
            },
            'context': {
                'size': 'max-width-90',
                'modal_style': _0x14dc90(0x1e9) + _0x50ea94 + _0x14dc90(0x136) + _0x8b3560 + _0x14dc90(0x10c),
                'extra_classes': 'modal-fullscreen'
            },
            'target': 'new'
        });
    }
    [a0_0x2ad0df(0x14a)](_0x9dfba7) {
        const _0x240eda = a0_0x2ad0df;
        let _0x367d9a = this[_0x240eda(0x1aa)][_0x240eda(0x16b)];
        _0x367d9a[_0x240eda(0x1b8)](_0x9dfba7);
    }
    async [a0_0x2ad0df(0x144)](_0x2910a7) {
        const _0x48b522 = a0_0x2ad0df;
        let _0x22f66a = await this[_0x48b522(0x12c)][_0x48b522(0x1ee)]('ylhc_dashboard.dashboard', 'update_new_classes', [
            this[_0x48b522(0x1b3)],
            _0x2910a7
        ]);
        if (!_0x22f66a || _0x22f66a[_0x48b522(0x14d)]() == '')
            return;
        let _0xf186ac = this[_0x48b522(0x1aa)][_0x48b522(0x16b)];
        _0xf186ac['addRules'](_0x22f66a), this['parent_editor'] && this[_0x48b522(0x128)][_0x48b522(0x16b)]['addRules'](_0x22f66a);
    }
    [a0_0x2ad0df(0x1ac)]() {
        let _0x1c4ef7 = this['system_variables'];
        return _0x1c4ef7;
    }
    async [a0_0x2ad0df(0x171)]() {
        const _0x2a4ba1 = a0_0x2ad0df;
        let _0x457938 = await this[_0x2a4ba1(0x12c)][_0x2a4ba1(0x1ee)]('ylhc_dashboard.dashboard', 'load_dashboard', [this[_0x2a4ba1(0x1b3)]]);
        this[_0x2a4ba1(0x18e)] = _0x457938, this[_0x2a4ba1(0x1a7)] = _0x457938[_0x2a4ba1(0x1a7)] || {};
        let _0x1a2c29 = _0x457938['theme_info'];
        _0x1a2c29 && (_0x1a2c29 = JSON['parse'](_0x1a2c29), this[_0x2a4ba1(0x182)](_0x1a2c29, !![]));
        let _0x5131e5 = _0x457938[_0x2a4ba1(0x197)];
        this[_0x2a4ba1(0x197)] = _0x5131e5 || {}, this['config_cahce'] = _0x457938['configs'] || {}, this[_0x2a4ba1(0x147)] = _0x457938[_0x2a4ba1(0x147)] || {}, this['dashboard_data'][_0x2a4ba1(0x1dc)] && (this['default_template_cache'] = JSON[_0x2a4ba1(0x1c3)](this[_0x2a4ba1(0x18e)]['default_template_info'] || '{}'));
    }
    [a0_0x2ad0df(0x193)](_0x20436f) {
        return this['custom_props'][_0x20436f] || {};
    }
    [a0_0x2ad0df(0x16c)](_0x37de9c, _0x2178d4) {
        const _0xd6680e = a0_0x2ad0df;
        this[_0xd6680e(0x147)][_0x37de9c] = _0x2178d4;
    }
    [a0_0x2ad0df(0x165)](_0x43856a) {
        const _0x194660 = a0_0x2ad0df;
        return this[_0x194660(0x197)][_0x43856a];
    }
    ['init_action_blocks']() {
        const _0x7882af = a0_0x2ad0df;
        for (let _0x5c6e91 = 0x0; _0x5c6e91 < this[_0x7882af(0x127)][_0x7882af(0x1c5)]; _0x5c6e91++) {
            let _0x102527 = this[_0x7882af(0x127)][_0x5c6e91];
            this[_0x7882af(0x1e2)](_0x102527);
        }
    }
    [a0_0x2ad0df(0x1e2)](_0x3ce9be) {
        const _0x12ef79 = a0_0x2ad0df;
        let _0x15a010 = this[_0x12ef79(0x1aa)], _0x4364c7 = _0x3ce9be[_0x12ef79(0x18a)];
        !_0x4364c7 && (_0x4364c7 = icons[_0x12ef79(0x11c)]), _0x15a010[_0x12ef79(0x17c)][_0x12ef79(0x1f3)](_0x3ce9be[_0x12ef79(0x14e)], {
            'label': _0x3ce9be['name'],
            'render': () => {
                const _0xd85c2a = _0x12ef79;
                return _0xd85c2a(0x176) + _0x4364c7 + _0xd85c2a(0x1e1) + _t(_0x3ce9be['name']) + '</div></div>';
            },
            'category': { 'label': _0x3ce9be[_0x12ef79(0x19e)][0x1] },
            'content': () => {
                const _0x46b36e = _0x12ef79;
                var _0x42f9ef = {
                    'type': _0x46b36e(0x124),
                    'props': { 'action_info': _0x3ce9be },
                    'attributes': { 'block_id': _0x3ce9be['id'] }
                };
                return _0x42f9ef;
            },
            'select': !![]
        });
    }
    [a0_0x2ad0df(0x17f)]() {
        const _0x1c1b74 = a0_0x2ad0df;
        if (this[_0x1c1b74(0x1aa)]) {
            if (this[_0x1c1b74(0x140)] == 'edit')
                return this[_0x1c1b74(0x17e)](this[_0x1c1b74(0x1aa)], ![]);
        }
        super[_0x1c1b74(0x17f)]();
    }
    [a0_0x2ad0df(0x19a)](_0x3dfc0c) {
        const _0x18ea9a = a0_0x2ad0df;
        let _0x3e8b4c = _0x3dfc0c[_0x18ea9a(0x1da)], _0x23fc00 = _0x3e8b4c[_0x18ea9a(0x1b2)], _0x395fb0 = _0x3e8b4c['category'], _0x37ddc6 = _0x3e8b4c[_0x18ea9a(0x172)], _0xff9eec = _0x23fc00[_0x18ea9a(0x16d)]('config'), _0x494ee4 = _0xff9eec[_0x18ea9a(0x173)];
        if (_0x494ee4[_0x18ea9a(0x19c)] == 'model') {
            let _0x512a11 = _0xff9eec['get_data_source'](), _0x118c37 = _0x512a11[_0x18ea9a(0x145)]() || [];
            if (_0x118c37[_0x18ea9a(0x1c5)] == 0x0)
                return;
            let _0x3b6632 = _0x118c37[0x0], _0x35234e = _0x494ee4[_0x18ea9a(0x1b9)] || {};
            _0x35234e = evaluateExpr(_0x35234e, session[_0x18ea9a(0x12a)]);
            let _0x4ab5c0 = _0x494ee4[_0x18ea9a(0x117)] || '[]';
            _0x4ab5c0 = evaluateExpr(_0x4ab5c0, _0x35234e);
            if (_0x512a11[_0x18ea9a(0x162)]() && _0x395fb0) {
                let _0x1d33b1 = _0x512a11[_0x18ea9a(0x1d8)](_0x3b6632[_0x18ea9a(0x153)], _0x395fb0), _0x1fcb71 = _0x1d33b1['get_value']('__domain');
                if (_0x1fcb71) {
                    let _0xd57ef7 = [];
                    !Array[_0x18ea9a(0x110)](_0x1fcb71) ? _0xd57ef7 = evaluateExpr(_0x1fcb71, _0x35234e) : _0xd57ef7 = _0x1fcb71, _0x4ab5c0 = _0x4ab5c0[_0x18ea9a(0x15a)](_0xd57ef7);
                }
            } else {
                if (_0x395fb0 && _0x37ddc6) {
                    let _0x548b9d = _0x3b6632[_0x18ea9a(0x153)]['split'](':');
                    if (_0x548b9d[_0x18ea9a(0x1c5)] > 0x1) {
                        let _0x5ca858 = _0x548b9d[0x1];
                        if ([
                                'year',
                                'quarter',
                                'month',
                                'week',
                                'day'
                            ][_0x18ea9a(0x12b)](_0x5ca858)) {
                            let _0x3b3789 = _0x512a11[_0x18ea9a(0x15e)] || [], _0x5245c1 = _0x3b3789[_0x18ea9a(0x1c7)](_0x262f80 => _0x262f80[_0x3b6632[_0x18ea9a(0x153)]] == _0x3e8b4c[_0x18ea9a(0x19e)]);
                            _0x4ab5c0 = _0x4ab5c0[_0x18ea9a(0x15a)](_0x5245c1[_0x18ea9a(0x131)]);
                        } else
                            _0x4ab5c0[_0x18ea9a(0x185)]([
                                _0x3b6632[_0x18ea9a(0x15b)],
                                '=',
                                _0x395fb0
                            ]);
                    } else
                        _0x4ab5c0['push']([
                            _0x3b6632['field_name'],
                            '=',
                            _0x395fb0
                        ]);
                }
            }
            let _0x1bc784 = {
                'name': _0x494ee4[_0x18ea9a(0x13b)] || 'Chart Data',
                'type': 'ir.actions.act_window',
                'res_model': _0x494ee4['model_name'],
                'views': [
                    [
                        ![],
                        'list'
                    ],
                    [
                        ![],
                        'form'
                    ]
                ],
                'domain': _0x4ab5c0,
                'context': { 'default_group_by': _0x3b6632 }
            };
            this['action'][_0x18ea9a(0x1c9)](_0x1bc784);
        }
    }
    async [a0_0x2ad0df(0x156)](_0x1f6485) {
        const _0x13886d = a0_0x2ad0df;
        let _0x582040 = _0x1f6485[_0x13886d(0x1da)], _0x417401 = _0x582040[_0x13886d(0x16a)], _0x4ba1b3 = await this[_0x13886d(0x12c)][_0x13886d(0x1ee)]('ylhc_dashboard.any_config', 'get_config', [
                _0x417401,
                { 'fetch_data': ![] }
            ]), _0xf68efb = _0x4ba1b3['ref_config'], _0x229770 = _0x582040['model'], _0x600ddf = _0x229770[_0x13886d(0x146)](), _0x1415da = _0x229770[_0x13886d(0x1e0)]();
        this[_0x13886d(0x1ce)] = !![], _0x229770[_0x13886d(0x10e)](), this[_0x13886d(0x1ce)] = ![], _0x600ddf['append']({
            'type': _0xf68efb[_0x13886d(0x115)],
            'attributes': { 'config_id': _0x4ba1b3['id'] }
        }, { 'at': _0x1415da });
    }
    async [a0_0x2ad0df(0x1c2)](_0x4e6ae9) {
        const _0x137e1a = a0_0x2ad0df;
        let _0x46e211 = _0x4e6ae9[_0x137e1a(0x1da)], _0x1857a9 = _0x46e211[_0x137e1a(0x16a)], _0x246ec1 = await this[_0x137e1a(0x12c)][_0x137e1a(0x1ee)]('ylhc_dashboard.any_config', 'get_config', [_0x1857a9]), _0x517045 = _0x246ec1[_0x137e1a(0x19d)], _0x16b4ff = _0x46e211[_0x137e1a(0x1b2)], _0x35c9ce = _0x16b4ff[_0x137e1a(0x146)](), _0x13bdfb = _0x16b4ff[_0x137e1a(0x1e0)]();
        this['drilling'] = !![], _0x16b4ff[_0x137e1a(0x10e)](), this[_0x137e1a(0x1ce)] = ![], _0x35c9ce[_0x137e1a(0x163)]({
            'type': _0x517045[_0x137e1a(0x115)],
            'attributes': { 'config_id': _0x246ec1['id'] },
            'drill_down_context': {
                '$drill_value': _0x46e211['value'],
                '$drill_field': _0x46e211[_0x137e1a(0x19e)]
            }
        }, { 'at': _0x13bdfb });
    }
    [a0_0x2ad0df(0x166)](_0x4a3489) {
        const _0xcf38d9 = a0_0x2ad0df;
        let _0x5d2042 = _0x4a3489[_0xcf38d9(0x1da)];
        this[_0xcf38d9(0x1db)][_0xcf38d9(0x121)]['trigger']('ylhc_dashboard.linked_block_changed', _0x5d2042);
    }
    [a0_0x2ad0df(0x1d2)](_0x3228c8) {
        return loadCSS(_0x3228c8);
    }
    [a0_0x2ad0df(0x1d6)](_0x3f21d8) {
        return loadJS(_0x3f21d8);
    }
    [a0_0x2ad0df(0x168)]() {
        return session;
    }
    ['get_last_search'](_0x3b4439, _0x14a2da) {
        const _0x3f7dc9 = a0_0x2ad0df;
        if (!this['search_infos'])
            return ![];
        let _0x285a82 = this[_0x3f7dc9(0x1a7)][_0x3b4439];
        if (!_0x285a82)
            return ![];
        return _0x285a82[_0x14a2da];
    }
    [a0_0x2ad0df(0x169)](_0x5d9869) {
        const _0x1cdf0f = a0_0x2ad0df;
        if (!this['search_infos'])
            return {};
        return this[_0x1cdf0f(0x1a7)][_0x5d9869];
    }
    async ['_onButtonClick'](_0x4e3e46) {
        const _0x2eb468 = a0_0x2ad0df;
        let _0x4b40d5 = grapesjs['$'](_0x4e3e46['target']), _0x1dd5ec = _0x4b40d5[_0x2eb468(0x199)]('type');
        if (!_0x1dd5ec && _0x4e3e46[_0x2eb468(0x1b7)]['tagName'] === 'A') {
            let _0x4cc149 = _0x4b40d5[_0x2eb468(0x199)]('href');
            if (_0x4cc149 && _0x4cc149 !== '#' && !_0x4cc149['startsWith']('javascript:')) {
                _0x4e3e46[_0x2eb468(0x1ba)](), window[_0x2eb468(0x175)](_0x4cc149, _0x4b40d5[_0x2eb468(0x199)]('target') || '_blank');
                return;
            }
        }
        switch (_0x1dd5ec) {
        case 'action':
            let _0x4cd68b = _0x4b40d5[_0x2eb468(0x199)]('name');
            if (!_0x4cd68b)
                return;
            _0x4cd68b = await this['action']['loadAction'](_0x4cd68b), this[_0x2eb468(0x12d)][_0x2eb468(0x1c9)](_0x4cd68b);
            break;
        case 'object':
            let _0x59538d = _0x4b40d5[_0x2eb468(0x199)]('model') || _0x4b40d5[_0x2eb468(0x199)]('res_model'), _0x1ab665 = _0x4b40d5['attr']('name'), _0x5b197c = _0x4b40d5[_0x2eb468(0x199)]('context') || '{}';
            if (!_0x59538d || !_0x1ab665)
                return;
            _0x5b197c && (_0x5b197c = evaluateExpr(_0x5b197c, this[_0x2eb468(0x168)]()[_0x2eb468(0x12a)]));
            _0x5b197c = Object[_0x2eb468(0x179)]({ 'dashboard_id': this[_0x2eb468(0x1b3)] }, this['getSession']()[_0x2eb468(0x12a)], _0x5b197c);
            let _0x5b06bd = this['orm']['call'](_0x59538d, _0x1ab665, [], { 'context': _0x5b197c });
            this['action'][_0x2eb468(0x1c9)](_0x5b06bd);
            break;
        case 'url':
            _0x4e3e46['preventDefault']();
            let _0x48bdf1 = _0x4b40d5[_0x2eb468(0x199)]('url') || _0x4b40d5['attr']('href');
            if (!_0x48bdf1)
                return;
            let _0x3bcde0 = _0x4b40d5[_0x2eb468(0x199)]('target') || '_blank';
            this[_0x2eb468(0x12d)][_0x2eb468(0x1c9)]({
                'type': 'ir.actions.act_url',
                'url': _0x48bdf1,
                'target': _0x3bcde0
            });
            break;
        }
    }
    async [a0_0x2ad0df(0x141)](_0x4323d6) {
        const _0x137b45 = a0_0x2ad0df;
        let _0x29aa44 = _0x4323d6 ? ![] : !![], _0x4b1245 = {};
        if (!_0x29aa44) {
            let _0x45bac9 = grapesjs['$'](this['rootRef']['el'])[_0x137b45(0x1c7)]('.search_group');
            _0x45bac9[_0x137b45(0x186)]((_0x3ae52f, _0xf1599b) => {
                const _0x4aa7ab = _0x137b45;
                let _0x22d835 = grapesjs['$'](_0xf1599b), _0x410958 = _0x22d835[_0x4aa7ab(0x1da)]('model'), _0x40b28c = _0x410958['get_search_group_info']();
                _0x40b28c && (_0x4b1245[_0x40b28c[_0x4aa7ab(0x14e)]] = _0x40b28c);
            });
        } else {
            _0x4b1245 = this[_0x137b45(0x1a7)];
            for (let _0x31732c in _0x4b1245) {
                let _0x236555 = '.search_group[name="' + _0x31732c + '"]', _0x42a3d5 = grapesjs['$'](this[_0x137b45(0x1c4)]['el'])[_0x137b45(0x1c7)](_0x236555);
                _0x42a3d5['length'] == 0x0 && delete _0x4b1245[_0x31732c];
            }
        }
        await this['orm'][_0x137b45(0x1ee)]('ylhc_dashboard.dashboard', 'update_search_infos', [
            this[_0x137b45(0x1b3)],
            _0x4b1245
        ]), _0x29aa44 ? this[_0x137b45(0x1db)]['bus'][_0x137b45(0x13c)]('ylhc_dashboard.notify_item_init_search', _0x4b1245) : this[_0x137b45(0x1db)][_0x137b45(0x121)][_0x137b45(0x13c)]('ylhc_dashboard.notify_item_do_search', _0x4b1245);
    }
    [a0_0x2ad0df(0x1bf)]() {
        return ![];
    }
    ['_onTogglePanel']() {
        const _0x1fcf90 = a0_0x2ad0df;
        this[_0x1fcf90(0x119)]['collpased'] = !this['state'][_0x1fcf90(0x19b)];
    }
    [a0_0x2ad0df(0x1cc)]() {
        const _0x2a4dd4 = a0_0x2ad0df;
        delete dashboards[this[_0x2a4dd4(0x1b3)]], this[_0x2a4dd4(0x1aa)] && (this[_0x2a4dd4(0x1dd)](), this[_0x2a4dd4(0x1aa)][_0x2a4dd4(0x1a8)](), setTimeout(() => {
            const _0x3774ff = _0x2a4dd4;
            this[_0x3774ff(0x1aa)][_0x3774ff(0x1cc)]();
        }, 0x0)), this['themeBuilder'] && this[_0x2a4dd4(0x1e5)]['destroy']();
    }
    ['onWillUnmount']() {
        const _0x172266 = a0_0x2ad0df;
        this[_0x172266(0x1cc)]();
    }
    ['_onSubBlockSaved'](_0xfa4cc) {
        const _0x2e85a8 = a0_0x2ad0df;
        debugger;
        let _0x4377df = _0xfa4cc[_0x2e85a8(0x15f)], _0x53d221 = _0x4377df[_0x2e85a8(0x1b3)], _0x2f9caf = _0x4377df[_0x2e85a8(0x16a)], _0x5202af = _0x4377df[_0x2e85a8(0x1ae)], _0x67fabe = _0x4377df[_0x2e85a8(0x1d7)];
        if (_0x53d221 != this['dashboard_id'])
            return;
        let _0x5cd45d = this[_0x2e85a8(0x1c4)]['el'][_0x2e85a8(0x133)]('[config_id=\x27' + _0x2f9caf + '\x27]');
        if (_0x5cd45d) {
            let _0x331042 = grapesjs['$'](_0x5cd45d)[_0x2e85a8(0x1da)]('model');
            _0x331042[_0x2e85a8(0x160)](_0x5202af), this[_0x2e85a8(0x14a)](_0x67fabe);
        }
    }
}
;
YlhcDashboard[a0_0x2ad0df(0x192)] = 'ylhc_dashboard.dashboard', YlhcDashboard['props'] = { '*': !![] }, registry[a0_0x2ad0df(0x19e)]('actions')[a0_0x2ad0df(0x1f3)]('ylhc_dashboard', YlhcDashboard);
function a0_0x5345() {
    const _0xf3c382 = [
        'setup',
        'getCss',
        'block_category',
        'args',
        'domain',
        'SelectorManager',
        'state',
        'edit_sub_block',
        '\x20.ylhc-device-manager',
        'action_block_svg',
        'loaded_libs',
        'js_urls',
        'theme_info',
        '12NYQWYM',
        'bus',
        '_on_config_ready',
        'isEditorReady',
        'action_block',
        'page_width',
        'match',
        'action_blocks',
        'parent_editor',
        'getSelected',
        'user_context',
        'includes',
        'orm',
        'action',
        '\x20.ylhc-views-container',
        'is_valid',
        'get_default_template',
        '__domain',
        'addEventListener',
        'querySelector',
        'dashboard_html',
        '</div>',
        'px;\x20height:\x20',
        'style',
        'getAll',
        'toHTML',
        'split',
        'config_name',
        'trigger',
        'onWillUnmount',
        'plugins',
        'link_to_config_id',
        'mode',
        '_do_search',
        'tagName',
        'params',
        'updateDashbaordCss',
        'get_category_fields',
        'parent',
        'custom_props',
        'off',
        'cache_config',
        'update_custom_css',
        '_on_component_drop',
        'res_id',
        'trim',
        'name',
        '</style>',
        'scripts',
        'classList',
        'method',
        'full_name',
        'get_env',
        'ylhc_dashboard_',
        '_on_drill_up',
        'capture_dashboard',
        'forEach',
        'Commands',
        'concat',
        'field_name',
        'addAttributes',
        'get_mode',
        'datas',
        'detail',
        'replaceWith',
        'themeData',
        'has_domain_field',
        'append',
        'test',
        'get_system_variable',
        '_on_linked_actions',
        '_onGoback',
        'getSession',
        'get_last_group_search_info',
        'config_id',
        'CssComposer',
        'update_custom_props',
        'get',
        'kwargs',
        'pageStyle',
        'bodyRef',
        '_loaDashboard',
        'value',
        'raw_config',
        'notification',
        'open',
        '<div\x20class=\x22d-flex\x20flex-column\x20align-items-center\x20justify-content-center\x22><div\x20class=\x22chart-icon\x22>',
        'addMessages',
        'Panels',
        'assign',
        'style_urls',
        'ready_configs',
        'BlockManager',
        'get_default_components',
        'save_dashboard',
        'canBeRemoved',
        'innerHeight',
        'choose_html_block',
        'set_theme',
        'addDialog',
        'template_id',
        'push',
        'each',
        'get_theme_info',
        'config_cahce',
        'get_editor_mode',
        'svg_icon',
        'hasParent',
        'width:\x20',
        'close',
        'dashboard_data',
        'replace',
        'searchRead',
        '_on_component_remove',
        'template',
        'get_custom_props',
        'bind',
        'set',
        'I18n',
        'system_variables',
        'edit_config',
        'attr',
        '_on_view_chart_data',
        'collpased',
        'data_source_type_name',
        'ref_config',
        'category',
        'back',
        'trigger_up',
        '6190575jIuvxO',
        'components',
        'pluginsOpts',
        'props',
        'registerTheme',
        '5996dlLpsn',
        'search_infos',
        'select',
        'get_config',
        'editor',
        'addButton',
        'getSystemVariables',
        'default_template_cache',
        'content',
        'do_action',
        'options',
        'registCommonds',
        'model',
        'dashboard_id',
        '\x20.ylhc-options-panel',
        '<div>',
        'html_content',
        'target',
        'addRules',
        'context',
        'preventDefault',
        'get_plugins',
        '1982022rtQyPH',
        'custom_events',
        'position_mode',
        'is_prevew_widget',
        'init_dashboard',
        'innerWidth',
        '_on_drill_down',
        'parse',
        'rootRef',
        'length',
        'addSelected',
        'find',
        'set_cavas_preview',
        'doAction',
        'history',
        'is_editor_ready',
        'destroy',
        '[config_id=\x22',
        'drilling',
        'theme',
        'load_libs',
        'view',
        'load_css',
        'page_size',
        'get_dashboard_options',
        '_rpc',
        'load_js',
        'css',
        'get_row_by_value',
        '_on_editor_ready',
        'data',
        'env',
        'default_template_info',
        '_unbind_editor_events',
        'css_content',
        'block_content',
        'index',
        '</div><div\x20class=\x27anita-block-label\x27>',
        'init_action_block',
        'init',
        'reload_config',
        'themeBuilder',
        '_on_select_class',
        '_sub',
        'abort',
        'max-width:\x20100%;\x20max-height:\x20100%;\x20width:\x20',
        'template_inited',
        'parent_id',
        'get_theme_name',
        'apply',
        'call',
        'isActive',
        'onReady',
        'page_height',
        'bind_data',
        'add',
        '3695360xQyaip',
        '\x20.ylhc-views-panel',
        'css_scope',
        'get_data_source',
        '4104611SeWBEB',
        'px;',
        '929200dLyfJf',
        'remove',
        'dashboard_css',
        'isArray',
        'blank_template',
        '6018316JGFEBP'
    ];
    a0_0x5345 = function () {
        return _0xf3c382;
    };
    return a0_0x5345();
}