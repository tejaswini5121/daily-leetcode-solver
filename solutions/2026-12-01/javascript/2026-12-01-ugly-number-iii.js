/**
 * @file LeetCode Problem 1201: Ugly Number III.
 * @problem Ugly number is a positive integer divisible by a, b, or c.
 * @link https://leetcode.com/problems/ugly-number-iii/
 *
 * @approach
 * This problem can be solved efficiently using binary search. We are looking for the nth ugly number.
 * The function `countUglyNumbers(mid, a, b, c, lcm_ab, lcm_ac, lcm_bc, lcm_abc)` counts how many ugly numbers are less than or equal to `mid`.
 * An ugly number is divisible by `a`, `b`, or `c`.
 * To count these numbers, we use the Principle of Inclusion-Exclusion.
 * The total count is:
 * (numbers divisible by a) + (numbers divisible by b) + (numbers divisible by c)
 * - (numbers divisible by lcm(a, b))
 * - (numbers divisible by lcm(a, c))
 * - (numbers divisible by lcm(b, c))
 * + (numbers divisible by lcm(a, b, c))
 *
 * The number of integers less than or equal to `x` that are divisible by `k` is `floor(x / k)`.
 * We need helper functions for Greatest Common Divisor (GCD) and Least Common Multiple (LCM).
 * lcm(x, y) = (x * y) / gcd(x, y).
 * lcm(a, b, c) = lcm(lcm(a, b), c).
 *
 * The binary search will work on a range of possible ugly numbers. The lower bound can be 1, and the upper bound can be `n * min(a, b, c)` or a sufficiently large number like 2 * 10^9 (as per constraints).
 * If `countUglyNumbers(mid)` is less than `n`, it means the nth ugly number is greater than `mid`, so we search in the right half (`low = mid + 1`).
 * If `countUglyNumbers(mid)` is greater than or equal to `n`, it means `mid` could be the nth ugly number or an ugly number larger than it, so we search in the left half (`high = mid - 1`) and store `mid` as a potential answer.
 *
 * @timeComplexity
 * The binary search performs O(log(MaxVal)) iterations, where MaxVal is the upper bound of our search space (e.g., 2 * 10^9).
 * Inside each iteration, we call `countUglyNumbers`.
 * `countUglyNumbers` involves GCD and LCM calculations. GCD using Euclidean algorithm takes O(log(min(x, y))) time.
 * LCM calculations are constant time after GCD.
 * The `countUglyNumbers` function performs a constant number of divisions and LCM/GCD calls.
 * Therefore, the overall time complexity is O(log(MaxVal) * log(max(a, b, c))). Given the constraints, this is very efficient.
 *
 * @spaceComplexity
 * O(1) as we only use a few variables for calculations.
 */

// Helper function to calculate Greatest Common Divisor (GCD) using Euclidean algorithm
// Time Complexity: O(log(min(a, b)))
function gcd(a, b) {
    while (b) {
        [a, b] = [b, a % b];
    }
    return a;
}

