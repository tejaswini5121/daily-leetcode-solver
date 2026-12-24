// Summary: Given n bulbs, toggle them in rounds where round i toggles every i-th bulb.
// This problem asks for the number of bulbs that remain ON after n rounds.
// Link: https://leetcode.com/problems/bulb-switcher/
// Approach:
// A bulb's final state (on or off) depends on how many times it has been toggled.
// Initially, all bulbs are off.
// Round 1: Toggle bulb 1, 2, 3, ..., n (all turn ON).
// Round 2: Toggle bulb 2, 4, 6, ...
// Round 3: Toggle bulb 3, 6, 9, ...
// In general, bulb k is toggled in round i if k is a multiple of i.
// This means bulb k is toggled by all its divisors.
// For a bulb to be ON at the end, it must be toggled an odd number of times.
// This happens if the bulb has an odd number of divisors.
// The numbers with an odd number of divisors are perfect squares.
// For example, divisors of 4 are 1, 2, 4 (3 divisors - odd).
// Divisors of 6 are 1, 2, 3, 6 (4 divisors - even).
// Therefore, the number of bulbs that remain ON is the count of perfect squares less than or equal to n.
// This is equivalent to floor(sqrt(n)).
// Time Complexity: O(1) - Calculating the square root is a constant time operation.
// Space Complexity: O(1) - We only use a few variables.
/**
 * @param {number} n
 * @return {number}
 */
const bulbSwitch = function(n) {
    // If n is 0, no bulbs, so 0 are on.
    if (n === 0) {
        return 0;
    }

    // The number of bulbs that remain ON after n rounds is equal to the number
    // of perfect squares less than or equal to n.
    // This is because a bulb is toggled by its divisors.
    // A bulb will be ON at the end if it's toggled an odd number of times.
    // Numbers with an odd number of divisors are perfect squares.
    // For example, divisors of 9 are 1, 3, 9 (odd count).
    // Divisors of 10 are 1, 2, 5, 10 (even count).
    // So, we need to find how many perfect squares are there from 1 to n.
    // This is equivalent to finding the largest integer whose square is <= n,
    // which is Math.floor(Math.sqrt(n)).
    return Math.floor(Math.sqrt(n));
};
```