// Problem Summary: Determine the traffic signal color based on remaining time.
// Link: https://leetcode.com/problems/traffic-signal-color/
// Approach: Use conditional statements (if-else if-else) to check the timer value against the specified rules.
// Time Complexity: O(1) - The number of comparisons is constant, regardless of the input timer value.
// Space Complexity: O(1) - Only a few variables are used, and the memory usage is constant.

class Solution {
    /**
     * Determines the traffic signal color based on the remaining time.
     *
     * @param timer The remaining time in seconds.
     * @return The color of the traffic signal ("Green", "Orange", "Red", or "Invalid").
     */
    public String trafficSignalColor(int timer) {
        // Check if the timer is exactly 0.
        if (timer == 0) {
            return "Green"; // If timer is 0, the signal is Green.
        }
        // Check if the timer is exactly 30.
        else if (timer == 30) {
            return "Orange"; // If timer is 30, the signal is Orange.
        }
        // Check if the timer is between 30 (exclusive) and 90 (inclusive).
        else if (timer > 30 && timer <= 90) {
            return "Red"; // If timer is in this range, the signal is Red.
        }
        // If none of the above conditions are met, the input is invalid.
        else {
            return "Invalid"; // Otherwise, return "Invalid".
        }
    }
}
