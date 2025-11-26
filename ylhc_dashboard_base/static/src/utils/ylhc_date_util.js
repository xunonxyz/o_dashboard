/** @odoo-module alias=ylhc_dashboard.date_util **/
function a0_0x1c88() {
    const _0x2c1d6f = [
        '1296732ZzPkje',
        'format',
        '1224KOekam',
        'add',
        'subtract',
        'endOf',
        '643884GWICRt',
        '32824axiYyp',
        '1200dWWkPz',
        'startOf',
        '15604praiiV',
        '1610200steEWg',
        '1142220MSGaws',
        '14mqDaIa',
        '720034AafYCr'
    ];
    a0_0x1c88 = function () {
        return _0x2c1d6f;
    };
    return a0_0x1c88();
}
function a0_0xb82b(_0x517356, _0x1601fb) {
    const _0x1c8846 = a0_0x1c88();
    return a0_0xb82b = function (_0xb82b, _0x2d1ddb) {
        _0xb82b = _0xb82b - 0xbe;
        let _0x10c030 = _0x1c8846[_0xb82b];
        return _0x10c030;
    }, a0_0xb82b(_0x517356, _0x1601fb);
}
const a0_0x103197 = a0_0xb82b;
(function (_0x4e0ba2, _0x2a0f0c) {
    const _0x355bbf = a0_0xb82b, _0x382f97 = _0x4e0ba2();
    while (!![]) {
        try {
            const _0x381382 = parseInt(_0x355bbf(0xc3)) / 0x1 + parseInt(_0x355bbf(0xcb)) / 0x2 + parseInt(_0x355bbf(0xc9)) / 0x3 + -parseInt(_0x355bbf(0xc7)) / 0x4 * (parseInt(_0x355bbf(0xc5)) / 0x5) + -parseInt(_0x355bbf(0xcc)) / 0x6 * (-parseInt(_0x355bbf(0xca)) / 0x7) + parseInt(_0x355bbf(0xc4)) / 0x8 * (-parseInt(_0x355bbf(0xbf)) / 0x9) + parseInt(_0x355bbf(0xc8)) / 0xa;
            if (_0x381382 === _0x2a0f0c)
                break;
            else
                _0x382f97['push'](_0x382f97['shift']());
        } catch (_0x26a6a7) {
            _0x382f97['push'](_0x382f97['shift']());
        }
    }
}(a0_0x1c88, 0x76149));
function get_this_year() {
    const _0x4145f2 = a0_0xb82b;
    let _0x157b1f = moment(), _0x7bb818 = moment(_0x157b1f)['startOf']('year'), _0x2b651f = moment(_0x157b1f)[_0x4145f2(0xc2)]('year');
    return [
        _0x7bb818[_0x4145f2(0xbe)]('YYYY-MM-DD HH:mm:ss'),
        _0x2b651f[_0x4145f2(0xbe)]('YYYY-MM-DD HH:mm:ss')
    ];
}
function get_this_month() {
    const _0x17938e = a0_0xb82b;
    let _0xabaa58 = moment(), _0x470e82 = moment(_0xabaa58)['startOf']('month'), _0x28f530 = moment(_0xabaa58)[_0x17938e(0xc2)]('month');
    return [
        _0x470e82['format']('YYYY-MM-DD HH:mm:ss'),
        _0x28f530[_0x17938e(0xbe)]('YYYY-MM-DD HH:mm:ss')
    ];
}
function get_this_week() {
    const _0x3db1a3 = a0_0xb82b;
    let _0x2ca7bd = moment(), _0x45e672 = moment(_0x2ca7bd)['startOf']('week'), _0x1e4b9d = moment(_0x2ca7bd)[_0x3db1a3(0xc2)]('week');
    return [
        _0x45e672[_0x3db1a3(0xbe)]('YYYY-MM-DD HH:mm:ss'),
        _0x1e4b9d[_0x3db1a3(0xbe)]('YYYY-MM-DD HH:mm:ss')
    ];
}
function get_today() {
    const _0x2238f0 = a0_0xb82b;
    let _0x5af81 = moment(), _0x4ba34d = moment(_0x5af81)[_0x2238f0(0xc6)]('day'), _0x6f4099 = moment(_0x5af81)[_0x2238f0(0xc2)]('day');
    return [
        _0x4ba34d[_0x2238f0(0xbe)]('YYYY-MM-DD HH:mm:ss'),
        _0x6f4099[_0x2238f0(0xbe)]('YYYY-MM-DD HH:mm:ss')
    ];
}
function get_next_year() {
    const _0x40c95a = a0_0xb82b;
    let _0x4d2246 = moment(), _0x5d0aa9 = moment(_0x4d2246)[_0x40c95a(0xc0)](0x1, 'year')['startOf']('year'), _0x49383f = moment(_0x4d2246)[_0x40c95a(0xc0)](0x1, 'year')['endOf']('year');
    return [
        _0x5d0aa9[_0x40c95a(0xbe)]('YYYY-MM-DD HH:mm:ss'),
        _0x49383f[_0x40c95a(0xbe)]('YYYY-MM-DD HH:mm:ss')
    ];
}
function get_next_month() {
    const _0x4138de = a0_0xb82b;
    let _0x314abf = moment(), _0x30ae99 = moment(_0x314abf)['add'](0x1, 'month')['startOf']('month'), _0x2c398f = moment(_0x314abf)[_0x4138de(0xc0)](0x1, 'month')[_0x4138de(0xc2)]('month');
    return [
        _0x30ae99[_0x4138de(0xbe)]('YYYY-MM-DD HH:mm:ss'),
        _0x2c398f[_0x4138de(0xbe)]('YYYY-MM-DD HH:mm:ss')
    ];
}
function get_next_week() {
    const _0x1d10fb = a0_0xb82b;
    let _0x44e09a = moment(), _0x5a9b53 = moment(_0x44e09a)[_0x1d10fb(0xc0)](0x1, 'week')[_0x1d10fb(0xc6)]('week'), _0x42ffcf = moment(_0x44e09a)[_0x1d10fb(0xc0)](0x1, 'week')[_0x1d10fb(0xc2)]('week');
    return [
        _0x5a9b53[_0x1d10fb(0xbe)]('YYYY-MM-DD HH:mm:ss'),
        _0x42ffcf[_0x1d10fb(0xbe)]('YYYY-MM-DD HH:mm:ss')
    ];
}
function get_tomorrow() {
    const _0x5551b8 = a0_0xb82b;
    let _0x4d7d12 = moment(), _0x2a192f = moment(_0x4d7d12)['add'](0x1, 'day')[_0x5551b8(0xc6)]('day'), _0x45e946 = moment(_0x4d7d12)[_0x5551b8(0xc0)](0x1, 'day')[_0x5551b8(0xc2)]('day');
    return [
        _0x2a192f[_0x5551b8(0xbe)]('YYYY-MM-DD HH:mm:ss'),
        _0x45e946[_0x5551b8(0xbe)]('YYYY-MM-DD HH:mm:ss')
    ];
}
function get_last_year() {
    const _0x10568c = a0_0xb82b;
    let _0x34c4ef = moment(), _0x4c45e3 = moment(_0x34c4ef)[_0x10568c(0xc1)](0x1, 'year')['startOf']('year'), _0x9d581 = moment(_0x34c4ef)['subtract'](0x1, 'year')[_0x10568c(0xc2)]('year');
    return [
        _0x4c45e3[_0x10568c(0xbe)]('YYYY-MM-DD HH:mm:ss'),
        _0x9d581[_0x10568c(0xbe)]('YYYY-MM-DD HH:mm:ss')
    ];
}
function get_last_month() {
    const _0x3694c1 = a0_0xb82b;
    let _0x3d54b5 = moment(), _0x2f6922 = moment(_0x3d54b5)[_0x3694c1(0xc1)](0x1, 'month')[_0x3694c1(0xc6)]('month'), _0x144867 = moment(_0x3d54b5)['subtract'](0x1, 'month')['endOf']('month');
    return [
        _0x2f6922['format']('YYYY-MM-DD HH:mm:ss'),
        _0x144867[_0x3694c1(0xbe)]('YYYY-MM-DD HH:mm:ss')
    ];
}
function get_last_week() {
    const _0x146ac9 = a0_0xb82b;
    let _0x2b5621 = moment(), _0x44b777 = moment(_0x2b5621)[_0x146ac9(0xc1)](0x1, 'week')[_0x146ac9(0xc6)]('week'), _0x504b66 = moment(_0x2b5621)[_0x146ac9(0xc1)](0x1, 'week')[_0x146ac9(0xc2)]('week');
    return [
        _0x44b777['format']('YYYY-MM-DD'),
        _0x504b66[_0x146ac9(0xbe)]('YYYY-MM-DD')
    ];
}
function get_yesterday() {
    const _0x2ac0f0 = a0_0xb82b;
    let _0x18ab58 = moment(), _0x506409 = moment(_0x18ab58)[_0x2ac0f0(0xc1)](0x1, 'day')['startOf']('day'), _0x3a82c8 = moment(_0x18ab58)['subtract'](0x1, 'day')['endOf']('day');
    return [
        _0x506409[_0x2ac0f0(0xbe)]('YYYY-MM-DD HH:mm:ss'),
        _0x3a82c8['format']('YYYY-MM-DD HH:mm:ss')
    ];
}
function get_last_7_days() {
    const _0x2f7d9e = a0_0xb82b;
    let _0x3d4043 = moment(), _0x510fe3 = moment(_0x3d4043)['subtract'](0x7, 'day')['startOf']('day'), _0x130703 = moment(_0x3d4043)[_0x2f7d9e(0xc2)]('day');
    return [
        _0x510fe3[_0x2f7d9e(0xbe)]('YYYY-MM-DD HH:mm:ss'),
        _0x130703[_0x2f7d9e(0xbe)]('YYYY-MM-DD HH:mm:ss')
    ];
}
function get_last_30_days() {
    const _0x303fd6 = a0_0xb82b;
    let _0x229d0a = moment(), _0x3dab97 = moment(_0x229d0a)[_0x303fd6(0xc1)](0x1e, 'day')['startOf']('day'), _0x103ae9 = moment(_0x229d0a)[_0x303fd6(0xc2)]('day');
    return [
        _0x3dab97[_0x303fd6(0xbe)]('YYYY-MM-DD HH:mm:ss'),
        _0x103ae9[_0x303fd6(0xbe)]('YYYY-MM-DD HH:mm:ss')
    ];
}
function get_last_90_days() {
    const _0x9de358 = a0_0xb82b;
    let _0x17d90b = moment(), _0x80e7c2 = moment(_0x17d90b)[_0x9de358(0xc1)](0x5a, 'day')[_0x9de358(0xc6)]('day'), _0x48c7f7 = moment(_0x17d90b)['endOf']('day');
    return [
        _0x80e7c2[_0x9de358(0xbe)]('YYYY-MM-DD HH:mm:ss'),
        _0x48c7f7['format']('YYYY-MM-DD HH:mm:ss')
    ];
}
function get_last_365_days() {
    const _0x5c62eb = a0_0xb82b;
    let _0x42d926 = moment(), _0x556709 = moment(_0x42d926)['subtract'](0x16d, 'day')[_0x5c62eb(0xc6)]('day'), _0x51673c = moment(_0x42d926)[_0x5c62eb(0xc2)]('day');
    return [
        _0x556709['format']('YYYY-MM-DD HH:mm:ss'),
        _0x51673c[_0x5c62eb(0xbe)]('YYYY-MM-DD HH:mm:ss')
    ];
}
function get_next_7_days() {
    const _0x436a3f = a0_0xb82b;
    let _0x22ce4e = moment(), _0x4e741f = moment(_0x22ce4e)[_0x436a3f(0xc6)]('day'), _0x2aabd3 = moment(_0x22ce4e)[_0x436a3f(0xc0)](0x7, 'day')[_0x436a3f(0xc2)]('day');
    return [
        _0x4e741f[_0x436a3f(0xbe)]('YYYY-MM-DD HH:mm:ss'),
        _0x2aabd3['format']('YYYY-MM-DD HH:mm:ss')
    ];
}
function get_next_30_days() {
    const _0x37fc97 = a0_0xb82b;
    let _0x32f7ed = moment(), _0x36bfdc = moment(_0x32f7ed)[_0x37fc97(0xc6)]('day'), _0x1f98b1 = moment(_0x32f7ed)[_0x37fc97(0xc0)](0x1e, 'day')[_0x37fc97(0xc2)]('day');
    return [
        _0x36bfdc[_0x37fc97(0xbe)]('YYYY-MM-DD HH:mm:ss'),
        _0x1f98b1[_0x37fc97(0xbe)]('YYYY-MM-DD HH:mm:ss')
    ];
}
function get_next_90_days() {
    const _0x2d380b = a0_0xb82b;
    let _0x193204 = moment(), _0x4a8c92 = moment(_0x193204)[_0x2d380b(0xc6)]('day'), _0x38d274 = moment(_0x193204)['add'](0x5a, 'day')[_0x2d380b(0xc2)]('day');
    return [
        _0x4a8c92[_0x2d380b(0xbe)]('YYYY-MM-DD HH:mm:ss'),
        _0x38d274[_0x2d380b(0xbe)]('YYYY-MM-DD HH:mm:ss')
    ];
}
function get_next_365_days() {
    const _0x3abcef = a0_0xb82b;
    let _0x33d93e = moment(), _0x3abc73 = moment(_0x33d93e)[_0x3abcef(0xc6)]('day'), _0x24d135 = moment(_0x33d93e)[_0x3abcef(0xc0)](0x16d, 'day')[_0x3abcef(0xc2)]('day');
    return [
        _0x3abc73['format']('YYYY-MM-DD HH:mm:ss'),
        _0x24d135[_0x3abcef(0xbe)]('YYYY-MM-DD HH:mm:ss')
    ];
}
function get_this_month() {
    const _0x19fbf1 = a0_0xb82b;
    let _0x373e37 = moment(), _0x59307d = moment(_0x373e37)[_0x19fbf1(0xc6)]('month'), _0x274a8d = moment(_0x373e37)[_0x19fbf1(0xc2)]('month');
    return [
        _0x59307d[_0x19fbf1(0xbe)]('YYYY-MM-DD HH:mm:ss'),
        _0x274a8d[_0x19fbf1(0xbe)]('YYYY-MM-DD HH:mm:ss')
    ];
}
function get_this_week() {
    const _0x197f24 = a0_0xb82b;
    let _0x5deb87 = moment(), _0x293b15 = moment(_0x5deb87)[_0x197f24(0xc6)]('week'), _0x106bdc = moment(_0x5deb87)[_0x197f24(0xc2)]('week');
    return [
        _0x293b15[_0x197f24(0xbe)]('YYYY-MM-DD HH:mm:ss'),
        _0x106bdc[_0x197f24(0xbe)]('YYYY-MM-DD HH:mm:ss')
    ];
}
function get_today() {
    const _0xe87b81 = a0_0xb82b;
    let _0x3a90a5 = moment(), _0x108451 = moment(_0x3a90a5)[_0xe87b81(0xc6)]('day'), _0x2c6f03 = moment(_0x3a90a5)['endOf']('day');
    return [
        _0x108451[_0xe87b81(0xbe)]('YYYY-MM-DD HH:mm:ss'),
        _0x2c6f03[_0xe87b81(0xbe)]('YYYY-MM-DD HH:mm:ss')
    ];
}
function get_this_quarter() {
    const _0x1453f4 = a0_0xb82b;
    let _0x2f9de0 = moment(), _0x5ecdb8 = moment(_0x2f9de0)[_0x1453f4(0xc6)]('quarter'), _0x1aee75 = moment(_0x2f9de0)[_0x1453f4(0xc2)]('quarter');
    return [
        _0x5ecdb8[_0x1453f4(0xbe)]('YYYY-MM-DD HH:mm:ss'),
        _0x1aee75[_0x1453f4(0xbe)]('YYYY-MM-DD HH:mm:ss')
    ];
}
function get_last_quarter() {
    const _0xbd9fae = a0_0xb82b;
    let _0x1743d0 = moment(), _0xceca2a = moment(_0x1743d0)[_0xbd9fae(0xc1)](0x1, 'quarter')[_0xbd9fae(0xc6)]('quarter'), _0x41509e = moment(_0x1743d0)[_0xbd9fae(0xc1)](0x1, 'quarter')[_0xbd9fae(0xc2)]('quarter');
    return [
        _0xceca2a[_0xbd9fae(0xbe)]('YYYY-MM-DD HH:mm:ss'),
        _0x41509e[_0xbd9fae(0xbe)]('YYYY-MM-DD HH:mm:ss')
    ];
}
function get_next_quarter() {
    const _0x23e0b0 = a0_0xb82b;
    let _0x1561ec = moment(), _0x4f0a43 = moment(_0x1561ec)[_0x23e0b0(0xc0)](0x1, 'quarter')['startOf']('quarter'), _0xbfea44 = moment(_0x1561ec)['add'](0x1, 'quarter')[_0x23e0b0(0xc2)]('quarter');
    return [
        _0x4f0a43[_0x23e0b0(0xbe)]('YYYY-MM-DD HH:mm:ss'),
        _0xbfea44[_0x23e0b0(0xbe)]('YYYY-MM-DD HH:mm:ss')
    ];
}
function get_next_year() {
    const _0x172e86 = a0_0xb82b;
    let _0x1355da = moment(), _0x24dc96 = moment(_0x1355da)[_0x172e86(0xc0)](0x1, 'year')[_0x172e86(0xc6)]('year'), _0x92eda3 = moment(_0x1355da)[_0x172e86(0xc0)](0x1, 'year')[_0x172e86(0xc2)]('year');
    return [
        _0x24dc96[_0x172e86(0xbe)]('YYYY-MM-DD HH:mm:ss'),
        _0x92eda3[_0x172e86(0xbe)]('YYYY-MM-DD HH:mm:ss')
    ];
}
function get_last_month() {
    const _0x4f7ffb = a0_0xb82b;
    let _0x4008f7 = moment(), _0x474c1d = moment(_0x4008f7)[_0x4f7ffb(0xc1)](0x1, 'month')[_0x4f7ffb(0xc6)]('month'), _0xcfe135 = moment(_0x4008f7)[_0x4f7ffb(0xc1)](0x1, 'month')[_0x4f7ffb(0xc2)]('month');
    return [
        _0x474c1d['format']('YYYY-MM-DD HH:mm:ss'),
        _0xcfe135[_0x4f7ffb(0xbe)]('YYYY-MM-DD HH:mm:ss')
    ];
}
function get_last_week() {
    const _0x5ee0e4 = a0_0xb82b;
    let _0x532e03 = moment(), _0x5f4e84 = moment(_0x532e03)['subtract'](0x1, 'week')['startOf']('week'), _0x2548c1 = moment(_0x532e03)[_0x5ee0e4(0xc1)](0x1, 'week')[_0x5ee0e4(0xc2)]('week');
    return [
        _0x5f4e84[_0x5ee0e4(0xbe)]('YYYY-MM-DD HH:mm:ss'),
        _0x2548c1[_0x5ee0e4(0xbe)]('YYYY-MM-DD HH:mm:ss')
    ];
}
function get_last_7_days() {
    const _0x2af93b = a0_0xb82b;
    let _0x35cb54 = moment(), _0x5170cc = moment(_0x35cb54)['subtract'](0x7, 'day')[_0x2af93b(0xc6)]('day'), _0x2650cd = moment(_0x35cb54)[_0x2af93b(0xc2)]('day');
    return [
        _0x5170cc[_0x2af93b(0xbe)]('YYYY-MM-DD HH:mm:ss'),
        _0x2650cd['format']('YYYY-MM-DD HH:mm:ss')
    ];
}
function get_last_30_days() {
    const _0x55cbce = a0_0xb82b;
    let _0x4dcf30 = moment(), _0xb2b1cc = moment(_0x4dcf30)['subtract'](0x1e, 'day')['startOf']('day'), _0x4bc151 = moment(_0x4dcf30)[_0x55cbce(0xc2)]('day');
    return [
        _0xb2b1cc[_0x55cbce(0xbe)]('YYYY-MM-DD HH:mm:ss'),
        _0x4bc151[_0x55cbce(0xbe)]('YYYY-MM-DD HH:mm:ss')
    ];
}
function get_last_90_days() {
    const _0xe84518 = a0_0xb82b;
    let _0x37fa86 = moment(), _0x153a80 = moment(_0x37fa86)[_0xe84518(0xc1)](0x5a, 'day')[_0xe84518(0xc6)]('day'), _0x16b01d = moment(_0x37fa86)['endOf']('day');
    return [
        _0x153a80['format']('YYYY-MM-DD HH:mm:ss'),
        _0x16b01d[_0xe84518(0xbe)]('YYYY-MM-DD HH:mm:ss')
    ];
}
function get_last_365_days() {
    const _0x18e9f2 = a0_0xb82b;
    let _0x576751 = moment(), _0x337650 = moment(_0x576751)[_0x18e9f2(0xc1)](0x16d, 'day')[_0x18e9f2(0xc6)]('day'), _0x5cb2a9 = moment(_0x576751)[_0x18e9f2(0xc2)]('day');
    return [
        _0x337650[_0x18e9f2(0xbe)]('YYYY-MM-DD HH:mm:ss'),
        _0x5cb2a9['format']('YYYY-MM-DD HH:mm:ss')
    ];
}
let date_ranges = {
    'All Time': [
        moment('2010-01-01'),
        moment('2050-12-31')
    ],
    'This Year': [
        moment()['startOf']('year'),
        moment()[a0_0x103197(0xc2)]('year')
    ],
    'This Month': [
        moment()[a0_0x103197(0xc6)]('month'),
        moment()[a0_0x103197(0xc2)]('month')
    ],
    'This Week': [
        moment()['startOf']('week'),
        moment()[a0_0x103197(0xc2)]('week')
    ],
    'Today': [
        moment()[a0_0x103197(0xc6)]('day'),
        moment()[a0_0x103197(0xc2)]('day')
    ],
    'This Quarter': [
        moment()[a0_0x103197(0xc6)]('quarter'),
        moment()[a0_0x103197(0xc2)]('quarter')
    ],
    'Last Quarter': [
        moment()[a0_0x103197(0xc1)](0x1, 'quarter')[a0_0x103197(0xc6)]('quarter'),
        moment()[a0_0x103197(0xc1)](0x1, 'quarter')[a0_0x103197(0xc2)]('quarter')
    ],
    'Next Quarter': [
        moment()[a0_0x103197(0xc0)](0x1, 'quarter')[a0_0x103197(0xc6)]('quarter'),
        moment()['add'](0x1, 'quarter')['endOf']('quarter')
    ],
    'Next Year': [
        moment()[a0_0x103197(0xc0)](0x1, 'year')[a0_0x103197(0xc6)]('year'),
        moment()[a0_0x103197(0xc0)](0x1, 'year')['endOf']('year')
    ],
    'Last Month': [
        moment()[a0_0x103197(0xc1)](0x1, 'month')[a0_0x103197(0xc6)]('month'),
        moment()['subtract'](0x1, 'month')[a0_0x103197(0xc2)]('month')
    ],
    'Last Week': [
        moment()[a0_0x103197(0xc1)](0x1, 'week')['startOf']('week'),
        moment()['subtract'](0x1, 'week')[a0_0x103197(0xc2)]('week')
    ],
    'Last 7 Days': [
        moment()[a0_0x103197(0xc1)](0x7, 'day')[a0_0x103197(0xc6)]('day'),
        moment()[a0_0x103197(0xc2)]('day')
    ],
    'Last 30 Days': [
        moment()[a0_0x103197(0xc1)](0x1e, 'day')[a0_0x103197(0xc6)]('day'),
        moment()[a0_0x103197(0xc2)]('day')
    ],
    'Last 90 Days': [
        moment()[a0_0x103197(0xc1)](0x5a, 'day')[a0_0x103197(0xc6)]('day'),
        moment()[a0_0x103197(0xc2)]('day')
    ],
    'Last 365 Days': [
        moment()[a0_0x103197(0xc1)](0x16d, 'day')[a0_0x103197(0xc6)]('day'),
        moment()[a0_0x103197(0xc2)]('day')
    ],
    'Next Month': [
        moment()['add'](0x1, 'month')['startOf']('month'),
        moment()[a0_0x103197(0xc0)](0x1, 'month')[a0_0x103197(0xc2)]('month')
    ],
    'Next Week': [
        moment()[a0_0x103197(0xc0)](0x1, 'week')[a0_0x103197(0xc6)]('week'),
        moment()['add'](0x1, 'week')[a0_0x103197(0xc2)]('week')
    ],
    'Yesterday': [
        moment()[a0_0x103197(0xc1)](0x1, 'day')['startOf']('day'),
        moment()['subtract'](0x1, 'day')[a0_0x103197(0xc2)]('day')
    ],
    'Tomorrow': [
        moment()[a0_0x103197(0xc0)](0x1, 'day')['startOf']('day'),
        moment()[a0_0x103197(0xc0)](0x1, 'day')[a0_0x103197(0xc2)]('day')
    ]
};
export const date_utils = {
    'get_this_year': get_this_year,
    'get_this_month': get_this_month,
    'get_this_week': get_this_week,
    'get_today': get_today,
    'get_yesterday': get_yesterday,
    'get_tomorrow': get_tomorrow,
    'get_this_quarter': get_this_quarter,
    'get_last_quarter': get_last_quarter,
    'get_next_quarter': get_next_quarter,
    'get_next_year': get_next_year,
    'get_next_month': get_next_month,
    'get_next_week': get_next_week,
    'get_last_year': get_last_year,
    'get_last_month': get_last_month,
    'get_last_week': get_last_week,
    'get_last_7_days': get_last_7_days,
    'get_last_30_days': get_last_30_days,
    'get_last_90_days': get_last_90_days,
    'get_last_365_days': get_last_365_days,
    'get_next_7_days': get_next_7_days,
    'get_next_30_days': get_next_30_days,
    'get_next_90_days': get_next_90_days,
    'get_next_365_days': get_next_365_days,
    'date_ranges': date_ranges
};