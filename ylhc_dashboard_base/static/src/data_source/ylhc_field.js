/** @odoo-module **/
function a0_0x1c78() {
    const _0x38ad69 = [
        'field_type',
        'full_name',
        '999655xRzDeb',
        'is_group_by',
        'field_description',
        'description',
        'export_field_info',
        'title',
        'is_time_field',
        'supports_aggregation',
        'series_type',
        '1310316iodmrh',
        'category',
        'search_key',
        'column_aggregation',
        'update',
        '29602744nArZEV',
        'is_category',
        '11515784nletbf',
        'column_arggregation',
        '4708374zSHpGg',
        '12WvBbxm',
        'aggregation',
        'alias',
        'is_boolean_field',
        'measure',
        '1760878jcQtAt',
        '2802878WxTWUd',
        'field_name',
        'field_data',
        'includes',
        'clone',
        'toString',
        'assign',
        'is_measure',
        'is_numeric_field',
        'affect_by_global',
        'group_by'
    ];
    a0_0x1c78 = function () {
        return _0x38ad69;
    };
    return a0_0x1c78();
}
function a0_0x4415(_0x4bf1fd, _0xf33476) {
    const _0x1c783a = a0_0x1c78();
    return a0_0x4415 = function (_0x4415f6, _0x1f7c6c) {
        _0x4415f6 = _0x4415f6 - 0x156;
        let _0x197897 = _0x1c783a[_0x4415f6];
        return _0x197897;
    }, a0_0x4415(_0x4bf1fd, _0xf33476);
}
const a0_0x24a9a6 = a0_0x4415;
(function (_0x120c33, _0x5339ef) {
    const _0x8cce74 = a0_0x4415, _0xf70920 = _0x120c33();
    while (!![]) {
        try {
            const _0x4adc45 = parseInt(_0x8cce74(0x179)) / 0x1 + -parseInt(_0x8cce74(0x17a)) / 0x2 + -parseInt(_0x8cce74(0x173)) / 0x3 + -parseInt(_0x8cce74(0x16a)) / 0x4 + parseInt(_0x8cce74(0x161)) / 0x5 * (parseInt(_0x8cce74(0x174)) / 0x6) + -parseInt(_0x8cce74(0x171)) / 0x7 + parseInt(_0x8cce74(0x16f)) / 0x8;
            if (_0x4adc45 === _0x5339ef)
                break;
            else
                _0xf70920['push'](_0xf70920['shift']());
        } catch (_0x5c8ffd) {
            _0xf70920['push'](_0xf70920['shift']());
        }
    }
}(a0_0x1c78, 0xdfff7));
export class Field {
    constructor(_0x2c5db4) {
        const _0x1588c0 = a0_0x4415;
        return this[_0x1588c0(0x156)] = _0x2c5db4, new Proxy(this, {
            'get'(_0x1591e0, _0x495708) {
                const _0x3cb757 = _0x1588c0;
                if (_0x495708 in _0x1591e0)
                    return _0x1591e0[_0x495708];
                return _0x1591e0[_0x3cb757(0x156)][_0x495708];
            },
            'set'(_0x2fd55c, _0x27cedd, _0xb5714) {
                const _0x38d8e6 = _0x1588c0;
                return _0x27cedd in _0x2fd55c ? _0x2fd55c[_0x27cedd] = _0xb5714 : _0x2fd55c[_0x38d8e6(0x156)][_0x27cedd] = _0xb5714, !![];
            }
        });
    }
    get [a0_0x24a9a6(0x17b)]() {
        const _0x33e489 = a0_0x24a9a6;
        return this['field_data'][_0x33e489(0x17b)] || this[_0x33e489(0x156)]['name'];
    }
    get [a0_0x24a9a6(0x176)]() {
        const _0x4984c8 = a0_0x24a9a6;
        return this[_0x4984c8(0x156)][_0x4984c8(0x176)] || this['field_name'];
    }
    get ['title']() {
        const _0x1373db = a0_0x24a9a6;
        return this['field_data'][_0x1373db(0x166)] || this[_0x1373db(0x176)] || this['field_name'];
    }
    get [a0_0x24a9a6(0x164)]() {
        const _0x1be89a = a0_0x24a9a6;
        return this[_0x1be89a(0x156)][_0x1be89a(0x163)] || this[_0x1be89a(0x156)]['description'] || '';
    }
    get [a0_0x24a9a6(0x15f)]() {
        const _0x65c63c = a0_0x24a9a6;
        return this[_0x65c63c(0x156)]['field_type'] || 'char';
    }
    get [a0_0x24a9a6(0x15b)]() {
        const _0x36cc23 = a0_0x24a9a6;
        return this['field_data'][_0x36cc23(0x178)] || ![];
    }
    get [a0_0x24a9a6(0x170)]() {
        const _0x419c0f = a0_0x24a9a6;
        return this[_0x419c0f(0x156)][_0x419c0f(0x16b)] || ![];
    }
    get [a0_0x24a9a6(0x162)]() {
        const _0x537c2d = a0_0x24a9a6;
        return this[_0x537c2d(0x156)][_0x537c2d(0x15e)] || ![];
    }
    get [a0_0x24a9a6(0x15d)]() {
        const _0x4e6821 = a0_0x24a9a6;
        return this[_0x4e6821(0x156)]['affect_by_global'] !== ![];
    }
    get ['column_aggregation']() {
        const _0x4b3789 = a0_0x24a9a6;
        return this[_0x4b3789(0x156)][_0x4b3789(0x172)] || this[_0x4b3789(0x156)]['column_aggregation'] || ![];
    }
    get [a0_0x24a9a6(0x175)]() {
        const _0xe6faf0 = a0_0x24a9a6;
        return this['field_data'][_0xe6faf0(0x175)] || this['column_aggregation'] || ![];
    }
    get [a0_0x24a9a6(0x169)]() {
        const _0x10d54e = a0_0x24a9a6;
        return this[_0x10d54e(0x156)]['series_type'] || this[_0x10d54e(0x156)]['series_type_name'] || ![];
    }
    get [a0_0x24a9a6(0x16c)]() {
        const _0x57ff30 = a0_0x24a9a6;
        return this['field_data']['search_key'] || this[_0x57ff30(0x17b)];
    }
    get ['hidden']() {
        const _0x249ffb = a0_0x24a9a6;
        return this[_0x249ffb(0x156)]['hidden'] || ![];
    }
    get [a0_0x24a9a6(0x160)]() {
        const _0x480444 = a0_0x24a9a6;
        if (this[_0x480444(0x17b)] && this[_0x480444(0x16d)])
            return this[_0x480444(0x17b)] + ':' + this['column_aggregation'];
        return this[_0x480444(0x17b)];
    }
    get [a0_0x24a9a6(0x167)]() {
        const _0x19c622 = a0_0x24a9a6;
        return [
            'date',
            'datetime'
        ][_0x19c622(0x157)](this['field_type']);
    }
    get [a0_0x24a9a6(0x15c)]() {
        const _0x42b415 = a0_0x24a9a6;
        return [
            'integer',
            'float',
            'monetary'
        ][_0x42b415(0x157)](this[_0x42b415(0x15f)]);
    }
    get [a0_0x24a9a6(0x177)]() {
        return this['field_type'] === 'boolean';
    }
    ['format_value'](_0x177299) {
        if (_0x177299 === null || _0x177299 === undefined)
            return '';
        switch (this['field_type']) {
        case 'integer':
            return parseInt(_0x177299) || 0x0;
        case 'float':
        case 'monetary':
            return parseFloat(_0x177299) || 0x0;
        case 'boolean':
            return !!_0x177299;
        case 'date':
        case 'datetime':
            return _0x177299;
        default:
            return String(_0x177299);
        }
    }
    [a0_0x24a9a6(0x168)](_0x12831e) {
        const _0x2639ca = a0_0x24a9a6, _0x25f2cc = {
                'integer': [
                    'sum',
                    'avg',
                    'count',
                    'min',
                    'max'
                ],
                'float': [
                    'sum',
                    'avg',
                    'count',
                    'min',
                    'max'
                ],
                'monetary': [
                    'sum',
                    'avg',
                    'count',
                    'min',
                    'max'
                ],
                'boolean': [
                    'count',
                    'bool_and',
                    'bool_or',
                    'every'
                ],
                'date': [
                    'count',
                    'min',
                    'max'
                ],
                'datetime': [
                    'count',
                    'min',
                    'max'
                ]
            }, _0xd75ca1 = _0x25f2cc[this[_0x2639ca(0x15f)]] || ['count'];
        return _0xd75ca1[_0x2639ca(0x157)](_0x12831e);
    }
    [a0_0x24a9a6(0x165)]() {
        const _0x17b8e2 = a0_0x24a9a6;
        return {
            'field_name': this['field_name'],
            'alias': this[_0x17b8e2(0x176)],
            'title': this[_0x17b8e2(0x166)],
            'field_type': this[_0x17b8e2(0x15f)],
            'measure': this['is_measure'],
            'category': this[_0x17b8e2(0x170)],
            'group_by': this['is_group_by'],
            'column_aggregation': this[_0x17b8e2(0x16d)],
            'series_type': this[_0x17b8e2(0x169)],
            'hidden': this['hidden'],
            ...this['field_data']
        };
    }
    ['get_raw_data']() {
        const _0x58698d = a0_0x24a9a6;
        return this[_0x58698d(0x156)];
    }
    [a0_0x24a9a6(0x158)]() {
        const _0x1e8d23 = a0_0x24a9a6;
        return new Field({ ...this[_0x1e8d23(0x156)] });
    }
    [a0_0x24a9a6(0x16e)](_0x2a69f6) {
        const _0x1e07b1 = a0_0x24a9a6;
        return Object[_0x1e07b1(0x15a)](this['field_data'], _0x2a69f6), this;
    }
    [a0_0x24a9a6(0x159)]() {
        const _0x28453d = a0_0x24a9a6;
        return this[_0x28453d(0x166)] || this[_0x28453d(0x17b)];
    }
}