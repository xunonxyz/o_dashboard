const a0_0x333b83 = a0_0x5649;
(function (_0x9a228e, _0x44394d) {
    const _0x1104d5 = a0_0x5649, _0x20239a = _0x9a228e();
    while (!![]) {
        try {
            const _0x25ee03 = parseInt(_0x1104d5(0xa5)) / 0x1 + parseInt(_0x1104d5(0x9d)) / 0x2 * (-parseInt(_0x1104d5(0x8f)) / 0x3) + -parseInt(_0x1104d5(0x86)) / 0x4 * (-parseInt(_0x1104d5(0xa2)) / 0x5) + -parseInt(_0x1104d5(0xa7)) / 0x6 + parseInt(_0x1104d5(0x82)) / 0x7 * (parseInt(_0x1104d5(0x6f)) / 0x8) + -parseInt(_0x1104d5(0x79)) / 0x9 * (-parseInt(_0x1104d5(0x69)) / 0xa) + -parseInt(_0x1104d5(0x73)) / 0xb;
            if (_0x25ee03 === _0x44394d)
                break;
            else
                _0x20239a['push'](_0x20239a['shift']());
        } catch (_0x507cff) {
            _0x20239a['push'](_0x20239a['shift']());
        }
    }
}(a0_0x8e31, 0xcd7d0));
import {
    Component,
    useRef,
    onMounted,
    onWillDestroy,
    useEffect,
    onWillStart
} from '@odoo/owl';
import { _t } from '@web/core/l10n/translation';
import { BlockRegistry } from '@ylhc_dashboard_base/ylhc_block_registry';
function a0_0x8e31() {
    const _0x44c29d = [
        'editor',
        '13209009mnJoIb',
        'args',
        'theme_name',
        'action',
        'then',
        'trigger',
        '19188xfVfJJ',
        'loadJSFiles',
        'get_mode',
        'preview_background_color',
        'Failed\x20to\x20load\x20JS:\x20',
        'isArray',
        'style',
        '✗\x20Failed\x20to\x20load\x20JS:\x20',
        'model',
        '1301496bSMiLc',
        'CSS\x20loaded\x20successfully:\x20',
        'record',
        'styles',
        '184vSjrOa',
        'category',
        'dashboard_id',
        'init',
        'rootRef',
        'log',
        'destroy',
        'setup',
        'js_urls',
        '291cEneYn',
        'bus',
        'css_urls',
        'components',
        '✓\x20CSS\x20loaded\x20successfully:\x20',
        'main_dashboard_id',
        'map',
        'data',
        'add',
        'onMounted',
        'abort',
        'catch',
        'domain',
        'is_prevew_widget',
        '5634dMbmAZ',
        'template',
        'resolve',
        'get_env',
        'all',
        '97975QKcuLM',
        'error',
        'content',
        '1146787uhApLR',
        'Failed\x20to\x20load\x20CSS:\x20',
        '9260718CyPipV',
        'onWillDestroy',
        'get_config',
        'getAll',
        'warn',
        'backgroundColor',
        'JS\x20loaded\x20successfully:\x20',
        'addRules',
        '✗\x20Failed\x20to\x20load\x20CSS:\x20',
        'cache_config',
        'onReady',
        'kwargs',
        'context',
        'orm',
        'props',
        'env',
        'push',
        'isActive',
        'loadTemplateAssets',
        '2390xqMzsJ',
        'main_dashboard',
        'call',
        'length',
        '✓\x20JS\x20loaded\x20successfully:\x20',
        'get_theme_name',
        '56ouAUTA',
        'getSession',
        'method'
    ];
    a0_0x8e31 = function () {
        return _0x44c29d;
    };
    return a0_0x8e31();
}
import { useService } from '@web/core/utils/hooks';
import { useBus } from '@web/core/utils/hooks';
import { useRecordObserver } from '@web/model/relational_model/utils';
import { session } from '@web/session';
import {
    loadJS,
    loadCSS
} from '@web/core/assets';
import { dashboards } from '@ylhc_dashboard/dashboard/ylhc_dashboard';
import { registry } from '@web/core/registry';
const WidgetRegistry = registry[a0_0x333b83(0x87)]('view_widgets');
export class PreViewWidget extends Component {
    [a0_0x333b83(0x8d)]() {
        const _0x5bf27b = a0_0x333b83;
        super[_0x5bf27b(0x8d)](), this[_0x5bf27b(0xa4)] = this[_0x5bf27b(0xb5)]['record']['context']['content'] || '', this[_0x5bf27b(0x85)] = this[_0x5bf27b(0xb5)]['record']['context'][_0x5bf27b(0x85)] || '', this[_0x5bf27b(0x94)] = this['props'][_0x5bf27b(0x84)][_0x5bf27b(0xb3)][_0x5bf27b(0x88)] || ![], this[_0x5bf27b(0x6a)] = dashboards[this[_0x5bf27b(0x94)]], this[_0x5bf27b(0x8e)] = this[_0x5bf27b(0xb5)]['record'][_0x5bf27b(0xb3)][_0x5bf27b(0x8e)] || [], this[_0x5bf27b(0x91)] = this[_0x5bf27b(0xb5)][_0x5bf27b(0x84)][_0x5bf27b(0xb3)][_0x5bf27b(0x91)] || [], this[_0x5bf27b(0x84)] = this[_0x5bf27b(0xb5)]['record'], this[_0x5bf27b(0x8a)] = useRef('root'), this[_0x5bf27b(0xb4)] = useService('orm'), this[_0x5bf27b(0x76)] = useService('action'), this['preview_background_color'] = this[_0x5bf27b(0x84)][_0x5bf27b(0x96)][_0x5bf27b(0x7c)], useBus(this[_0x5bf27b(0xb6)][_0x5bf27b(0x90)], 'ylhc_dashboard.update_preview', () => {
            const _0x11c9a4 = _0x5bf27b;
            this[_0x11c9a4(0xb6)][_0x11c9a4(0x90)][_0x11c9a4(0x78)]('ylhc_dashboard.force_reload_config', this[_0x11c9a4(0x72)]);
        }), onMounted(this['onMounted']), onWillDestroy(this['onWillDestroy']), useEffect(() => {
            const _0x5f3144 = _0x5bf27b;
            this[_0x5f3144(0x8a)]['el'] && (this[_0x5f3144(0x8a)]['el'][_0x5f3144(0x7f)][_0x5f3144(0xac)] = this['preview_background_color']);
        }, () => [this['preview_background_color']]), useRecordObserver(_0x4156ae => {
            const _0x2d0c87 = _0x5bf27b;
            let _0x230150 = _0x4156ae['data'][_0x2d0c87(0x7c)];
            this[_0x2d0c87(0x8a)]['el'] && (this[_0x2d0c87(0x8a)]['el']['style'][_0x2d0c87(0xac)] = _0x230150, this[_0x2d0c87(0x7c)] = _0x230150);
        }), onWillStart(async () => {
            const _0xbfe4a2 = _0x5bf27b;
            if (this['js_urls'] && Array[_0xbfe4a2(0x7e)](this[_0xbfe4a2(0x8e)]))
                for (let _0x41abd0 = 0x0; _0x41abd0 < this[_0xbfe4a2(0x8e)][_0xbfe4a2(0x6c)]; _0x41abd0++) {
                    const _0x4bc22a = this[_0xbfe4a2(0x8e)][_0x41abd0];
                    if (!_0x4bc22a || typeof _0x4bc22a !== 'string') {
                        console[_0xbfe4a2(0xab)]('Invalid JS URL at index', _0x41abd0, ':', _0x4bc22a);
                        continue;
                    }
                    try {
                        await loadJS(_0x4bc22a), console[_0xbfe4a2(0x8b)](_0xbfe4a2(0x6d) + _0x4bc22a);
                    } catch (_0x39d0e0) {
                        console[_0xbfe4a2(0xa3)](_0xbfe4a2(0x80) + _0x4bc22a, _0x39d0e0);
                    }
                }
            if (this[_0xbfe4a2(0x91)] && Array[_0xbfe4a2(0x7e)](this['css_urls']))
                for (let _0x38a83b = 0x0; _0x38a83b < this[_0xbfe4a2(0x91)][_0xbfe4a2(0x6c)]; _0x38a83b++) {
                    const _0x22c6b8 = this[_0xbfe4a2(0x91)][_0x38a83b];
                    if (!_0x22c6b8 || typeof _0x22c6b8 !== 'string') {
                        console[_0xbfe4a2(0xab)]('Invalid CSS URL at index', _0x38a83b, ':', _0x22c6b8);
                        continue;
                    }
                    try {
                        await loadCSS(_0x22c6b8), console[_0xbfe4a2(0x8b)](_0xbfe4a2(0x93) + _0x22c6b8);
                    } catch (_0x43d22b) {
                        console[_0xbfe4a2(0xa3)](_0xbfe4a2(0xaf) + _0x22c6b8, _0x43d22b);
                    }
                }
        });
    }
    [a0_0x333b83(0x98)]() {
        const _0x44e4c8 = a0_0x333b83;
        let _0x371ee5 = [];
        _0x371ee5[_0x44e4c8(0xb7)]('grapesjs-blocks-bootstrap-5'), _0x371ee5[_0x44e4c8(0xb7)]('grapesjs-style-gradient'), _0x371ee5[_0x44e4c8(0xb7)]('grapesjs-style-bg'), _0x371ee5[_0x44e4c8(0xb7)]('grapesjs-style-filter');
        let _0x2632d4 = BlockRegistry[_0x44e4c8(0xaa)]();
        for (let _0x45d8d7 = 0x0; _0x45d8d7 < _0x2632d4[_0x44e4c8(0x6c)]; _0x45d8d7++) {
            _0x371ee5[_0x44e4c8(0xb7)](_0x2632d4[_0x45d8d7]);
        }
        let _0x1ea93e = {
            'showOffsets': 0x0,
            'noticeOnUnload': 0x0,
            'container': this['rootRef']['el'],
            'height': '100%',
            'fromElement': ![],
            'jsInHtml': ![],
            'cssInHtml': ![],
            'editor_mode': 'view',
            'storageManager': {
                'autoload': ![],
                'autosave': ![]
            },
            'plugins': _0x371ee5,
            'allowScripts': 0x1,
            'widget': this,
            'dashboard': this,
            'preview': !![],
            'panels': { 'defaults': [] }
        };
        _0x1ea93e[_0x44e4c8(0x92)] = this[_0x44e4c8(0xa4)] || '<div class="container"><div class="row"><div class="col">Some thing is error!</div></div></div>', this[_0x44e4c8(0x72)] = grapesjs[_0x44e4c8(0x89)](_0x1ea93e);
        let _0x41e478 = this['editor']['CssComposer'];
        _0x41e478[_0x44e4c8(0xae)](this[_0x44e4c8(0x85)] || ''), this[_0x44e4c8(0x72)]['on']('command:run:before:tlb-move', _0x15cbc8 => {
            const _0x3c1f22 = _0x44e4c8;
            _0x15cbc8['options'][_0x3c1f22(0x99)] = this['editor']['Commands'][_0x3c1f22(0xb8)]('preview');
        }), this[_0x44e4c8(0x72)][_0x44e4c8(0xb1)](() => {
            setTimeout(() => {
                const _0x9f64fc = a0_0x5649;
                this[_0x9f64fc(0x72)]['runCommand']('preview');
            }, 0x0);
        });
    }
    [a0_0x333b83(0xa8)]() {
        const _0x535c7c = a0_0x333b83;
        this[_0x535c7c(0x72)] && (this[_0x535c7c(0x72)]['select'](), setTimeout(() => {
            const _0x5ebd5f = _0x535c7c;
            this['editor'][_0x5ebd5f(0x8c)](), this['editor'] = null;
        }, 0x0));
    }
    [a0_0x333b83(0x9c)]() {
        return !![];
    }
    [a0_0x333b83(0x7b)]() {
        return 'edit';
    }
    ['get_editor_mode']() {
        return 'edit';
    }
    [a0_0x333b83(0xa0)]() {
        const _0x3b8812 = a0_0x333b83;
        return this[_0x3b8812(0xb6)];
    }
    [a0_0x333b83(0x70)]() {
        return session;
    }
    ['_rpc'](_0x4caded) {
        const _0x3e679c = a0_0x333b83;
        let _0x3924c3 = _0x4caded[_0x3e679c(0x81)], _0xdefb64 = _0x4caded[_0x3e679c(0x71)], _0x13c3d5 = _0x4caded[_0x3e679c(0x74)] || [], _0x4510f5 = _0x4caded[_0x3e679c(0xb2)] || {}, _0x8f096d = _0x4caded[_0x3e679c(0x9b)] || [];
        _0x4caded[_0x3e679c(0x9b)] && (_0x4510f5['domain'] = _0x8f096d, delete _0x4caded[_0x3e679c(0x9b)]);
        let _0x5848d1 = _0x4caded['context'] || {};
        return _0x4caded[_0x3e679c(0xb3)] && (_0x4510f5['context'] = _0x5848d1, delete _0x4caded['context']), (!_0x3924c3 || !_0xdefb64) && raise('model and method is required'), this['orm'][_0x3e679c(0x6b)](_0x3924c3, _0xdefb64, _0x13c3d5, _0x4510f5);
    }
    async ['loadCSSFiles'](_0x5bdc0a) {
        const _0x29c796 = a0_0x333b83, _0x4c4aa4 = Array['isArray'](_0x5bdc0a) ? _0x5bdc0a : [_0x5bdc0a], _0x4aa3af = _0x4c4aa4[_0x29c796(0x95)](_0x3c2d7a => {
                return new Promise(_0x23c718 => {
                    const _0x360010 = a0_0x5649;
                    loadCSS(_0x3c2d7a)[_0x360010(0x77)](() => {
                        const _0xe1136f = _0x360010;
                        console[_0xe1136f(0x8b)](_0xe1136f(0x83) + _0x3c2d7a), _0x23c718();
                    })[_0x360010(0x9a)](_0x9e066c => {
                        const _0x5e79f2 = _0x360010;
                        console['error'](_0x5e79f2(0xa6) + _0x3c2d7a, _0x9e066c), _0x23c718();
                    });
                });
            });
        return Promise['all'](_0x4aa3af);
    }
    async [a0_0x333b83(0x7a)](_0x2c052e) {
        const _0x426e1d = a0_0x333b83, _0x2f8f3a = Array[_0x426e1d(0x7e)](_0x2c052e) ? _0x2c052e : [_0x2c052e], _0x908d14 = _0x2f8f3a[_0x426e1d(0x95)](_0x43b8b9 => {
                return new Promise(_0x51f12d => {
                    const _0x3f3a88 = a0_0x5649;
                    loadJS(_0x43b8b9)[_0x3f3a88(0x77)](() => {
                        const _0x5cbd29 = _0x3f3a88;
                        console[_0x5cbd29(0x8b)](_0x5cbd29(0xad) + _0x43b8b9), _0x51f12d();
                    })['catch'](_0x29bb51 => {
                        const _0x562738 = _0x3f3a88;
                        console[_0x562738(0xa3)](_0x562738(0x7d) + _0x43b8b9, _0x29bb51), _0x51f12d();
                    });
                });
            });
        return Promise[_0x426e1d(0xa1)](_0x908d14);
    }
    async [a0_0x333b83(0xb9)](_0x34ee65 = {}) {
        const _0x5bfd48 = a0_0x333b83, _0x50fe64 = _0x34ee65['css_urls'] || [], _0x2e3388 = _0x34ee65[_0x5bfd48(0x8e)] || [], _0x2c5734 = _0x50fe64[_0x5bfd48(0x6c)] > 0x0 ? this['loadCSSFiles'](_0x50fe64) : Promise[_0x5bfd48(0x9f)](), _0x311ba3 = _0x2e3388[_0x5bfd48(0x6c)] > 0x0 ? this['loadJSFiles'](_0x2e3388) : Promise['resolve']();
        try {
            await Promise[_0x5bfd48(0xa1)]([
                _0x2c5734,
                _0x311ba3
            ]), console[_0x5bfd48(0x8b)]('Template assets loaded successfully');
        } catch (_0x5c8943) {
            console[_0x5bfd48(0xa3)]('Failed to load template assets:', _0x5c8943);
        }
    }
    [a0_0x333b83(0x6e)]() {
        const _0x5d2295 = a0_0x333b83;
        let _0x83caa8 = this['record'][_0x5d2295(0xb3)][_0x5d2295(0x75)] || 'default';
        return _0x83caa8;
    }
    [a0_0x333b83(0xa9)]() {
        const _0x2bd51b = a0_0x333b83;
        return this['main_dashboard']?.[_0x2bd51b(0xa9)]();
    }
    [a0_0x333b83(0xb0)](_0x4241f8, _0x1341fa) {
        const _0x545ab3 = a0_0x333b83;
        return this[_0x545ab3(0x6a)]?.['cache_config'](_0x4241f8, _0x1341fa);
    }
}
function a0_0x5649(_0x81b208, _0x2760b2) {
    const _0x8e31f5 = a0_0x8e31();
    return a0_0x5649 = function (_0x5649ad, _0x3ffdde) {
        _0x5649ad = _0x5649ad - 0x69;
        let _0x359f0a = _0x8e31f5[_0x5649ad];
        return _0x359f0a;
    }, a0_0x5649(_0x81b208, _0x2760b2);
}
;
PreViewWidget[a0_0x333b83(0x9e)] = 'ylhc_dashboard.preview_widget';
export const preViewWidget = { 'component': PreViewWidget };
WidgetRegistry[a0_0x333b83(0x97)]('preview_widget', preViewWidget);