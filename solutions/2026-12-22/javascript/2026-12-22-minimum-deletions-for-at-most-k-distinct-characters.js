/**
 * @summary Given a string `s` and an integer `k`, find the minimum deletions to have at most `k` distinct characters.
 * @link https://leetcode.com/problems/minimum-deletions-for-at-most-k-distinct-characters/
 * @approach
 * The problem asks us to minimize deletions to have at most `k` distinct characters.
 * This means we want to keep as many characters as possible from the most frequent ones.
 *
 * 1. Count character frequencies: Use a hash map (or an array since it's lowercase English letters) to store the frequency of each character in the input string `s`.
 * 2. Store frequencies: Extract the frequencies of all distinct characters into a list.
 * 3. Sort frequencies: Sort these frequencies in ascending order.
 * 4. Greedy deletion: To minimize deletions, we should prioritize keeping characters that appear more frequently. Conversely, to reduce the number of distinct characters, we should delete characters that appear least frequently.
 *    If the number of distinct characters in `s` is already less than or equal to `k`, no deletions are needed.
 *    Otherwise, we need to remove `distinct_characters - k` characters. To do this with minimum deletions, we iterate through the sorted frequencies (from smallest to largest). For each character (represented by its frequency), we delete all its occurrences until we have `k` distinct characters left.
 *    The total number of deletions will be the sum of frequencies of the characters we decide to remove.
 *
 * For example, if s = "aaabbc", k = 1:
 * Frequencies: {'a': 3, 'b': 2, 'c': 1}
 * Distinct characters: 3. We need to reduce to 1 distinct character. We need to remove 3 - 1 = 2 distinct characters.
 * Sorted frequencies: [1, 2, 3] (corresponding to 'c', 'b', 'a')
 * We want to keep only 1 distinct character.
 * To minimize deletions, we should remove the characters with the smallest frequencies.
 * Remove 'c' (frequency 1). Deletions: 1. Remaining distinct characters: 2 ('a', 'b').
 * Remove 'b' (frequency 2). Deletions: 1 + 2 = 3. Remaining distinct characters: 1 ('a').
 * Total deletions: 3.
 *
 * Time Complexity:
 * - Counting frequencies: O(N), where N is the length of the string `s`.
 * - Extracting frequencies: O(alphabet_size), where alphabet_size is 26 for lowercase English letters.
 * - Sorting frequencies: O(alphabet_size * log(alphabet_size)).
 * - Greedy deletion: O(alphabet_size).
 * Overall: O(N) because N can be much larger than the alphabet size.
 *
 * Space Complexity:
 * - Hash map/frequency array: O(alphabet_size).
 * - List of frequencies: O(alphabet_size).
 * Overall: O(alphabet_size), which is O(1) since the alphabet size is constant (26).
 */
function minDeletions(s, k) {
    // Step 1: Count character frequencies
    // Use a Map to store frequencies of each character.
    const freqMap = new Map();
    for (const char of s) {
        freqMap.set(char, (freqMap.get(char) || 0) + 1);
    }

    // Step 2: Store frequencies in a list
    // Get all frequency values from the map.
    const frequencies = Array.from(freqMap.values());

    // If the number of distinct characters is already <= k, no deletions are needed.
    if (frequencies.length <= k) {
        return 0;
    }

    // Step 3: Sort frequencies in ascending order
    // This helps us identify characters with the lowest frequencies to remove first.
    frequencies.sort((a, b) => a - b);

    // Step 4: Greedy deletion
    let deletions = 0;
    // We need to remove characters until we have at most k distinct characters.
    // This means we need to remove (frequencies.length - k) distinct characters.
    // We iterate through the sorted frequencies and remove the characters with the smallest counts.
    for (let i = 0; i < frequencies.length - k; i++) {
        // Add the frequency of the character to be deleted to the total deletions count.
        deletions += frequencies[i];
    }

    return deletions;
}
```