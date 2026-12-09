/**
 * @param {string} s
 * @param {string} sub
 * @param {character[][]} mappings
 * @return {boolean}
 *
 * Problem Summary:
 * Check if a modified 'sub' string can be a substring of 's', where characters in 'sub' can be replaced based on given mappings.
 * Each character in 'sub' can only be replaced once.
 *
 * Link:
 * https://leetcode.com/problems/match-substring-after-replacement/
 *
 * Approach Explanation:
 * The problem requires us to check if any possible modification of `sub` (using the allowed `mappings`) exists as a substring within `s`.
 * Since each character in `sub` can be replaced at most once, we need to consider all possible substrings of `s` that have the same length as `sub`.
 * For each such substring of `s`, we compare it character by character with `sub`.
 * During the comparison, if a character in `sub` does not match the corresponding character in the substring of `s`, we check if a replacement is allowed by the `mappings`.
 *
 * Specifically, for `sub[j]` and `s[i+j]` (where `i` is the starting index in `s` for the current window, and `j` is the index within `sub`):
 * 1. If `sub[j] === s[i+j]`, they match.
 * 2. If `sub[j] !== s[i+j]`, we check if there's a mapping `[sub[j], s[i+j]]` in the `mappings`.
 *    This means `sub[j]` can be replaced by `s[i+j]`.
 *
 * To efficiently check for mappings, we can pre-process the `mappings` into a more accessible data structure, like a Map or an object, where the key is the `oldChar` and the value is a Set of `newChars` it can be replaced with.
 *
 * We iterate through all possible starting positions `i` in `s` such that a substring of length `sub.length` can be formed. For each `i`, we iterate through `sub` (index `j`).
 * If at any point a character `sub[j]` cannot match `s[i+j]` and no valid replacement is found for `sub[j]` to become `s[i+j]`, then this window `s[i...i+sub.length-1]` does not match `sub`. We then move to the next window in `s`.
 * If we successfully match all characters of `sub` (considering replacements) for a given window, we return `true`.
 * If we iterate through all possible windows in `s` and find no match, we return `false`.
 *
 * Time Complexity Analysis:
 * Let N be the length of string s, and M be the length of string sub.
 * Let K be the number of mappings.
 * Pre-processing the mappings takes O(K) time. We can use a Map where keys are characters and values are Sets of characters.
 * The outer loop iterates through `s` from index 0 to `N - M`. This gives O(N - M + 1) iterations, which is O(N).
 * The inner loop iterates through `sub` from index 0 to `M - 1`. This gives O(M) iterations.
 * Inside the inner loop, checking for matches and mapping lookups are typically O(1) on average for hash-based structures (like JavaScript Maps/Objects).
 * Therefore, the total time complexity is O(K + (N - M + 1) * M) which simplifies to O(N * M) in the worst case, assuming K is not significantly larger than N*M.
 *
 * Space Complexity Analysis:
 * The space complexity is dominated by the data structure used to store the mappings.
 * If we use a Map where keys are characters and values are Sets of characters, in the worst case, each character can map to multiple other characters.
 * The number of unique characters is at most 26 (lowercase) + 26 (uppercase) + 10 (digits) = 62.
 * So, the space for the mapping data structure is O(Number of unique characters * Average mappings per character), which is roughly O(1) in terms of character set size, or O(K) in the worst case if all mappings involve unique old characters.
 * Thus, the space complexity is O(K) or O(1) if we consider the character set size constant.
 */
const matchSubstring = (s, sub, mappings) => {
    // Store mappings for efficient lookup.
    // `mappingMap` will be a Map where keys are characters from `sub`
    // and values are Sets of characters they can be replaced with.
    const mappingMap = new Map();

    // Populate the mappingMap.
    for (const [oldChar, newChar] of mappings) {
        if (!mappingMap.has(oldChar)) {
            mappingMap.set(oldChar, new Set());
        }
        mappingMap.get(oldChar).add(newChar);
    }

    const n = s.length;
    const m = sub.length;

    // Iterate through all possible starting positions of `sub` in `s`.
    // The window in `s` is `s.substring(i, i + m)`.
    for (let i = 0; i <= n - m; i++) {
        let possibleMatch = true; // Assume this window is a match until proven otherwise.

        // Compare the current window in `s` with `sub`.
        for (let j = 0; j < m; j++) {
            const sChar = s[i + j]; // Character from the current window in `s`.
            const subChar = sub[j]; // Character from `sub`.

            // If characters match directly, continue to the next character.
            if (sChar === subChar) {
                continue;
            }

            // If characters don't match, check if a replacement is allowed.
            // `subChar` can be replaced by `sChar` if `[subChar, sChar]` is in mappings.
            // This is checked by looking up `subChar` in `mappingMap` and seeing if `sChar` is in its set of allowed replacements.
            if (mappingMap.has(subChar) && mappingMap.get(subChar).has(sChar)) {
                // A valid replacement exists. Continue to the next character.
                continue;
            } else {
                // No direct match and no valid replacement.
                // This window `s.substring(i, i + m)` cannot match `sub`.
                possibleMatch = false;
                break; // Move to the next window in `s`.
            }
        }

        // If `possibleMatch` is still true after checking all characters in `sub`,
        // it means we found a valid match for the current window.
        if (possibleMatch) {
            return true;
        }
    }

    // If we've checked all possible windows in `s` and haven't found a match, return false.
    return false;
};
```