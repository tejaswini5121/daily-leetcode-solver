```java
/**
 * Problem: Ugly Number III
 * Link: https://leetcode.com/problems/ugly-number-iii/
 *
 * Summary: Find the nth positive integer that is divisible by a, b, or c.
 *
 * Approach:
 * This problem can be solved efficiently using binary search.
 * We are looking for the nth ugly number. The property of an ugly number (divisible by a, b, or c)
 * allows us to count how many ugly numbers are less than or equal to a given number `x`.
 *
 * Let `count(x)` be the number of ugly numbers less than or equal to `x`.
 * To calculate `count(x)`, we use the Principle of Inclusion-Exclusion:
 * count(x) = (x/a) + (x/b) + (x/c)
 *            - (x/lcm(a, b)) - (x/lcm(a, c)) - (x/lcm(b, c))
 *            + (x/lcm(a, b, c))
 *
 * The `gcd` (greatest common divisor) and `lcm` (least common multiple) functions are needed.
 * lcm(a, b) = (a * b) / gcd(a, b)
 * lcm(a, b, c) = lcm(lcm(a, b), c)
 *
 * Binary Search Range:
 * The minimum possible ugly number is min(a, b, c). However, for simplicity, we can start the lower bound
 * of our binary search at 1.
 * The maximum possible value for the nth ugly number is bounded. The problem statement guarantees
 * the result will be in the range [1, 2 * 10^9]. So, we can set the upper bound to 2 * 10^9.
 *
 * Binary Search Logic:
 * - Initialize `low = 1` and `high = 2 * 10^9`.
 * - While `low <= high`:
 *   - Calculate `mid = low + (high - low) / 2`.
 *   - Calculate `count_mid = count(mid)` using the Inclusion-Exclusion principle.
 *   - If `count_mid >= n`: This means `mid` could be the nth ugly number, or the nth ugly number is smaller.
 *     So, we store `mid` as a potential answer and try to find a smaller one by setting `high = mid - 1`.
 *   - If `count_mid < n`: This means `mid` is too small. We need to look for larger numbers.
 *     So, set `low = mid + 1`.
 * - The smallest `mid` for which `count(mid) >= n` will be our answer.
 *
 * Helper Functions:
 * - `gcd(long a, long b)`: Computes the greatest common divisor of two numbers using the Euclidean algorithm.
 * - `lcm(long a, long b)`: Computes the least common multiple of two numbers.
 * - `countUglyNumbers(long x, long a, long b, long c)`: Calculates the number of ugly numbers less than or equal to `x`.
 *
 * Data Types:
 * Since `n`, `a`, `b`, `c` can be up to 10^9, and their products or LCMs can exceed the capacity of
 * `int`, we must use `long` for all calculations involving these numbers and for `mid`, `low`, `high`,
 * and intermediate counts. The problem statement guarantees `a * b * c <= 10^18` and the result
 * is within `2 * 10^9`. This implies `long` is sufficient.
 *
 * Time Complexity Analysis:
 * The binary search performs `log(max_val)` iterations, where `max_val` is the upper bound of the search space (2 * 10^9).
 * Inside each iteration, the `countUglyNumbers` function involves a fixed number of arithmetic operations (additions, subtractions, divisions, GCD, LCM).
 * The GCD calculation using the Euclidean algorithm takes `O(log(min(a, b)))` time.
 * Since `a, b, c` are up to 10^9, `log(10^9)` is approximately 30.
 * Therefore, the overall time complexity is O(log(max_val) * log(max(a, b, c))).
 * With max_val = 2 * 10^9 and max(a, b, c) = 10^9, this is approximately O(30 * 30), which is very efficient.
 *
 * Space Complexity Analysis:
 * The space complexity is O(1) as we only use a few variables to store `low`, `high`, `mid`, `ans`, and intermediate counts,
 * regardless of the input size. The GCD and LCM functions also use constant extra space.
 */
class Solution {

    // Helper function to compute the Greatest Common Divisor (GCD) using the Euclidean algorithm.
    // This is crucial for calculating the Least Common Multiple (LCM).
    private long gcd(long a, long b) {
        while (b != 0) {
            long temp = b;
            b = a % b;
            a = temp;
        }
        return a;
    }

    // Helper function to compute the Least Common Multiple (LCM) of two numbers.
    // lcm(a, b) = (a * b) / gcd(a, b)
    // We must cast to long before multiplication to prevent overflow, especially since a*b can exceed int limits.
    private long lcm(long a, long b) {
        // If a or b is 0, lcm is 0. This is a base case although problem constraints state positive integers.
        if (a == 0 || b == 0) return 0;
        // Prevent overflow by dividing one number by gcd before multiplying.
        // This is equivalent to (a * b) / gcd(a, b) but safer.
        return (a / gcd(a, b)) * b;
    }

    // Helper function to count the number of ugly numbers less than or equal to `x`.
    // An ugly number is divisible by `a`, `b`, or `c`.
    // This function uses the Principle of Inclusion-Exclusion.
    private long countUglyNumbers(long x, long a, long b, long c) {
        // Total count is sum of numbers divisible by a, b, c
        // Subtract counts of numbers divisible by pairs (a,b), (a,c), (b,c)
        // Add back count of numbers divisible by all three (a,b,c)
        long count = (x / a) + (x / b) + (x / c)
                     - (x / lcm(a, b)) - (x / lcm(a, c)) - (x / lcm(b, c))
                     + (x / lcm(lcm(a, b), c)); // lcm(a,b,c) = lcm(lcm(a,b), c)
        return count;
    }

    // Main function to find the nth ugly number.
    public int nthUglyNumber(int n, int a, int b, int c) {
        // Convert inputs to long to prevent overflow in calculations, especially LCM.
        long longA = a;
        long longB = b;
        long longC = c;

        // The problem guarantees the result will be in the range [1, 2 * 10^9].
        // We use this as our binary search range.
        // `low` is the smallest possible ugly number (1).
        // `high` is an upper bound for the nth ugly number (2 * 10^9).
        long low = 1;
        long high = 2_000_000_000L; // 2 * 10^9
        long ans = high; // Initialize answer to a safe upper bound.

        // Perform binary search to find the smallest number `mid` such that `countUglyNumbers(mid)` >= n.
        while (low <= high) {
            long mid = low + (high - low) / 2; // Calculate mid to avoid potential overflow.

            // Check how many ugly numbers are less than or equal to `mid`.
            long count = countUglyNumbers(mid, longA, longB, longC);

            if (count >= n) {
                // If the count is greater than or equal to n, it means `mid` could be our nth ugly number,
                // or the nth ugly number is even smaller.
                // So, we record `mid` as a potential answer and try to find a smaller one by searching in the left half.
                ans = mid;
                high = mid - 1;
            } else {
                // If the count is less than n, it means `mid` is too small. We need to search for larger numbers.
                // So, we search in the right half.
                low = mid + 1;
            }
        }

        // The `ans` variable will hold the smallest number `x` for which `countUglyNumbers(x) >= n`.
        // This `ans` is the nth ugly number.
        // The problem guarantees the result fits in an `int`.
        return (int) ans;
    }
}
```