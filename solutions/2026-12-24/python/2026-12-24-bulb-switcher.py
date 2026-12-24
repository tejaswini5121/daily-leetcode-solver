```python
# LeetCode Problem: Bulb Switcher
# Problem Summary: Determines how many light bulbs remain on after n rounds of toggling.
# Link: https://leetcode.com/problems/bulb-switcher/
#
# Approach:
# The state of a bulb (on/off) after n rounds depends on how many times it has been toggled.
# A bulb is toggled in round 'i' if its position is a multiple of 'i'.
# This means a bulb at position 'k' is toggled in rounds 1, and then by all its divisors.
#
# If a bulb is toggled an odd number of times, it ends up ON (since it starts OFF and the first toggle turns it ON).
# If a bulb is toggled an even number of times, it ends up OFF.
#
# The number of times a bulb at position 'k' is toggled is equal to the number of its divisors.
# We need to find how many numbers 'k' (from 1 to n) have an odd number of divisors.
#
# A number has an odd number of divisors if and only if it is a perfect square.
# For example:
# Divisors of 4: 1, 2, 4 (3 divisors - odd)
# Divisors of 9: 1, 3, 9 (3 divisors - odd)
# Divisors of 12: 1, 2, 3, 4, 6, 12 (6 divisors - even)
#
# This is because divisors usually come in pairs (d, k/d). If k is not a perfect square, all divisors pair up nicely.
# If k is a perfect square (k = m*m), then 'm' is paired with itself, leading to an odd count of divisors.
#
# Therefore, the problem reduces to finding the count of perfect squares less than or equal to 'n'.
# The perfect squares are 1^2, 2^2, 3^2, ..., m^2, where m^2 <= n.
# This means m <= sqrt(n).
# So, the number of perfect squares is simply the floor of the square root of 'n'.
#
# Time Complexity: O(1) - The dominant operation is calculating the square root, which is constant time.
# Space Complexity: O(1) - We only use a few variables to store the result.

import math

class Solution:
    def bulbSwitch(self, n: int) -> int:
        # Handle the edge case where n is 0.
        if n == 0:
            return 0

        # The number of bulbs that remain on is equal to the number of perfect squares
        # less than or equal to n. This is because a bulb ends up ON if and only if
        # it is toggled an odd number of times, which occurs when its position is a
        # perfect square.
        #
        # We need to find the largest integer 'm' such that m*m <= n.
        # This is equivalent to finding the floor of the square root of n.
        # For example, if n = 10, sqrt(10) is approximately 3.16. The floor is 3.
        # The perfect squares less than or equal to 10 are 1 (1^2), 4 (2^2), 9 (3^2). There are 3 of them.
        return int(math.sqrt(n))

```