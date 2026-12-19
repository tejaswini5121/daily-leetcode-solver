/**
 * @summary Checks if a string `s` can be formed by concatenating the first `k` strings from a given array `words`.
 * @link https://leetcode.com/problems/check-if-string-is-a-prefix-of-array/
 * @approach Iterate through the `words` array, concatenating each word to a running prefix string.
 *           At each step, compare the running prefix with the target string `s`.
 *           If the running prefix becomes equal to `s` at any point, return `true`.
 *           If the running prefix exceeds the length of `s` without matching, or if we exhaust all words without a match, return `false`.
 * @timeComplexity O(N * L), where N is the number of words in the `words` array and L is the average length of a word.
 *                 In the worst case, we might iterate through all words and compare characters up to the length of `s`.
 *                 The maximum length of `s` is 1000, and the maximum total length of words can also be constrained.
 *                 A more precise upper bound on character comparisons would be `s.length`.
 * @spaceComplexity O(L) in the worst case, where L is the length of the constructed prefix string, which can be at most `s.length`.
 *                  This space is used to store the `currentPrefix`.
 */
const isPrefixString = (s, words) => {
    // Initialize an empty string to store the concatenated prefix.
    let currentPrefix = "";

    // Iterate through each word in the 'words' array.
    for (let i = 0; i < words.length; i++) {
        // Append the current word to the 'currentPrefix'.
        currentPrefix += words[i];

        // Check if the 'currentPrefix' is equal to the target string 's'.
        if (currentPrefix === s) {
            // If they are equal, it means 's' is a prefix string formed by the first i+1 words.
            return true;
        }

        // Optimization: If the 'currentPrefix' becomes longer than 's' and they are not equal,
        // it's impossible for 's' to be a prefix string. We can stop early.
        if (currentPrefix.length > s.length) {
            return false;
        }
    }

    // If the loop finishes and we haven't found a match, it means 's' is not a prefix string.
    return false;
};
```