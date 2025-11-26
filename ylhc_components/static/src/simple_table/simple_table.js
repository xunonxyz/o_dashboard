/** @odoo-module **/
const a0_0xf3bed1 = a0_0xf003;
function a0_0xf003(_0x3bbf01, _0x374e6e) {
    const _0x56993e = a0_0x5699();
    return a0_0xf003 = function (_0xf003c8, _0x4227bd) {
        _0xf003c8 = _0xf003c8 - 0x9b;
        let _0x1cc303 = _0x56993e[_0xf003c8];
        return _0x1cc303;
    }, a0_0xf003(_0x3bbf01, _0x374e6e);
}
(function (_0x45f174, _0x36fba5) {
    const _0x9a0e9b = a0_0xf003, _0x3350c2 = _0x45f174();
    while (!![]) {
        try {
            const _0x5d6d78 = parseInt(_0x9a0e9b(0xaa)) / 0x1 + parseInt(_0x9a0e9b(0x9f)) / 0x2 * (-parseInt(_0x9a0e9b(0xa1)) / 0x3) + -parseInt(_0x9a0e9b(0xb3)) / 0x4 * (-parseInt(_0x9a0e9b(0xb9)) / 0x5) + -parseInt(_0x9a0e9b(0xb1)) / 0x6 + parseInt(_0x9a0e9b(0xa2)) / 0x7 * (parseInt(_0x9a0e9b(0xa4)) / 0x8) + parseInt(_0x9a0e9b(0xa7)) / 0x9 * (-parseInt(_0x9a0e9b(0xb8)) / 0xa) + -parseInt(_0x9a0e9b(0xa5)) / 0xb * (-parseInt(_0x9a0e9b(0xac)) / 0xc);
            if (_0x5d6d78 === _0x36fba5)
                break;
            else
                _0x3350c2['push'](_0x3350c2['shift']());
        } catch (_0x3cadc1) {
            _0x3350c2['push'](_0x3350c2['shift']());
        }
    }
}(a0_0x5699, 0x8643f));
function a0_0x5699() {
    const _0x2a91e9 = [
        '2644741irNizN',
        'totalPages',
        '9LiEtAU',
        'currentPage',
        'template',
        '567558iaiHgs',
        'pages',
        '24gMVwTJ',
        'ceil',
        'value',
        'charAt',
        'datas',
        '1372482ZngjuK',
        'keys',
        '1687836mrQdvR',
        'paginatedData',
        'state',
        'onNextPage',
        'target',
        '486870QvMxGc',
        '5JIWkOd',
        'push',
        'onPageSelectChange',
        'pageSize',
        'slice',
        'columns',
        'setup',
        'props',
        '2041794cztzvt',
        'map',
        '3xCuUlW',
        '2645321pGvYcp',
        'length',
        '8mOsxId'
    ];
    a0_0x5699 = function () {
        return _0x2a91e9;
    };
    return a0_0x5699();
}
import {
    Component,
    useState,
    onWillUpdateProps
} from '@odoo/owl';
export class SimpleTable extends Component {
    static [a0_0xf3bed1(0xa9)] = 'ylhc_components.SimpleTable';
    static [a0_0xf3bed1(0x9e)] = {
        'datas': {
            'type': Array,
            'element': { 'type': Object }
        },
        'columns': {
            'type': Array,
            'element': {
                'type': Object,
                'shape': {
                    'field': String,
                    'label': String
                }
            },
            'optional': !![]
        },
        'pageSize': {
            'type': Number,
            'optional': !![]
        }
    };
    static ['defaultProps'] = { 'pageSize': 0xa };
    [a0_0xf3bed1(0x9d)]() {
        const _0x3dc2e9 = a0_0xf3bed1;
        debugger;
        this[_0x3dc2e9(0xb5)] = useState({
            'currentPage': 0x1,
            'pageSize': this['props'][_0x3dc2e9(0xbc)]
        });
        if (!this[_0x3dc2e9(0x9e)][_0x3dc2e9(0x9c)] && this[_0x3dc2e9(0x9e)]['datas'][_0x3dc2e9(0xa3)] > 0x0) {
            const _0x55c3fc = this['props'][_0x3dc2e9(0xb0)][0x0];
            this['columns'] = Object[_0x3dc2e9(0xb2)](_0x55c3fc)[_0x3dc2e9(0xa0)](_0x37cda2 => ({
                'field': _0x37cda2,
                'label': _0x37cda2[_0x3dc2e9(0xaf)](0x0)['toUpperCase']() + _0x37cda2[_0x3dc2e9(0x9b)](0x1)
            }));
        } else
            this['columns'] = this[_0x3dc2e9(0x9e)][_0x3dc2e9(0x9c)] || [];
        onWillUpdateProps(_0x23b4c6 => {
            const _0x48e13a = _0x3dc2e9;
            debugger;
            if (!_0x23b4c6[_0x48e13a(0x9c)] && _0x23b4c6['datas']['length'] > 0x0) {
                const _0x4f07bc = _0x23b4c6['datas'][0x0];
                this[_0x48e13a(0x9c)] = Object[_0x48e13a(0xb2)](_0x4f07bc)[_0x48e13a(0xa0)](_0x82f1b5 => ({
                    'field': _0x82f1b5,
                    'label': _0x82f1b5['charAt'](0x0)['toUpperCase']() + _0x82f1b5[_0x48e13a(0x9b)](0x1)
                }));
            } else
                this[_0x48e13a(0x9c)] = _0x23b4c6['columns'] || [];
        });
    }
    get ['totalPages']() {
        const _0x209b58 = a0_0xf3bed1;
        return Math[_0x209b58(0xad)](this['props']['datas'][_0x209b58(0xa3)] / this[_0x209b58(0xb5)]['pageSize']);
    }
    get [a0_0xf3bed1(0xb4)]() {
        const _0x199a67 = a0_0xf3bed1, _0x5749c7 = (this['state'][_0x199a67(0xa8)] - 0x1) * this['state'][_0x199a67(0xbc)], _0x194e2f = _0x5749c7 + this[_0x199a67(0xb5)][_0x199a67(0xbc)];
        return this[_0x199a67(0x9e)][_0x199a67(0xb0)]['slice'](_0x5749c7, _0x194e2f);
    }
    ['onPreviousPage']() {
        const _0x2fc5ee = a0_0xf3bed1;
        this[_0x2fc5ee(0xb5)][_0x2fc5ee(0xa8)] > 0x1 && this[_0x2fc5ee(0xb5)]['currentPage']--;
    }
    [a0_0xf3bed1(0xb6)]() {
        const _0x21b985 = a0_0xf3bed1;
        this['state'][_0x21b985(0xa8)] < this[_0x21b985(0xa6)] && this[_0x21b985(0xb5)][_0x21b985(0xa8)]++;
    }
    ['onPageChange'](_0x1ec6db) {
        const _0x242fa5 = a0_0xf3bed1;
        this[_0x242fa5(0xb5)][_0x242fa5(0xa8)] = _0x1ec6db;
    }
    [a0_0xf3bed1(0xbb)](_0x299bd6) {
        const _0xb649e1 = a0_0xf3bed1, _0x559cf8 = parseInt(_0x299bd6[_0xb649e1(0xb7)]['value']);
        !isNaN(_0x559cf8) && _0x559cf8 >= 0x1 && _0x559cf8 <= this[_0xb649e1(0xa6)] ? this[_0xb649e1(0xb5)][_0xb649e1(0xa8)] = _0x559cf8 : _0x299bd6[_0xb649e1(0xb7)][_0xb649e1(0xae)] = this[_0xb649e1(0xb5)][_0xb649e1(0xa8)];
    }
    get [a0_0xf3bed1(0xab)]() {
        const _0x71680f = a0_0xf3bed1, _0xb5be63 = this[_0x71680f(0xa6)], _0xee3fad = this[_0x71680f(0xb5)][_0x71680f(0xa8)], _0xdec8f7 = [];
        if (_0xb5be63 <= 0x7)
            for (let _0x45f0b1 = 0x1; _0x45f0b1 <= _0xb5be63; _0x45f0b1++) {
                _0xdec8f7['push']({
                    'number': _0x45f0b1,
                    'isEllipsis': ![]
                });
            }
        else {
            _0xdec8f7[_0x71680f(0xba)]({
                'number': 0x1,
                'isEllipsis': ![]
            });
            if (_0xee3fad <= 0x3) {
                for (let _0xfe4418 = 0x2; _0xfe4418 <= 0x4; _0xfe4418++) {
                    _0xdec8f7[_0x71680f(0xba)]({
                        'number': _0xfe4418,
                        'isEllipsis': ![]
                    });
                }
                _0xdec8f7['push']({
                    'number': null,
                    'isEllipsis': !![]
                }), _0xdec8f7[_0x71680f(0xba)]({
                    'number': _0xb5be63 - 0x1,
                    'isEllipsis': ![]
                }), _0xdec8f7[_0x71680f(0xba)]({
                    'number': _0xb5be63,
                    'isEllipsis': ![]
                });
            } else {
                if (_0xee3fad >= _0xb5be63 - 0x2) {
                    _0xdec8f7[_0x71680f(0xba)]({
                        'number': null,
                        'isEllipsis': !![]
                    });
                    for (let _0x1fae36 = _0xb5be63 - 0x3; _0x1fae36 <= _0xb5be63; _0x1fae36++) {
                        _0xdec8f7[_0x71680f(0xba)]({
                            'number': _0x1fae36,
                            'isEllipsis': ![]
                        });
                    }
                } else {
                    _0xdec8f7['push']({
                        'number': null,
                        'isEllipsis': !![]
                    });
                    for (let _0x333e04 = _0xee3fad - 0x1; _0x333e04 <= _0xee3fad + 0x1; _0x333e04++) {
                        _0xdec8f7['push']({
                            'number': _0x333e04,
                            'isEllipsis': ![]
                        });
                    }
                    _0xdec8f7['push']({
                        'number': null,
                        'isEllipsis': !![]
                    }), _0xdec8f7['push']({
                        'number': _0xb5be63,
                        'isEllipsis': ![]
                    });
                }
            }
        }
        return _0xdec8f7;
    }
}