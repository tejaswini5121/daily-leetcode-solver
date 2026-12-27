// Problem Summary: Determine the traffic signal color ("Green", "Orange", "Red", or "Invalid") based on the remaining timer value.
// Link: https://leetcode.com/problems/traffic-signal-color/
// Approach: This problem can be solved by directly checking the given conditions for the timer value using if-else if-else statements.
// Time Complexity: O(1) - The time complexity is constant because we are performing a fixed number of comparisons, regardless of the input timer value.
// Space Complexity: O(1) - The space complexity is constant as we are only using a few variables to store the input and return value.
/**
 * @param {number} timer
 * @return {string}
 */
const trafficSignalColor = (timer) => {
    // Check if the timer is 0, which means the signal is "Green"
    if (timer === 0) {
        return "Green";
    }
    // Check if the timer is 30, which means the signal is "Orange"
    else if (timer === 30) {
        return "Orange";
    }
    // Check if the timer is between 30 (exclusive) and 90 (inclusive), which means the signal is "Red"
    else if (timer > 30 && timer <= 90) {
        return "Red";
    }
    // If none of the above conditions are met, the signal is "Invalid"
    else {
        return "Invalid";
    }
};
