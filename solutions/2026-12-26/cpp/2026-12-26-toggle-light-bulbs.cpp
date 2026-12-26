// Problem: Toggle Light Bulbs
// Problem Description: Given an array of bulb numbers, toggle the state of the specified bulbs. Return the list of bulbs that are on at the end, sorted.
// Link: https://leetcode.com/problems/toggle-light-bulbs/
//
// Approach:
// We can simulate the state of each light bulb. Since there are only 100 light bulbs, we can use an array (or a boolean array) to keep track of their states.
// Initialize an array of size 101 (to account for 1-based indexing) to represent the light bulbs, with all initially off (false).
// Iterate through the input array `bulbs`. For each `bulb_number` in `bulbs`:
//   Toggle the state of the `bulb_number`-th light bulb in our state array. If it's off (false), set it to on (true), and if it's on (true), set it to off (false).
// After processing all elements in `bulbs`, iterate through our state array from index 1 to 100.
// Collect the indices of all light bulbs that are currently on (true) into a result list.
// Since the problem asks for the result to be sorted in ascending order, and we iterate from 1 to 100, the result list will naturally be sorted.
//
// Time Complexity:
// O(N + M), where N is the length of the input array `bulbs` and M is the maximum bulb number (100 in this case).
// We iterate through `bulbs` once (O(N)), and then iterate through the 100 possible bulb states once (O(M)).
// Since M is a constant (100), the complexity is effectively O(N).
//
// Space Complexity:
// O(M), where M is the maximum bulb number (100 in this case).
// We use a boolean array of size 101 to store the state of the light bulbs.
// Since M is a constant (100), the space complexity is O(1).

#include <vector>
#include <numeric> // For std::iota
#include <algorithm> // For std::sort

class Solution {
public:
    std::vector<int> toggleLightBulbs(std::vector<int>& bulbs) {
        // Use a boolean array to track the state of each light bulb.
        // The array size is 101 to accommodate bulb numbers from 1 to 100 (1-based indexing).
        // `false` means off, `true` means on.
        std::vector<bool> bulb_states(101, false);

        // Iterate through the input array `bulbs`.
        for (int bulb_number : bulbs) {
            // Toggle the state of the current light bulb.
            // If it's `false` (off), set to `true` (on).
            // If it's `true` (on), set to `false` (off).
            bulb_states[bulb_number] = !bulb_states[bulb_number];
        }

        // Prepare a vector to store the numbers of the light bulbs that are currently on.
        std::vector<int> turned_on_bulbs;

        // Iterate through the possible bulb numbers from 1 to 100.
        for (int i = 1; i <= 100; ++i) {
            // If the bulb at index `i` is `true` (on), add its number to the result list.
            if (bulb_states[i]) {
                turned_on_bulbs.push_back(i);
            }
        }

        // The problem statement guarantees that the output should be sorted in ascending order.
        // Since we iterate from 1 to 100 and add bulbs when they are on, the `turned_on_bulbs` vector
        // will naturally be sorted. No explicit sort call is needed.

        // Return the list of light bulbs that are on.
        return turned_on_bulbs;
    }
};
