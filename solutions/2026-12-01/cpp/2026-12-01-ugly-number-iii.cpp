// Problem: Ugly Number III
// Problem Link: https://leetcode.com/problems/ugly-number-iii/
//
// Summary: Find the nth positive integer divisible by a, b, or c.
//
// Approach:
// The problem asks for the nth ugly number. The key observation is that the ugly numbers
// are sorted and we are looking for a specific rank (nth). This suggests a binary search approach.
// We can binary search for the nth ugly number. For a given candidate number `mid`, we need
// to efficiently count how many ugly numbers are less than or equal to `mid`.
//
// The count of ugly numbers less than or equal to `mid` can be calculated using the
// Principle of Inclusion-Exclusion.
// The number of multiples of `a` less than or equal to `mid` is `mid / a`.
// Similarly, for `b` it's `mid / b`, and for `c` it's `mid / c`.
//
// When we sum these up (`mid / a + mid / b + mid / c`), we overcount numbers that are
// multiples of two of the given numbers (e.g., multiples of `lcm(a, b)`). So we subtract
// these counts: `mid / lcm(a, b) + mid / lcm(a, c) + mid / lcm(b, c)`.
//
// Finally, numbers that are multiples of all three (`lcm(a, b, c)`) have been added
// three times and subtracted three times, so they are not counted. We need to add them back:
// `mid / lcm(a, b, c)`.
//
// The function `count_ugly(num, a, b, c, lcm_ab, lcm_ac, lcm_bc, lcm_abc)` calculates
// the number of ugly numbers less than or equal to `num`.
//
// The binary search works as follows:
// - Initialize `low` to `min(a, b, c)` (the smallest possible ugly number) and `high` to `2 * 10^9`
//   (the maximum possible value for the nth ugly number based on constraints).
// - In each iteration, calculate `mid = low + (high - low) / 2`.
// - Call `count_ugly(mid, ...)` to get the count of ugly numbers up to `mid`.
// - If `count < n`, it means `mid` is too small, so we need to search in the upper half: `low = mid + 1`.
// - If `count >= n`, it means `mid` could be the nth ugly number or is larger than it.
//   We record `mid` as a potential answer and try to find a smaller one in the lower half: `ans = mid`, `high = mid - 1`.
//
// We need helper functions for GCD (Greatest Common Divisor) and LCM (Least Common Multiple).
// `gcd(x, y)` uses the Euclidean algorithm.
// `lcm(x, y)` is calculated as `(x / gcd(x, y)) * y` to prevent overflow if `x * y` exceeds `10^18`.
// `lcm(a, b, c)` is `lcm(lcm(a, b), c)`.
//
// Time Complexity:
// The binary search performs `log(max_val)` iterations, where `max_val` is the upper bound of our search space (2 * 10^9).
// Inside the loop, calculating LCMs takes constant time (since we precompute them). The `count_ugly` function also takes constant time.
// The GCD calculation using the Euclidean algorithm takes O(log(min(a, b))) time.
// Since a, b, c are up to 10^9, log(10^9) is roughly 30.
// So, the overall time complexity is O(log(max_val) * log(min(a, b, c))) or effectively O(log(max_val)) if we consider GCD as nearly constant time for typical inputs.
// Given max_val is 2*10^9, log is ~31.
//
// Space Complexity:
// O(1) because we are only using a few variables to store GCD, LCM, and intermediate results.
//
// Constraints:
// 1 <= n, a, b, c <= 10^9
// 1 <= a * b * c <= 10^18 (This implies lcm(a,b), lcm(a,c), lcm(b,c), lcm(a,b,c) can be large)
// Result is guaranteed to be in [1, 2 * 10^9].
// We use `long long` for counts and intermediate LCM calculations to avoid overflow.

#include <iostream>
#include <algorithm>
#include <vector>

// Function to calculate the Greatest Common Divisor (GCD) using Euclidean algorithm.
// Handles potential overflow by ensuring intermediate calculations are within limits if possible.
long long gcd(long long x, long long y) {
    while (y) {
        x %= y;
        std::swap(x, y);
    }
    return x;
}

