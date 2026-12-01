/**
 * @param {number} n
 * @param {number} a
 * @param {number} b
 * @param {number} c
 * @return {number}
 */
var nthUglyNumber = function(n, a, b, c) {
    // GCD
    function gcd(x, y) {
        while (y !== 0n) {
            let temp = y;
            y = x % y;
            x = temp;
        }
        return x;
    }

    // LCM
    function lcm(x, y) {
        return (x / gcd(x, y)) * y;
    }

    a = BigInt(a);
    b = BigInt(b);
    c = BigInt(c);
    n = BigInt(n);

    const ab = lcm(a, b);
    const bc = lcm(b, c);
    const ac = lcm(a, c);
    const abc = lcm(ab, c);

    // Count ugly numbers <= x
    function count(x) {
        return x / a
             + x / b
             + x / c
             - x / ab
             - x / bc
             - x / ac
             + x / abc;
    }

    let left = 1n;
    let right = n * (a < b ? (a < c ? a : c) : (b < c ? b : c));

    while (left < right) {
        let mid = left + (right - left) / 2n;

        if (count(mid) >= n) {
            right = mid;
        } else {
            left = mid + 1n;
        }
    }

    return Number(left);
};