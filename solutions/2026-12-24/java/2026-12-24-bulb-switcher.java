```java
// Problem: Bulb Switcher
// Summary: Determines the number of bulbs that remain on after a series of toggling rounds.
// Link: https://leetcode.com/problems/bulb-switcher/
// Approach:
// The state of a bulb (on/off) changes every time it is toggled.
// A bulb is toggled in round 'i' if its index (1-based) is a multiple of 'i'.
// This means a bulb at index 'k' is toggled in rounds 'd' where 'd' is a divisor of 'k'.
// A bulb will be ON at the end if it has been toggled an odd number of times.
// A bulb will be OFF at the end if it has been toggled an even number of times.
// The number of times a bulb 'k' is toggled is equal to the number of its divisors.
// Only perfect squares have an odd number of divisors. For example, the divisors of 9 are 1, 3, 9 (3 divisors).
// The divisors of 8 are 1, 2, 4, 8 (4 divisors).
// Therefore, we need to count the number of perfect squares less than or equal to 'n'.
// This can be achieved by taking the integer part of the square root of 'n'.
// For example, if n = 3, sqrt(3) is approximately 1.732. floor(1.732) = 1. So 1 bulb is on.
// If n = 10, sqrt(10) is approximately 3.162. floor(3.162) = 3. So 3 bulbs are on (1, 4, 9).
// Time Complexity: O(1) - The square root operation and casting to integer take constant time.
// Space Complexity: O(1) - No extra space is used beyond a few variables.
class Solution {
    public int bulbSwitch(int n) {
        // If n is 0, there are no bulbs, so 0 are on.
        if (n == 0) {
            return 0;
        }
        // The number of bulbs that remain on after n rounds is equal to the number of perfect squares
        // less than or equal to n. This is because only perfect squares have an odd number of divisors,
        // and a bulb is toggled for each of its divisors. An odd number of toggles results in the bulb being ON.
        // The number of perfect squares up to n is simply the floor of the square root of n.
        // For example, if n = 10, sqrt(10) approx 3.16, floor(3.16) = 3. The perfect squares <= 10 are 1 (1*1), 4 (2*2), 9 (3*3).
        return (int) Math.sqrt(n);
    }
}
```