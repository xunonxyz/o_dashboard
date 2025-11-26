function a0_0x106c(_0x4c0fde, _0x26484d) {
    var _0x33ddf2 = a0_0x33dd();
    return a0_0x106c = function (_0x106c69, _0x172490) {
        _0x106c69 = _0x106c69 - 0x1c8;
        var _0x1d999f = _0x33ddf2[_0x106c69];
        return _0x1d999f;
    }, a0_0x106c(_0x4c0fde, _0x26484d);
}
(function (_0x1db896, _0x2c999a) {
    var _0x407bb7 = a0_0x106c, _0x4882d7 = _0x1db896();
    while (!![]) {
        try {
            var _0x37a973 = parseInt(_0x407bb7(0x1e1)) / 0x1 * (parseInt(_0x407bb7(0x1d9)) / 0x2) + parseInt(_0x407bb7(0x1de)) / 0x3 * (parseInt(_0x407bb7(0x1d5)) / 0x4) + -parseInt(_0x407bb7(0x1dc)) / 0x5 + -parseInt(_0x407bb7(0x1cc)) / 0x6 * (parseInt(_0x407bb7(0x1cb)) / 0x7) + -parseInt(_0x407bb7(0x1db)) / 0x8 * (-parseInt(_0x407bb7(0x1d3)) / 0x9) + parseInt(_0x407bb7(0x1df)) / 0xa + parseInt(_0x407bb7(0x1c8)) / 0xb;
            if (_0x37a973 === _0x2c999a)
                break;
            else
                _0x4882d7['push'](_0x4882d7['shift']());
        } catch (_0x587ec0) {
            _0x4882d7['push'](_0x4882d7['shift']());
        }
    }
}(a0_0x33dd, 0xa6b00));
import { _t } from '@web/core/l10n/translation';
function preprocess_node() {
    var _0x52ed96 = a0_0x106c;
    switch (this['node'][_0x52ed96(0x1cf)]) {
    case Node['TEXT_NODE']:
    case Node[_0x52ed96(0x1da)]:
        var _0x18ec96 = this[_0x52ed96(0x1dd)][_0x52ed96(0x1d4)][_0x52ed96(0x1c9)]['t-translation'];
        if (_0x18ec96 && _0x18ec96[_0x52ed96(0x1ce)] === 'off')
            return;
        var _0x1bc318 = /^(\s*)([\s\S]+?)(\s*)$/[_0x52ed96(0x1d0)](this[_0x52ed96(0x1dd)]['data']);
        _0x1bc318 && (this['node'][_0x52ed96(0x1d8)] = _0x1bc318[0x1] + _t(_0x1bc318[0x2]) + _0x1bc318[0x3]);
        break;
    case Node[_0x52ed96(0x1d7)]:
        var _0x4eb835, _0x2bee08 = [
                'label',
                'title',
                'alt',
                'placeholder',
                'aria-label'
            ];
        while (_0x4eb835 = _0x2bee08[_0x52ed96(0x1d6)]()) {
            this[_0x52ed96(0x1c9)][_0x4eb835] && (this['attributes'][_0x4eb835] = _t(this['attributes'][_0x4eb835]));
        }
    }
}
export function QWeb(_0x4e0b67, _0x5ed64d, _0x169a25) {
    var _0x3c82f4 = a0_0x106c;
    _0x169a25 === undefined && (_0x169a25 = !![]);
    var _0x1e5bd2 = new QWeb2[(_0x3c82f4(0x1d2))]();
    return _0x1e5bd2[_0x3c82f4(0x1cd)] = _[_0x3c82f4(0x1ca)]({}, _0x5ed64d || {}, {
        '_': _,
        'JSON': JSON,
        '_t': _t,
        '__debug__': odoo['debug'],
        'csrf_token': odoo[_0x3c82f4(0x1d1)]
    }), _0x1e5bd2['debug'] = _0x4e0b67, _0x1e5bd2[_0x3c82f4(0x1e0)] = _0x169a25 ? preprocess_node : function () {
    }, _0x1e5bd2;
}
function a0_0x33dd() {
    var _0x3c1b43 = [
        'csrf_token',
        'Engine',
        '5331033HyWEcc',
        'parentNode',
        '229036sqwPab',
        'pop',
        'ELEMENT_NODE',
        'data',
        '2RpcDny',
        'CDATA_SECTION_NODE',
        '8pODMpP',
        '2323020amyjOe',
        'node',
        '21BPQWAS',
        '4828610xWWOIk',
        'preprocess_node',
        '246899cDlmNN',
        '7189820FAQrIA',
        'attributes',
        'extend',
        '511XrRZrK',
        '101028zKmrMn',
        'default_dict',
        'value',
        'nodeType',
        'exec'
    ];
    a0_0x33dd = function () {
        return _0x3c1b43;
    };
    return a0_0x33dd();
}
export const qweb = new QWeb();