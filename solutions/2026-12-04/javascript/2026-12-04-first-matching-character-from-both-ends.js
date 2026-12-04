// Summary: Find the smallest index i where the character at s[i] matches the character at s[n-i-1].
// Link: https://leetcode.com/problems/first-matching-character-from-both-ends/
// Approach:
// We can use a two-pointer approach. One pointer `left` starts at the beginning of the string (index 0),
// and another pointer `right` starts at the end of the string (index n-1).
// We iterate from the left, comparing s[left] with s[right].
// If s[left] matches s[right], we've found the smallest index `left` that satisfies the condition, so we return `left`.
// We increment `left` and decrement `right` in each iteration.
// The loop continues as long as `left` is less than or equal to `right`.
// If the loop finishes without finding a match, it means no such index exists, so we return -1.
// Time Complexity: O(n), where n is the length of the string s. In the worst case, we might iterate through half of the string.
// Space Complexity: O(1), as we are only using a few variables for pointers and not any additional data structures that grow with the input size.
/**
 * @param {string} s
 * @return {number}
 */
var firstMatchingCharacter = function(s) {
    // Initialize left pointer to the start of the string
    let left = 0;
    // Initialize right pointer to the end of the string
    let right = s.length - 1;

    // Iterate while the left pointer is less than or equal to the right pointer
    while (left <= right) {
        // Check if the character at the left pointer matches the character at the right pointer
        if (s[left] === s[right]) {
            // If they match, this is the smallest index satisfying the condition, so return it
            return left;
        }
        // Move the left pointer one step to the right
        left++;
        // Move the right pointer one step to the left
        right--;
    }

    // If the loop completes without finding a match, return -1
    return -1;
};
```