// Function to calculate the Least Common Multiple (LCM) of two numbers.
// Uses the formula: lcm(x, y) = (x * y) / gcd(x, y).
// To prevent overflow, it's calculated as: lcm(x, y) = (x / gcd(x, y)) * y.
// This is safe as long as `y` is not excessively large such that `(x/gcd(x,y)) * y` overflows `long long`.
// Given the constraint `a * b * c <= 10^18`, individual LCMs might exceed `long long` if not careful.
// However, for the purpose of counting multiples within `mid` (up to 2 * 10^9), these LCMs will typically fit in `long long`.
long long lcm(long long x, long long y) {
    // If either number is 0, LCM is 0.
    if (x == 0 || y == 0) return 0;
    // Calculate LCM. The division by gcd first helps prevent overflow.
    // We need to be careful here: if x/gcd(x,y) * y overflows, we might still have issues.
    // For this problem, since we are dealing with `mid` up to 2*10^9, the intermediate
    // LCMs passed to `count_ugly` will be relevant for `mid / lcm_val`.
    // If `lcm_val` itself exceeds `long long` max, then `mid / lcm_val` will be 0, which is correct.
    // So we can return 0 if overflow is detected or if the intermediate result is too large.
    long long res = (x / gcd(x, y));
    // Check for potential overflow before multiplication
    // If res > LLONG_MAX / y, then res * y will overflow.
    // Given the problem constraints and result range, this check might be implicitly handled.
    // A safer check: if res > (std::numeric_limits<long long>::max() / y)
    // For simplicity and given problem context, we assume LCMs relevant for counting up to 2*10^9 will fit.
    return res * y;
}

// Function to count the number of ugly numbers less than or equal to `num`.
// Uses the Principle of Inclusion-Exclusion.
// `a`, `b`, `c` are the base numbers.
// `lcm_ab`, `lcm_ac`, `lcm_bc`, `lcm_abc` are precomputed LCMs to avoid repeated calculations.
long long count_ugly(long long num, long long a, long long b, long long c,
                     long long lcm_ab, long long lcm_ac, long long lcm_bc, long long lcm_abc) {
    // Count multiples of a, b, c
    long long count = num / a + num / b + num / c;

    // Subtract multiples of pairwise LCMs (to correct overcounting)
    count -= num / lcm_ab;
    count -= num / lcm_ac;
    count -= num / lcm_bc;

    // Add back multiples of the LCM of all three (which were subtracted thrice and added thrice)
    count += num / lcm_abc;

    return count;
}

class Solution {
public:
    int nthUglyNumber(int n_int, int a_int, int b_int, int c_int) {
        // Convert inputs to long long to handle large values and intermediate calculations.
        long long n = n_int;
        long long a = a_int;
        long long b = b_int;
        long long c = c_int;

        // Precompute LCMs using `long long` to avoid overflow.
        // The `lcm` function is designed to handle potential overflows by dividing first.
        long long lcm_ab = lcm(a, b);
        long long lcm_ac = lcm(a, c);
        long long lcm_bc = lcm(b, c);
        long long lcm_abc = lcm(lcm_ab, c); // lcm(a, b, c) = lcm(lcm(a, b), c)

        // Binary search for the nth ugly number.
        // The search space for the nth ugly number is from `min(a, b, c)` up to `2 * 10^9` (as per problem constraints).
        // We initialize `low` to a value that is guaranteed to be less than or equal to any ugly number,
        // and `high` to the maximum possible value for the result.
        long long low = 1; // The smallest possible ugly number is at least 1.
        long long high = 2e9; // Maximum possible value for the nth ugly number.
        long long ans = high; // Initialize ans to a value that will be updated.

        // The binary search loop.
        while (low <= high) {
            // Calculate `mid` safely to avoid potential overflow.
            long long mid = low + (high - low) / 2;

            // Count how many ugly numbers are less than or equal to `mid`.
            long long count = count_ugly(mid, a, b, c, lcm_ab, lcm_ac, lcm_bc, lcm_abc);

            // If the count of ugly numbers less than or equal to `mid` is less than `n`,
            // it means `mid` is too small. We need to search in the upper half.
            if (count < n) {
                low = mid + 1;
            }
            // If the count is greater than or equal to `n`, it means `mid` could be the nth ugly number,
            // or it's larger than the nth ugly number. We record `mid` as a potential answer (`ans`)
            // and try to find a smaller one by searching in the lower half.
            else { // count >= n
                ans = mid; // `mid` is a potential answer.
                high = mid - 1; // Try to find a smaller answer.
            }
        }

        // The `ans` variable now holds the smallest number `x` such that `count_ugly(x)` >= n.
        // This `x` is the nth ugly number.
        return static_cast<int>(ans);
    }
};
```