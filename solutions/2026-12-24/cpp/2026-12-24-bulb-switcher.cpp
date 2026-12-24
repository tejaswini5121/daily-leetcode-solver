```cpp
// Problem: Bulb Switcher
// Summary: Determines the number of bulbs that remain on after n rounds of toggling.
// Link: https://leetcode.com/problems/bulb-switcher/
//
// Approach:
// Consider a single bulb at position `k`. This bulb is toggled in round `i` if `i` is a divisor of `k`.
// The final state of the bulb (on or off) depends on the total number of times it was toggled.
// Initially, all bulbs are off.
// If a bulb is toggled an odd number of times, it will end up ON.
// If a bulb is toggled an even number of times, it will end up OFF.
// Therefore, we need to find how many numbers `k` (from 1 to n) have an odd number of divisors.
// A number has an odd number of divisors if and only if it is a perfect square.
// This is because divisors typically come in pairs (d, k/d). For a perfect square `k = m*m`, the divisor `m` is paired with itself, leading to an odd count of divisors.
// So, the problem reduces to finding the number of perfect squares less than or equal to `n`.
// The perfect squares are 1^2, 2^2, 3^2, ..., m^2, where m^2 <= n.
// This means m <= sqrt(n). The number of such integers `m` is simply floor(sqrt(n)).
//
// Time Complexity: O(1) - The solution involves a single mathematical operation (square root).
// Space Complexity: O(1) - No extra space is used beyond a few variables.
//
#include <cmath>

class Solution {
public:
    /**
     * @brief Calculates the number of bulbs that are on after n rounds.
     * @param n The total number of bulbs and rounds.
     * @return The number of bulbs that are on.
     */
    int bulbSwitch(int n) {
        // If n is 0, no bulbs, so 0 are on.
        if (n == 0) {
            return 0;
        }

        // The number of bulbs that remain on is equal to the number of perfect squares
        // less than or equal to n. This is because a bulb at position `k` is toggled
        // by rounds `i` where `i` is a divisor of `k`. A bulb ends up ON if it's
        // toggled an odd number of times. Only perfect squares have an odd number
        // of divisors.
        //
        // For example, if n=10:
        // Bulb 1: toggled by 1 (on)
        // Bulb 2: toggled by 1, 2 (off)
        // Bulb 3: toggled by 1, 3 (off)
        // Bulb 4: toggled by 1, 2, 4 (on)
        // Bulb 9: toggled by 1, 3, 9 (on)
        //
        // The number of perfect squares less than or equal to `n` is floor(sqrt(n)).
        // We can use `sqrt` from `cmath` and cast the result to an integer.
        // `static_cast<int>` truncates the decimal part, effectively giving us the floor.
        return static_cast<int>(sqrt(n));
    }
};
```