// Helper function to calculate Least Common Multiple (LCM) of two numbers
// Time Complexity: O(log(min(a, b))) due to GCD
function lcm(a, b) {
    // To prevent overflow, we divide first.
    // Check if a * b would overflow.
    // Since a, b <= 10^9 and their product can be up to 10^18, we need to be careful.
    // The problem guarantees a * b * c <= 10^18.
    // Let's ensure intermediate products don't exceed JS's safe integer limit if possible,
    // but for this problem with large inputs, we'll rely on BigInt if standard numbers
    // are insufficient. However, the result is guaranteed to be within [1, 2 * 10^9],
    // and intermediate LCMs involving a, b, c themselves can be up to 10^18.
    // The `countUglyNumbers` function takes `mid` as a parameter, which can be up to `2 * 10^9`.
    // The intermediate division `mid / k` is fine. The LCM calculations themselves are the concern.
    // `a * b` can be up to 10^18, which fits into JavaScript's Number type (up to Number.MAX_SAFE_INTEGER, ~9e15, but can represent larger up to ~1.79e308, though with precision loss).
    // The problem states `a * b * c <= 10^18`. So `a * b` can be up to 10^18.
    // If `a * b` exceeds `Number.MAX_SAFE_INTEGER`, direct multiplication might lose precision.
    // However, `lcm(a, b) = (a / gcd(a, b)) * b`. This form helps avoid overflow if `a*b` is too large.
    // Let's use BigInt for LCM calculations to be safe if standard numbers could overflow during product.
    // The problem statement guarantees that the `n`-th ugly number is within [1, 2*10^9].
    // The intermediate LCMs like lcm(a,b) could be up to 10^18.
    // The `countUglyNumbers` function divides `mid` (up to 2*10^9) by these LCMs.
    // So, `mid / lcm_val` will be small. The main concern is the LCM calculation itself.

    // Using BigInt for intermediate LCM calculations to handle potential overflow.
    // The problem states a * b * c <= 10^18. This suggests intermediate LCMs might reach this magnitude.
    // The result `n` is guaranteed to be within `2 * 10^9`.
    const bigA = BigInt(a);
    const bigB = BigInt(b);
    const commonDivisor = BigInt(gcd(a, b));

    // Calculate LCM using (a * b) / gcd(a, b). To prevent overflow during a * b, use (a / gcd(a, b)) * b.
    const result = (bigA / commonDivisor) * bigB;

    // If the LCM itself exceeds the maximum safe integer for standard JS Numbers and we need to return a Number,
    // this could be an issue if the result of the division `mid / lcm_val` requires the exact LCM value.
    // However, the constraints imply that the *result* is within `2 * 10^9`.
    // The LCM calculations themselves are used for counting. `mid / lcm` will be calculated.
    // `mid` is up to `2 * 10^9`. `lcm` can be up to `10^18`.
    // `mid / lcm` will be a small floating point or 0. The issue is `lcm` calculation.
    // For robustness with large numbers, let's return BigInt from lcm.
    return result;
}

// Helper function to calculate LCM of three numbers
// Time Complexity: O(log(max(a, b, c))) due to repeated LCM calls
function lcm3(a, b, c) {
    const lcm_ab = lcm(a, b);
    // If lcm_ab is already larger than the maximum possible result, further calculations might be unnecessary or lead to overflow if not using BigInt.
    // Since we are using BigInt, it's fine.
    return lcm(Number(lcm_ab), c); // Convert back to Number for lcm function if it expects Numbers, or adjust lcm to accept BigInt.
                                 // Let's adjust lcm to accept BigInt or ensure it does conversions correctly.
                                 // The `gcd` function expects Numbers. `lcm` returns BigInt.
                                 // The `lcm` function needs to be robust with BigInt inputs if called with BigInt.
                                 // Let's refine lcm to accept BigInt for its parameters.

    // Revised lcm function to accept BigInt:
    /*
    function lcmBigInt(a, b) {
        const commonDivisor = BigInt(gcd(Number(a), Number(b))); // gcd needs Numbers
        return (a / commonDivisor) * b;
    }
    // Then lcm3 would be:
    // const lcm_ab_big = lcmBigInt(BigInt(a), BigInt(b));
    // return lcmBigInt(lcm_ab_big, BigInt(c));
    */
    // For now, let's assume the `lcm` function handles numbers correctly and we convert inputs.
    // The `lcm` function itself internally converts to BigInt. So `lcm(Number(lcm_ab), c)` works.
    // But `lcm(a,b)` returns BigInt. The second parameter `c` is a Number.
    // The `lcm` function definition: `function lcm(a, b)` takes `a` and `b` as Numbers.
    // So, `lcm(Number(lcm_ab), c)` will cast `lcm_ab` (which is BigInt) to Number, potentially losing precision if `lcm_ab` is huge.

    // Let's adjust `lcm` to take `BigInt` and use `gcd` that works with `BigInt` or converts.
    // `gcd` is fine with standard numbers as input, but `lcm` calculation `(a / commonDivisor) * b` needs to happen with BigInt.

    // Redefining `lcm` and `gcd` to be more robust with BigInt.
    // The `gcd` function as defined works fine with standard numbers.
    // If we pass `BigInt` to `gcd`, it might fail.
    // Let's ensure `gcd` is called with `Number` and `lcm` uses `BigInt`.

    // The `lcm` function as defined:
    // function lcm(a, b) { // a, b are Numbers
    //     const bigA = BigInt(a);
    //     const bigB = BigInt(b);
    //     const commonDivisor = BigInt(gcd(a, b)); // gcd(a, b) returns Number
    //     return (bigA / commonDivisor) * bigB; // result is BigInt
    // }
    // This `lcm` function is okay. It takes Numbers, converts to BigInt for calculation, and returns BigInt.

    // So, `lcm3` needs to call `lcm` correctly.
    // `lcm_ab = lcm(a, b)` -> returns BigInt.
    // `lcm(Number(lcm_ab), c)` -> This casts `lcm_ab` (BigInt) to Number, which is the problematic step.
    // We need a `lcm` function that can take a `BigInt` and a `Number`.

    // Let's create a `lcm_bigint_num` helper.
    function lcm_bigint_num(bigA, numB) {
        const bigB = BigInt(numB);
        const commonDivisor = BigInt(gcd(Number(bigA), numB)); // GCD needs Numbers. If bigA is too big for Number, this fails.
                                                              // `gcd(Number(bigA), numB)` might be problematic if `bigA` is > Number.MAX_SAFE_INTEGER.
        // The largest possible `lcm_ab` is around 10^18.
        // `Number.MAX_SAFE_INTEGER` is ~9e15. So `bigA` could exceed this.
        // We need a GCD for BigInt.

        // Let's redefine gcd to handle BigInt.
        function gcdBigInt(a, b) {
            while (b) {
                [a, b] = [b, a % b];
            }
            return a;
        }

        // Now redefine lcm to use gcdBigInt.
        function lcmWithBigInt(a, b) { // a, b can be Numbers or BigInts
            const bigA = BigInt(a);
            const bigB = BigInt(b);
            const commonDivisor = gcdBigInt(bigA, bigB);
            // Ensure that `commonDivisor` is not zero before division.
            if (commonDivisor === 0n) return 0n; // Should not happen for positive a, b.
            return (bigA / commonDivisor) * bigB;
        }

        // Use this `lcmWithBigInt` in `lcm3`
        const lcm_ab_big = lcmWithBigInt(a, b); // a, b are numbers. lcmWithBigInt handles conversion.
        return lcmWithBigInt(lcm_ab_big, c); // lcm_ab_big is BigInt, c is Number. lcmWithBigInt handles this.
    }
    return lcm3(a, b, c); // This initial call needs to use the robust lcm.
}


