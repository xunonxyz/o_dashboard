const a0_0xb5d735 = a0_0x5972;
(function (_0x3d5297, _0x28156c) {
    const _0x4141e8 = a0_0x5972, _0x435c49 = _0x3d5297();
    while (!![]) {
        try {
            const _0x48a5c9 = parseInt(_0x4141e8(0xe9)) / 0x1 * (-parseInt(_0x4141e8(0xdc)) / 0x2) + parseInt(_0x4141e8(0xd5)) / 0x3 + parseInt(_0x4141e8(0xc1)) / 0x4 + parseInt(_0x4141e8(0xca)) / 0x5 * (parseInt(_0x4141e8(0xe0)) / 0x6) + parseInt(_0x4141e8(0xd4)) / 0x7 + parseInt(_0x4141e8(0xc3)) / 0x8 * (parseInt(_0x4141e8(0xcb)) / 0x9) + -parseInt(_0x4141e8(0xcd)) / 0xa * (parseInt(_0x4141e8(0xd2)) / 0xb);
            if (_0x48a5c9 === _0x28156c)
                break;
            else
                _0x435c49['push'](_0x435c49['shift']());
        } catch (_0x5200d7) {
            _0x435c49['push'](_0x435c49['shift']());
        }
    }
}(a0_0x2188, 0x9881f));
import { useService } from '@web/core/utils/hooks';
import { useRef } from '@odoo/owl';
import { useBus } from '@web/core/utils/hooks';
import { _t } from '@web/core/l10n/translation';
import {
    CharField,
    charField
} from '@web/views/fields/char/char_field';
function a0_0x2188() {
    const _0x3173a2 = [
        'model_id',
        'model',
        'type',
        '54mxbcGo',
        'group_by_info_ids',
        'update',
        'category',
        '102pRKoYj',
        'env',
        'map',
        'dashboard_id',
        'parse',
        'resModel',
        'json_data_format',
        'limit',
        'length',
        '44747JQdvzE',
        'sql',
        'records',
        'data_source_type_name',
        'on_get_datas_result',
        'setup',
        'stringify',
        'orm',
        'any_config_id',
        'isArray',
        'push',
        'props',
        'call',
        'get_group_by_infos',
        'record',
        'bus',
        'get_parameter_infos',
        'get_data_from_code',
        'datas',
        'field_infos',
        'domain',
        'multi_data_source',
        'order_by_info_ids',
        'json_data',
        'get_data_from_method',
        'get_data_from_sql',
        'get_order_by_infos',
        'result_type_id',
        'detail',
        'get_data_from_model',
        'get_data_from_json',
        'get_model_fields',
        'format',
        '4524716VicXCH',
        '_do_query_data',
        '856392APLskY',
        '_values',
        'trim',
        'context',
        '_get_values',
        'data',
        'do_query',
        '95115mXWdby',
        '99jiHKgm',
        'rootRef',
        '10HMfhoa',
        'get_data',
        'method',
        'resolve',
        '_post_deal_data',
        '24137773ZPoFfU',
        'model_field_ids',
        '2163441gapKra',
        '3258033LZarEn',
        'code',
        'default_value',
        'trigger'
    ];
    a0_0x2188 = function () {
        return _0x3173a2;
    };
    return a0_0x2188();
}
import { registry } from '@web/core/registry';
export class FakeField extends CharField {
    [a0_0xb5d735(0xa5)]() {
        const _0x1c70e1 = a0_0xb5d735;
        super[_0x1c70e1(0xa5)](), this['orm'] = useService('orm'), this[_0x1c70e1(0xcc)] = useRef('root'), this[_0x1c70e1(0xae)] = this[_0x1c70e1(0xab)][_0x1c70e1(0xae)];
        let _0x5b2ea9 = this[_0x1c70e1(0xae)][_0x1c70e1(0xc6)], _0x90d34d = _0x5b2ea9[_0x1c70e1(0xa8)];
        this[_0x1c70e1(0xa8)] = _0x90d34d, !this['record'][_0x1c70e1(0xc8)][_0x1c70e1(0xb5)] && (useBus(this['env'][_0x1c70e1(0xaf)], 'ylhc_dashboard.get_datas_result', this[_0x1c70e1(0xa4)]), useBus(this['env']['bus'], 'ylhc_dashboard.do_query', this[_0x1c70e1(0xc2)]));
    }
    async [a0_0xb5d735(0xc9)]() {
        const _0x19ae3b = a0_0xb5d735;
        let _0x45580f = this['record']['resId'], _0x1b4e08 = await this[_0x19ae3b(0xce)]({
                'fetch_data': !![],
                'fetch_sql_data': !![],
                'fetch_model_data': !![],
                'fetch_model_method_data': !![],
                'fetch_json_data': !![],
                'fetch_code_data': !![],
                'direct_search': !![]
            }), _0x143672 = _0x1b4e08[_0x19ae3b(0xb2)], _0x42d3d6 = _0x1b4e08[_0x19ae3b(0xb3)], _0x520517 = await this[_0x19ae3b(0xa7)][_0x19ae3b(0xac)](this['record']['resModel'], 'combine_raw_fields', [
                _0x45580f,
                _0x42d3d6
            ]);
        this[_0x19ae3b(0xae)][_0x19ae3b(0xde)]({
            'last_result': JSON[_0x19ae3b(0xa6)](_0x143672),
            'fake_field': JSON[_0x19ae3b(0xa6)](_0x520517)
        });
    }
    [a0_0xb5d735(0xc2)]() {
        const _0x5d0d32 = a0_0xb5d735;
        let _0x170096 = this[_0x5d0d32(0xae)]['resModel'];
        _0x170096 == 'ylhc_dashboard.data_source' ? this[_0x5d0d32(0xc9)]() : this[_0x5d0d32(0xe1)][_0x5d0d32(0xaf)][_0x5d0d32(0xd8)]('ylhc_dashboard.notify_item_query_data', { 'any_config_id': this[_0x5d0d32(0xa8)] });
    }
    [a0_0xb5d735(0xd1)](_0x424f6a) {
        const _0xc64e1f = a0_0xb5d735;
        for (let _0x11204e = 0x0; _0x11204e < _0x424f6a[_0xc64e1f(0xe8)]; _0x11204e++) {
            let _0x3291e4 = _0x424f6a[_0x11204e];
            for (let _0x4e99e3 in _0x3291e4) {
                let _0x13a85a = _0x3291e4[_0x4e99e3];
                _0x13a85a instanceof Array && _0x13a85a[_0xc64e1f(0xe8)] == 0x2 && typeof _0x13a85a[0x0] == 'number' && typeof _0x13a85a[0x1] == 'string' && (_0x3291e4[_0x4e99e3] = _0x13a85a[0x0]);
            }
        }
    }
    [a0_0xb5d735(0xad)]() {
        const _0x1da255 = a0_0xb5d735;
        let _0x374b64 = this[_0x1da255(0xae)][_0x1da255(0xc8)][_0x1da255(0xdd)][_0x1da255(0xa2)], _0x25f710 = [];
        for (let _0x54c9e3 = 0x0; _0x54c9e3 < _0x374b64[_0x1da255(0xe8)]; _0x54c9e3++) {
            let _0x3b773f = _0x374b64[_0x54c9e3], _0x52b0cf = _0x3b773f['_values'];
            _0x52b0cf = this[_0x1da255(0xc7)](_0x52b0cf), _0x25f710[_0x1da255(0xaa)](_0x52b0cf);
        }
        return _0x25f710 = JSON['parse'](JSON[_0x1da255(0xa6)](_0x25f710)), this[_0x1da255(0xd1)](_0x25f710), _0x25f710;
    }
    async ['get_data_from_sql']() {
        const _0x5d7945 = a0_0xb5d735;
        let _0x713a88 = this[_0x5d7945(0xae)][_0x5d7945(0xc8)][_0x5d7945(0xea)];
        if (!_0x713a88)
            return Promise[_0x5d7945(0xd0)]([]);
        let _0x183a5c = await this[_0x5d7945(0xa7)][_0x5d7945(0xac)]('ylhc_dashboard.data_source_base', 'get_data_from_sql', [
            _0x713a88,
            {
                'preview': !![],
                'params': this['get_parameter_infos'](),
                'result_type': this[_0x5d7945(0xae)][_0x5d7945(0xc8)][_0x5d7945(0xbb)][0x1]
            }
        ]);
        return _0x183a5c;
    }
    async [a0_0xb5d735(0xbd)]() {
        const _0xe18dd4 = a0_0xb5d735;
        let _0xfd4af8 = this[_0xe18dd4(0xae)], _0x5112cd = _0xfd4af8['data'][_0xe18dd4(0xda)]?.[0x0] || _0xfd4af8['data'][_0xe18dd4(0xd9)]?.[0x0], _0x5244fd = _0xfd4af8['data'][_0xe18dd4(0xe3)] ? _0xfd4af8[_0xe18dd4(0xc8)][_0xe18dd4(0xe3)][0x0] : ![], _0x553234 = _0xfd4af8[_0xe18dd4(0xc8)][_0xe18dd4(0xb4)] || '[]', _0x3abc30 = _0xfd4af8[_0xe18dd4(0xc8)][_0xe18dd4(0xc6)] || '{}', _0x1b9206 = _0xfd4af8['data'][_0xe18dd4(0xe7)] || 0x0, _0x11c6b6 = this[_0xe18dd4(0xba)](), _0xb8aab8 = this[_0xe18dd4(0xad)](), _0x13c438 = this[_0xe18dd4(0xbf)]();
        if (!_0x5112cd)
            return [];
        let _0x5a5193 = await this[_0xe18dd4(0xa7)][_0xe18dd4(0xac)]('ylhc_dashboard.data_source_base', 'get_data_from_model', [{
                'model_id': _0x5112cd,
                'dashboard_id': _0x5244fd,
                'domain': _0x553234,
                'context': _0x3abc30,
                'model_field_ids': _0x13c438,
                'limit': _0x1b9206,
                'group_by_info_ids': _0xb8aab8,
                'order_by_info_ids': _0x11c6b6,
                'direct_search': !![],
                'params': this[_0xe18dd4(0xb0)]()
            }]);
        return _0x5a5193;
    }
    ['_get_values'](_0x5e6434) {
        const _0x15af5c = a0_0xb5d735;
        let _0x4e1f14 = {};
        if (Array[_0x15af5c(0xa9)](_0x5e6434))
            _0x4e1f14 = _0x5e6434[_0x15af5c(0xe2)](_0x51a4fb => this[_0x15af5c(0xc7)](_0x51a4fb[_0x15af5c(0xc4)]));
        else
            for (let _0x1e940f in _0x5e6434) {
                let _0xc6b7da = _0x5e6434[_0x1e940f];
                _0xc6b7da['records'] ? _0x4e1f14[_0x1e940f] = this[_0x15af5c(0xc7)](_0xc6b7da[_0x15af5c(0xa2)]) : _0x4e1f14[_0x1e940f] = _0xc6b7da;
            }
        return _0x4e1f14;
    }
    [a0_0xb5d735(0xbf)]() {
        const _0x5b35bd = a0_0xb5d735;
        let _0x21d282 = this[_0x5b35bd(0xae)][_0x5b35bd(0xc8)][_0x5b35bd(0xd3)][_0x5b35bd(0xa2)], _0xf91466 = [];
        for (let _0xd8aacb = 0x0; _0xd8aacb < _0x21d282[_0x5b35bd(0xe8)]; _0xd8aacb++) {
            let _0x1b29b1 = _0x21d282[_0xd8aacb], _0x145108 = this['_get_values'](_0x1b29b1['_values']);
            _0xf91466['push'](_0x145108);
        }
        return this[_0x5b35bd(0xd1)](_0xf91466), _0xf91466 = JSON[_0x5b35bd(0xe4)](JSON[_0x5b35bd(0xa6)](_0xf91466)), _0xf91466;
    }
    ['get_order_by_infos']() {
        const _0x287948 = a0_0xb5d735;
        let _0x1ebce6 = this['record']['data'][_0x287948(0xb6)][_0x287948(0xa2)], _0x29a15b = [];
        for (let _0x255ec4 = 0x0; _0x255ec4 < _0x1ebce6[_0x287948(0xe8)]; _0x255ec4++) {
            let _0x91cbbb = _0x1ebce6[_0x255ec4], _0x565368 = this[_0x287948(0xc7)](_0x91cbbb[_0x287948(0xc4)]);
            _0x29a15b[_0x287948(0xaa)](_0x565368);
        }
        return this[_0x287948(0xd1)](_0x29a15b), _0x29a15b = JSON['parse'](JSON[_0x287948(0xa6)](_0x29a15b)), _0x29a15b;
    }
    [a0_0xb5d735(0xb0)]() {
        const _0x1ba926 = a0_0xb5d735;
        let _0x5d66fb = this['record'][_0x1ba926(0xc8)]['parameter_ids']['records'], _0x15c518 = {};
        for (let _0x2c4ab7 = 0x0; _0x2c4ab7 < _0x5d66fb[_0x1ba926(0xe8)]; _0x2c4ab7++) {
            let _0x31df8a = _0x5d66fb[_0x2c4ab7], _0x3344e7 = _0x31df8a['_values'];
            _0x3344e7 = this['_get_values'](_0x3344e7);
            let _0x3b6387 = _0x3344e7[_0x1ba926(0xdb)], _0x5d3cd1 = undefined;
            if (_0x3b6387 == 'int')
                _0x5d3cd1 = parseInt(_0x3344e7[_0x1ba926(0xd7)]);
            else {
                if (_0x3b6387 == 'float')
                    _0x5d3cd1 = parseFloat(_0x3344e7['default_value']);
                else {
                    if (_0x3b6387 == 'bool')
                        _0x5d3cd1 = _0x3344e7[_0x1ba926(0xd7)] == 'True' ? !![] : ![];
                    else {
                        if (_0x3b6387 == 'date')
                            _0x5d3cd1 = moment(_0x3344e7[_0x1ba926(0xd7)])['format']('YYYY-MM-DD');
                        else
                            _0x3b6387 == 'datetime' ? _0x5d3cd1 = moment(_0x3344e7[_0x1ba926(0xd7)])[_0x1ba926(0xc0)]('YYYY-MM-DD HH:mm:ss') : _0x5d3cd1 = _0x3344e7['default_value'];
                    }
                }
            }
            _0x15c518[_0x3344e7['name']] = _0x5d3cd1;
        }
        return _0x15c518;
    }
    [a0_0xb5d735(0xce)](_0x31b12f) {
        const _0x3a1a38 = a0_0xb5d735;
        let _0xf8e331 = this[_0x3a1a38(0xae)][_0x3a1a38(0xc8)][_0x3a1a38(0xa3)];
        switch (_0xf8e331) {
        case 'sql':
            return this[_0x3a1a38(0xb9)]();
        case 'model':
            return this[_0x3a1a38(0xbd)]();
        case 'method':
            return this[_0x3a1a38(0xb8)]();
        case 'json':
            return this[_0x3a1a38(0xbe)]();
        case 'code':
            return this[_0x3a1a38(0xb1)]();
        default:
            return Promise[_0x3a1a38(0xd0)]([]);
        }
    }
    async ['get_data_from_method']() {
        const _0x362684 = a0_0xb5d735;
        let _0x2753b0 = this['record'][_0x362684(0xc8)][_0x362684(0xda)][0x0], _0x50b983 = this[_0x362684(0xae)][_0x362684(0xc8)][_0x362684(0xcf)];
        _0x50b983 = _0x50b983 && _0x50b983[_0x362684(0xc5)]();
        if (!_0x2753b0 || !_0x50b983 || _0x50b983 == '')
            return [];
        let _0x20d3ed = this[_0x362684(0xa7)]['call']('ylhc_dashboard.data_source_base', 'get_data_from_model_method', [
            _0x2753b0,
            _0x50b983,
            {
                'preview': !![],
                'params': this[_0x362684(0xb0)](),
                'result_type': this[_0x362684(0xae)][_0x362684(0xc8)][_0x362684(0xbb)][0x1],
                'direct_search': !![]
            }
        ]);
        return _0x20d3ed;
    }
    async [a0_0xb5d735(0xa4)](_0x26d257) {
        const _0x39ef85 = a0_0xb5d735;
        let _0x4f30a1 = _0x26d257[_0x39ef85(0xbc)], _0x113d59 = this[_0x39ef85(0xae)][_0x39ef85(0xc8)]['id'], _0x599784 = _0x4f30a1['result'];
        if (_0x599784) {
            let _0xf6ed58 = await this[_0x39ef85(0xa7)][_0x39ef85(0xac)](this[_0x39ef85(0xae)][_0x39ef85(0xe5)], 'combine_raw_fields', [
                _0x113d59,
                _0x599784['field_infos']
            ]);
            this['record'][_0x39ef85(0xde)]({
                'fake_field': JSON['stringify'](_0xf6ed58),
                'last_result': JSON[_0x39ef85(0xa6)](_0x599784[_0x39ef85(0xb2)] || [])
            });
        } else
            this[_0x39ef85(0xae)][_0x39ef85(0xde)]({
                'fake_field': '[]',
                'last_result': '[]'
            });
    }
    async ['get_data_from_json']() {
        const _0x48bb2b = a0_0xb5d735;
        let _0x561c2b = this[_0x48bb2b(0xae)]['data'][_0x48bb2b(0xb7)], _0x57a901 = this['record'][_0x48bb2b(0xc8)][_0x48bb2b(0xe6)], _0x2af591 = await this['_rpc']({
                'model': 'ylhc_dashboard.data_source_base',
                'method': 'get_data_from_json',
                'args': [
                    _0x561c2b,
                    {
                        'json_data_format': _0x57a901,
                        'params': this[_0x48bb2b(0xb0)](),
                        'result_type': this['record'][_0x48bb2b(0xc8)][_0x48bb2b(0xbb)][0x1],
                        'direct_search': !![]
                    }
                ]
            });
        return _0x2af591;
    }
    async [a0_0xb5d735(0xb1)]() {
        const _0x5b36d8 = a0_0xb5d735;
        let _0x218efb = this[_0x5b36d8(0xae)][_0x5b36d8(0xc8)][_0x5b36d8(0xd6)];
        if (!_0x218efb)
            return [];
        let _0x425f71 = await this['orm'][_0x5b36d8(0xac)]('ylhc_dashboard.data_source_base', 'get_data_from_code', [
            _0x218efb,
            {
                'preview': !![],
                'params': this[_0x5b36d8(0xb0)]()
            }
        ]);
        return _0x425f71;
    }
}
;
function a0_0x5972(_0x5c351f, _0xf49e9f) {
    const _0x2188af = a0_0x2188();
    return a0_0x5972 = function (_0x5972de, _0x54bb4a) {
        _0x5972de = _0x5972de - 0xa2;
        let _0x467ff0 = _0x2188af[_0x5972de];
        return _0x467ff0;
    }, a0_0x5972(_0x5c351f, _0xf49e9f);
}
export const fakeField = {
    ...charField,
    'component': FakeField,
    'displayName': _t('Fake Field')
};
registry[a0_0xb5d735(0xdf)]('fields')['add']('fake_field', fakeField);