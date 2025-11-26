const a0_0xed5928 = a0_0x43a8;
(function (_0xc887a5, _0x10f1d1) {
    const _0x4d5bd5 = a0_0x43a8, _0x5869ff = _0xc887a5();
    while (!![]) {
        try {
            const _0x50c618 = -parseInt(_0x4d5bd5(0x1a2)) / 0x1 * (parseInt(_0x4d5bd5(0x1ae)) / 0x2) + parseInt(_0x4d5bd5(0x1ad)) / 0x3 * (parseInt(_0x4d5bd5(0x19d)) / 0x4) + -parseInt(_0x4d5bd5(0x1a9)) / 0x5 + -parseInt(_0x4d5bd5(0x19f)) / 0x6 + -parseInt(_0x4d5bd5(0x1a5)) / 0x7 * (parseInt(_0x4d5bd5(0x1aa)) / 0x8) + -parseInt(_0x4d5bd5(0x1a0)) / 0x9 * (parseInt(_0x4d5bd5(0x1a4)) / 0xa) + parseInt(_0x4d5bd5(0x1a1)) / 0xb;
            if (_0x50c618 === _0x10f1d1)
                break;
            else
                _0x5869ff['push'](_0x5869ff['shift']());
        } catch (_0x40fe4d) {
            _0x5869ff['push'](_0x5869ff['shift']());
        }
    }
}(a0_0x5c61, 0xdf451));
import { BlockRegistry } from '@ylhc_dashboard_base/ylhc_block_registry';
import { _t } from '@web/core/l10n/translation';
function a0_0x5c61() {
    const _0x2e0fc4 = [
        '26446BlemHV',
        'parent',
        'add',
        'setStyle',
        '7390630HfnQBO',
        '2840UIrePv',
        'getSelected',
        'getStyle',
        '112983FGfFjF',
        '180TKEmKw',
        'forEach',
        '192zFkspM',
        'Commands',
        '4231422RGqyBC',
        '4581adNypV',
        '43947079vSPpQq',
        '4414ZExioA',
        'components',
        '18990aeMYCe'
    ];
    a0_0x5c61 = function () {
        return _0x2e0fc4;
    };
    return a0_0x5c61();
}
export function builder(_0x1dc51a, _0x3d45ef) {
    const _0x953643 = a0_0x43a8, _0x4163d1 = _0x1dc51a[_0x953643(0x19e)];
    _0x4163d1[_0x953643(0x1a7)]('z-index-up', {
        'run'(_0x572f48, _0x561f3d, _0x215b39 = {}) {
            const _0x3cba2d = _0x953643, _0x310b2d = _0x572f48[_0x3cba2d(0x1ab)]();
            if (_0x310b2d) {
                const _0x29624f = parseInt(_0x310b2d['getStyle']()['z-index'] || '0');
                _0x310b2d[_0x3cba2d(0x1a8)]({ 'z-index': _0x29624f + 0x1 });
            }
        }
    }), _0x4163d1['add']('z-index-down', {
        'run'(_0x3ca92f, _0x118dbe, _0x580228 = {}) {
            const _0x30d5d8 = _0x953643, _0x129f1f = _0x3ca92f[_0x30d5d8(0x1ab)]();
            if (_0x129f1f) {
                const _0x5ad666 = parseInt(_0x129f1f[_0x30d5d8(0x1ac)]()['z-index'] || '0');
                _0x129f1f[_0x30d5d8(0x1a8)]({ 'z-index': Math['max'](0x0, _0x5ad666 - 0x1) });
            }
        }
    }), _0x4163d1[_0x953643(0x1a7)]('z-index-top', {
        'run'(_0xdc4a8e, _0x586aa6, _0xd98d5a = {}) {
            const _0x46e036 = _0x953643, _0x307321 = _0xdc4a8e[_0x46e036(0x1ab)]();
            if (_0x307321) {
                const _0x1ecec1 = _0x307321[_0x46e036(0x1a6)]();
                if (_0x1ecec1) {
                    const _0x3adb31 = _0x1ecec1['components']();
                    let _0x358f80 = 0x0;
                    _0x3adb31[_0x46e036(0x19c)](_0x144f64 => {
                        const _0x48226d = _0x46e036, _0x55f56a = parseInt(_0x144f64[_0x48226d(0x1ac)]()['z-index'] || '0');
                        if (_0x55f56a > _0x358f80)
                            _0x358f80 = _0x55f56a;
                    }), _0x307321['setStyle']({ 'z-index': _0x358f80 + 0x1 });
                }
            }
        }
    }), _0x4163d1[_0x953643(0x1a7)]('z-index-bottom', {
        'run'(_0x196e69, _0x324d69, _0x20a63d = {}) {
            const _0x15c422 = _0x953643, _0x33f1ca = _0x196e69['getSelected']();
            if (_0x33f1ca) {
                const _0x7af0cf = _0x33f1ca[_0x15c422(0x1a6)]();
                if (_0x7af0cf) {
                    const _0x5506e1 = _0x7af0cf[_0x15c422(0x1a3)]();
                    let _0x263dc9 = 0x0;
                    _0x5506e1['forEach'](_0xb0b69d => {
                        const _0x1e83f6 = parseInt(_0xb0b69d['getStyle']()['z-index'] || '0');
                        if (_0x1e83f6 < _0x263dc9)
                            _0x263dc9 = _0x1e83f6;
                    }), _0x33f1ca['setStyle']({ 'z-index': _0x263dc9 - 0x1 });
                }
            }
        }
    });
}
function a0_0x43a8(_0x5516a7, _0x1047b9) {
    const _0x5c61f9 = a0_0x5c61();
    return a0_0x43a8 = function (_0x43a894, _0x2d92b6) {
        _0x43a894 = _0x43a894 - 0x19c;
        let _0x42e968 = _0x5c61f9[_0x43a894];
        return _0x42e968;
    }, a0_0x43a8(_0x5516a7, _0x1047b9);
}
BlockRegistry[a0_0xed5928(0x1a7)]('z-index', builder);