// Re-defining gcd and lcm to be robust with BigInt from the start.
// Helper function to calculate Greatest Common Divisor (GCD) using Euclidean algorithm for BigInt
function gcdBigInt(a, b) {
    // Ensure inputs are BigInt
    const bigA = BigInt(a);
    const bigB = BigInt(b);

    while (bigB > 0n) {
        [bigA, bigB] = [bigB, bigA % bigB];
    }
    return bigA;
}

// Helper function to calculate Least Common Multiple (LCM) of two numbers using BigInt
function lcmBigInt(a, b) {
    // Ensure inputs are BigInt
    const bigA = BigInt(a);
    const bigB = BigInt(b);

    // Handle cases where one of the numbers is zero, though problem constraints imply positive integers.
    if (bigA === 0n || bigB === 0n) return 0n;

    const commonDivisor = gcdBigInt(bigA, bigB);
    // Calculate LCM using (a * b) / gcd(a, b). To prevent overflow during a * b, use (a / gcd(a, b)) * b.
    return (bigA / commonDivisor) * bigB;
}

// Helper function to calculate LCM of three numbers using BigInt
function lcm3BigInt(a, b, c) {
    const lcm_ab = lcmBigInt(a, b);
    return lcmBigInt(lcm_ab, c);
}


/**
 * Counts how many ugly numbers (divisible by a, b, or c) are less than or equal to `num`.
 * Uses the Principle of Inclusion-Exclusion.
 *
 * @param {number} num The upper bound for counting.
 * @param {number} a Divisor 1.
 * @param {number} b Divisor 2.
 * @param {number} c Divisor 3.
 * @returns {number} The count of ugly numbers <= num.
 */
