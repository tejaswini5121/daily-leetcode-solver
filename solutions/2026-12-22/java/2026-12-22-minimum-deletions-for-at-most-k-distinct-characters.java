// Problem: Minimum Deletions for At Most K Distinct Characters
// Link: https://leetcode.com/problems/minimum-deletions-for-at-most-k-distinct-characters/
//
// Approach:
// The problem asks for the minimum number of deletions to have at most k distinct characters.
// This means we want to keep at most k distinct characters. To minimize deletions, we should
// keep the characters that appear most frequently.
//
// 1. Count Character Frequencies: First, we count the occurrences of each character in the string `s`.
//    A HashMap or an array of size 26 can be used for this.
// 2. Store Frequencies: We then extract the frequencies of all distinct characters.
// 3. Sort Frequencies: To keep the characters that result in the fewest deletions, we should remove
//    characters with the lowest frequencies first if we need to reduce the number of distinct characters.
//    So, we sort the frequencies in ascending order.
// 4. Calculate Deletions: If the number of distinct characters (i.e., the number of frequencies we have)
//    is greater than `k`, we need to remove `num_distinct_chars - k` characters. To minimize deletions,
//    we remove the characters with the smallest frequencies. We sum up the smallest `num_distinct_chars - k`
//    frequencies to get the minimum number of deletions.
//
// Example: s = "aaabbbcccddd", k = 2
// Frequencies: a: 3, b: 3, c: 3, d: 3
// Distinct characters: 4
// We need to keep at most 2 distinct characters. We have 4, so we need to remove 4 - 2 = 2 distinct characters.
// To minimize deletions, we remove the two characters with the lowest frequencies.
// Sorted frequencies: [3, 3, 3, 3]
// Remove the two smallest frequencies: 3 + 3 = 6 deletions.
//
// Example: s = "eceba", k = 2
// Frequencies: e: 2, c: 1, b: 1, a: 1
// Distinct characters: 4
// We need to keep at most 2 distinct characters. We have 4, so we need to remove 4 - 2 = 2 distinct characters.
// Sorted frequencies: [1, 1, 1, 2]
// Remove the two smallest frequencies: 1 + 1 = 2 deletions.
//
// Time Complexity:
// - Counting frequencies: O(N), where N is the length of the string.
// - Storing frequencies: O(D), where D is the number of distinct characters (at most 26).
// - Sorting frequencies: O(D log D). Since D <= 26, this is effectively constant time, O(1).
// - Calculating deletions: O(D).
// Overall Time Complexity: O(N) due to the initial frequency counting.
//
// Space Complexity:
// - Storing frequencies: O(D) for the frequency map/array and the list of frequencies. Since D <= 26, this is O(1).
//
// Constraints: 1 <= s.length <= 16, 1 <= k <= 16. These small constraints reinforce the O(N) approach.
// The small length of `s` also means that even less optimal approaches would pass within time limits,
// but this greedy approach is the most efficient and direct.
//
class Solution {
    public int minDeletions(String s, int k) {
        // 1. Count character frequencies
        // Use an array of size 26 for lowercase English letters.
        int[] freq = new int[26];
        for (char c : s.toCharArray()) {
            freq[c - 'a']++;
        }

        // 2. Store frequencies and sort them
        // We only care about characters that actually appeared in the string.
        // Collect non-zero frequencies.
        java.util.List<Integer> freqsList = new java.util.ArrayList<>();
        for (int count : freq) {
            if (count > 0) {
                freqsList.add(count);
            }
        }

        // Sort the frequencies in ascending order.
        // This allows us to easily identify the characters with the fewest occurrences,
        // which we'll remove first if we exceed the k distinct character limit.
        java.util.Collections.sort(freqsList);

        // 3. Calculate deletions
        int deletions = 0;
        // If the number of distinct characters is greater than k,
        // we need to remove `freqsList.size() - k` distinct characters.
        // To minimize deletions, we remove those with the smallest frequencies.
        while (freqsList.size() > k) {
            // The smallest frequency is at the beginning of the sorted list.
            // Add its count to the total deletions.
            deletions += freqsList.remove(0);
        }

        // Return the total minimum deletions required.
        return deletions;
    }
}
