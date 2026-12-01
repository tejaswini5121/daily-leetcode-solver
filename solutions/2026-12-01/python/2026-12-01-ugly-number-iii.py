```python
import math

# Problem: Ugly Number III
# Link: https://leetcode.com/problems/ugly-number-iii/
#
# Approach:
# The problem asks for the nth ugly number, where an ugly number is divisible by a, b, or c.
# The key observation is that the count of ugly numbers less than or equal to a given number `x` is monotonically increasing with `x`.
# This allows us to use binary search to find the nth ugly number.
#
# The core of the binary search is a function `count_ugly(x, a, b, c)` that efficiently calculates how many ugly numbers are less than or equal to `x`.
# To count ugly numbers, we use the Principle of Inclusion-Exclusion.
# The number of multiples of `a` up to `x` is `x // a`.
# Similarly, for `b` and `c`, we have `x // b` and `x // c`.
#
# If we simply sum these, we overcount numbers divisible by two of `a`, `b`, or `c`.
# For example, numbers divisible by both `a` and `b` are multiples of `lcm(a, b)`.
# The number of such multiples up to `x` is `x // lcm(a, b)`.
# We subtract these counts: `x // lcm(a, b)`, `x // lcm(a, c)`, `x // lcm(b, c)`.
#
# However, numbers divisible by `a`, `b`, and `c` (i.e., multiples of `lcm(a, b, c)`) have been subtracted too many times.
# We need to add them back: `x // lcm(a, b, c)`.
#
# So, `count_ugly(x, a, b, c) = (x // a) + (x // b) + (x // c) - (x // lcm(a, b)) - (x // lcm(a, c)) - (x // lcm(b, c)) + (x // lcm(a, b, c))`.
#
# We need helper functions for GCD (Greatest Common Divisor) and LCM (Least Common Multiple).
# `gcd(m, n)` can be implemented using the Euclidean algorithm.
# `lcm(m, n) = (m * n) // gcd(m, n)`.
# `lcm(a, b, c)` can be computed as `lcm(lcm(a, b), c)`.
#
# Binary Search Range:
# The lower bound for the search can be 1 (the smallest possible ugly number).
# The upper bound can be `n * min(a, b, c)`, or more safely, `2 * 10^9` as per the problem constraints. A tighter upper bound could be `n * min(a, b, c)` if `n` is small, but since `n` can be large, `2 * 10^9` is a safe bet. The problem guarantees the result is within `[1, 2 * 10^9]`.
#
# Binary Search Logic:
# We search for a number `mid`. If `count_ugly(mid, a, b, c) >= n`, it means the nth ugly number is `mid` or smaller, so we try searching in the lower half (`high = mid - 1`) and store `mid` as a potential answer.
# If `count_ugly(mid, a, b, c) < n`, it means `mid` is too small, so we need to search in the upper half (`low = mid + 1`).
#
# Time Complexity:
# The binary search performs `log(max_val)` iterations, where `max_val` is the upper bound of the search range (approximately 2 * 10^9).
# Inside each iteration, `count_ugly` is called.
# `count_ugly` involves a constant number of GCD and LCM calculations.
# GCD takes `O(log(min(a, b)))` time.
# LCM takes `O(log(min(a, b)))` time.
# So, `count_ugly` takes `O(log(min(a, b, c)))` time.
# The overall time complexity is `O(log(max_val) * log(min(a, b, c)))`.
# Since `max_val` is about 2 * 10^9, `log(max_val)` is roughly 31.
# And `min(a, b, c)` is at most 10^9, `log(min(a, b, c))` is roughly 30.
# The total complexity is approximately `31 * 30`, which is efficient enough.
#
# Space Complexity:
# O(1) because we only use a few variables for calculations.

class Solution:
    def nthUglyNumber(self, n: int, a: int, b: int, c: int) -> int:
        # Helper function to compute the Greatest Common Divisor (GCD) of two numbers
        def gcd(x, y):
            while y:
                x, y = y, x % y
            return x

        # Helper function to compute the Least Common Multiple (LCM) of two numbers
        # We use properties of LCM: lcm(x, y) = (x * y) / gcd(x, y)
        # To prevent overflow, we can compute it as (x // gcd(x, y)) * y
        def lcm(x, y):
            # The problem constraints guarantee a*b*c <= 10^18, so intermediate lcm values
            # might exceed 64-bit integer limits if we are not careful.
            # Python's arbitrary precision integers handle this, but if it were a
            # fixed-size integer language, we'd need to be more cautious.
            # Given the constraints and problem context, direct calculation is fine in Python.
            return (x * y) // gcd(x, y)

        # Helper function to count the number of ugly numbers less than or equal to `x`.
        # This uses the Principle of Inclusion-Exclusion.
        # Count = (multiples of a) + (multiples of b) + (multiples of c)
        #       - (multiples of lcm(a,b)) - (multiples of lcm(a,c)) - (multiples of lcm(b,c))
        #       + (multiples of lcm(a,b,c))
        def count_ugly(x):
            return (x // a) + (x // b) + (x // c) \
                   - (x // lcm(a, b)) - (x // lcm(a, c)) - (x // lcm(b, c)) \
                   + (x // lcm(lcm(a, b), c))

        # Binary search for the nth ugly number.
        # The search space for the nth ugly number is [1, 2 * 10^9].
        # The problem statement guarantees the result is within this range.
        low = 1
        # A safe upper bound is 2 * 10^9 as per constraints.
        # A tighter upper bound could be n * min(a, b, c), but 2*10^9 is sufficient.
        high = 2 * 10**9
        ans = high # Initialize answer to a value that will be updated

        while low <= high:
            mid = (low + high) // 2
            # If the count of ugly numbers <= mid is at least n,
            # it means the nth ugly number could be `mid` or smaller.
            # So, we store `mid` as a potential answer and try to find a smaller one.
            if count_ugly(mid) >= n:
                ans = mid
                high = mid - 1
            # If the count is less than n, it means `mid` is too small.
            # We need to search in the upper half.
            else:
                low = mid + 1

        # The `ans` variable will hold the smallest number `x` for which `count_ugly(x) >= n`.
        # This smallest `x` is indeed the nth ugly number.
        return ans
```