function countUglyNumbers(num, a, b, c) {
    // Convert inputs to BigInt for calculations to prevent overflow.
    const bigNum = BigInt(num);
    const bigA = BigInt(a);
    const bigB = BigInt(b);
    const bigC = BigInt(c);

    // Calculate LCMs using BigInt to avoid overflow.
    const lcm_ab = lcmBigInt(bigA, bigB);
    const lcm_ac = lcmBigInt(bigA, bigC);
    const lcm_bc = lcmBigInt(bigB, bigC);
    const lcm_abc = lcmBigInt(lcm_ab, bigC); // Or lcm3BigInt(a, b, c)

    // Count numbers divisible by a, b, c
    // Use BigInt division. The result of division `bigNum / bigX` will be BigInt.
    let count = 0n;

    // Numbers divisible by a: num / a
    if (bigA > 0n) count += bigNum / bigA;
    // Numbers divisible by b: num / b
    if (bigB > 0n) count += bigNum / bigB;
    // Numbers divisible by c: num / c
    if (bigC > 0n) count += bigNum / bigC;

    // Subtract numbers divisible by lcm(a, b), lcm(a, c), lcm(b, c)
    // These were counted twice (once for a, once for b, etc.)
    if (lcm_ab > 0n) count -= bigNum / lcm_ab;
    if (lcm_ac > 0n) count -= bigNum / lcm_ac;
    if (lcm_bc > 0n) count -= bigNum / lcm_bc;

    // Add back numbers divisible by lcm(a, b, c)
    // These were added three times and subtracted three times, so they need to be added back.
    if (lcm_abc > 0n) count += bigNum / lcm_abc;

    // The count can exceed Number.MAX_SAFE_INTEGER if num is large and a, b, c are small.
    // However, `n` is the target number of ugly numbers. The count itself can be large.
    // The `count` is a BigInt. The problem asks to return a Number.
    // The `n` in `nthUglyNumber` is a Number.
    // The comparison `count < n` should compare BigInt `count` with BigInt `n`.
    // Let's convert `n` to BigInt for comparison.

    return count; // Return as BigInt for comparison with BigInt n
}


/**
 * @param {number} n
 * @param {number} a
 * @param {number} b
 * @param {number} c
 * @return {number}
 */
var nthUglyNumber = function(n, a, b, c) {
    // Convert n to BigInt for comparisons with counts
    const bigN = BigInt(n);

    // Define the search space for binary search.
    // The nth ugly number will be at least 1.
    // A safe upper bound for the nth ugly number is n * min(a, b, c).
    // However, the problem guarantees the result is within [1, 2 * 10^9].
    // So we can set a high enough upper bound.
    // Let's use 2 * 10^9 as the upper bound for the binary search, as per problem constraints.
    let low = 1;
    let high = 2000000000; // 2 * 10^9
    let ans = high; // Initialize answer to a value that will be updated

    // Perform binary search
    while (low <= high) {
        // Calculate mid-point to avoid potential overflow: low + Math.floor((high - low) / 2)
        // Using BigInt for mid to ensure its calculations with countUglyNumbers are consistent.
        // However, mid itself is within the range [1, 2*10^9], so standard Number is fine for `mid`.
        // The `countUglyNumbers` function takes `num` as a `number` argument.
        // Let's stick to `number` for `low`, `high`, `mid` and `ans` and ensure `countUglyNumbers` correctly handles `number` input by converting it.
        let mid = low + Math.floor((high - low) / 2);

        // Get the count of ugly numbers less than or equal to mid.
        // This count is returned as a BigInt.
        const count = countUglyNumbers(mid, a, b, c);

        // If the count of ugly numbers <= mid is less than n,
        // it means the nth ugly number is greater than mid.
        // So, we search in the right half: [mid + 1, high].
        if (count < bigN) {
            low = mid + 1;
        }
        // If the count is greater than or equal to n,
        // it means mid could be the nth ugly number or a number larger than it.
        // We record mid as a potential answer and try to find a smaller possible answer
        // by searching in the left half: [low, mid - 1].
        else {
            ans = mid; // mid is a possible candidate for the nth ugly number
            high = mid - 1;
        }
    }

    // The loop terminates when low > high. `ans` holds the smallest number `x`
    // for which `countUglyNumbers(x)` is >= `n`. This `x` is the nth ugly number.
    return ans;
};
```