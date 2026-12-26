// Problem Summary: Toggle light bulbs based on their appearance in an input array.
// Link: https://leetcode.com/problems/toggle-light-bulbs/
// Approach:
// We can simulate the process directly. We'll use a boolean array or a Set to keep track of the state of each bulb.
// Since the bulb numbers are between 1 and 100, a boolean array of size 101 (to handle 1-based indexing) is efficient.
// Initialize all bulbs to be off.
// Iterate through the input array `bulbs`. For each number `bulbNum`:
// If `bulbNum` is off, turn it on.
// If `bulbNum` is on, turn it off.
// After processing all numbers, iterate through the bulb states and collect the numbers of bulbs that are still on.
// Sort the collected numbers in ascending order and return them.
//
// Alternatively, using a frequency map (like HashMap) or a Set can also work.
// If we use a Set:
// Iterate through `bulbs`. If `bulbNum` is in the set, remove it (toggle off).
// If `bulbNum` is not in the set, add it (toggle on).
// The elements remaining in the set at the end are the bulbs that are on.
// We then convert the set to a list and sort it. This approach is generally cleaner.
//
// Time Complexity: O(N + M*logM) where N is the length of `bulbs` and M is the number of bulbs that end up on.
// N for iterating through the input array. M*logM for sorting the final list if M bulbs are on.
// In the worst case, M can be up to 100. So it's roughly O(N + 100*log100) which is O(N).
// If we use the boolean array approach, it's O(N + 100) which is O(N).
// Space Complexity: O(M) or O(100) which is O(1) because the number of bulbs is fixed at 100.
// The Set or boolean array will store at most 100 elements.

import java.util.ArrayList;
import java.util.Collections;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

class Solution {
    /**
     * Toggles light bulbs based on their occurrences in the input array.
     *
     * @param bulbs An array of integers representing the bulbs to toggle.
     * @return A sorted list of integers denoting the light bulbs that are on in the end.
     */
    public List<Integer> toggleLightBulbs(int[] bulbs) {
        // Use a Set to keep track of the bulbs that are currently ON.
        // A Set provides efficient O(1) average time complexity for add, remove, and contains operations.
        Set<Integer> onBulbs = new HashSet<>();

        // Iterate through each bulb number in the input array.
        for (int bulbNum : bulbs) {
            // If the bulb is already in the 'onBulbs' set, it means it was ON.
            // So, we toggle it OFF by removing it from the set.
            if (onBulbs.contains(bulbNum)) {
                onBulbs.remove(bulbNum);
            }
            // If the bulb is not in the 'onBulbs' set, it means it was OFF.
            // So, we toggle it ON by adding it to the set.
            else {
                onBulbs.add(bulbNum);
            }
        }

        // Convert the set of 'on' bulbs to a List.
        List<Integer> result = new ArrayList<>(onBulbs);

        // Sort the list in ascending order as required by the problem statement.
        Collections.sort(result);

        // Return the sorted list of bulbs that are ON.
        return result;
    }
}
