// This problem asks us to calculate the sum of appeals of all possible substrings of a given string.
// The appeal of a string is defined as the number of distinct characters it contains.
//
// Approach:
// Instead of iterating through all substrings and calculating their appeals, which would be O(n^3) or O(n^2) with optimization,
// we can use dynamic programming or a more direct counting approach.
//
// Consider a character `s[i]`. For each substring that *ends* at `s[i]`, we want to know how many new distinct characters this substring adds to its appeal.
//
// Let's iterate through the string from left to right. For each character `s[i]`, we want to count how many substrings ending at `i` have `s[i]` as a new distinct character.
//
// For a character `s[i]`, if its previous occurrence was at index `prev_idx`, then any substring ending at `i` that starts *after* `prev_idx` will consider `s[i]` as a new distinct character.
//
// For example, if `s = "abacaba"` and we are at `i = 3` (character 'c').
// If the previous 'c' was at index `prev_c_idx`, then any substring `s[k...3]` where `k > prev_c_idx` will introduce a new distinct character 'c' if 'c' wasn't present in `s[k...2]`.
//
// A more efficient way is to focus on the contribution of each character to the total appeal.
// For each character `s[i]`, we need to count the number of substrings that *contain* `s[i]` and where `s[i]` is the *first* occurrence of this character within that substring.
//
// Let's maintain the last seen index for each character ('a' through 'z').
// When we encounter `s[i]`, let `last[c]` be the index of the previous occurrence of character `c`.
//
// For a character `s[i]`, and its previous occurrence at `prev_idx = last[s[i]]`,
// any substring `s[j...i]` where `j` is between `prev_idx + 1` and `i` (inclusive) will have `s[i]` as a "new" distinct character if `s[i]` was not present in `s[j...i-1]`.
//
// This problem can be rephrased: For each character `s[i]`, how many substrings contain `s[i]` such that `s[i]` contributes to the appeal of that substring?
//
// Consider the character `s[i]`. Let `prev_i` be the index of the previous occurrence of `s[i]`, and `prev_prev_i` be the index of the occurrence before that.
// If `s[i]` is the current character at index `i`, we want to count substrings `s[l...r]` where `l <= i <= r` and `s[i]` is distinct within `s[l...r]`.
//
// A simpler DP approach:
// Let `dp[i]` be the total appeal of all substrings ending at index `i`.
// When we move from `i-1` to `i`:
// The substrings ending at `i` are: `s[i]`, `s[i-1...i]`, `s[i-2...i]`, ..., `s[0...i]`.
//
// For `s[i]`, let its previous occurrence be at `prev_idx`.
//
// If `s[i]` is a new character (no previous occurrence):
// The substrings ending at `i` are:
// `s[i]` (appeal 1)
// `s[i-1...i]` (appeal depends on `s[i-1]` and `s[i]`)
// ...
// `s[0...i]` (appeal depends on `s[0...i-1]` and `s[i]`)
//
// Let's use a single pass approach that calculates the contribution of each character `s[i]` to the total appeal.
// For each character `s[i]`, it adds `1` to the appeal of any substring `s[j...k]` if `j <= i <= k` and `s[i]` has not appeared in `s[j...i-1]`.
//
// Let `last_pos[char]` store the last seen index of `char`. Initialize to -1.
// Let `second_last_pos[char]` store the second to last seen index of `char`. Initialize to -1.
//
// Iterate `i` from 0 to `n-1` (where `n` is `s.length`):
//   Current character `c = s[i]`.
//   Previous occurrence of `c` was at `prev_c = last_pos[c]`.
//   Second previous occurrence of `c` was at `second_prev_c = second_last_pos[c]`.
//
//   For the character `s[i]`, it contributes to substrings `s[j...k]` where `j <= i <= k`.
//   The number of substrings `s[j...i]` ending at `i` is `i + 1`.
//   If `s[i]` is the first occurrence of this character, it contributes 1 to the appeal of all `i+1` substrings ending at `i`.
//   If `s[i]` has a previous occurrence at `prev_c`, then `s[i]` contributes to the appeal of substrings `s[j...i]` where `j` is from `prev_c + 1` to `i`.
//   The number of such starting positions is `i - (prev_c + 1) + 1 = i - prev_c`.
//   These substrings `s[prev_c+1 ... i]` ... `s[i...i]` will have `s[i]` as a new character.
//
// Let's refine the contribution of `s[i]` to the *total* appeal.
// `s[i]` is part of substrings `s[l...r]` where `l <= i <= r`.
// For `s[i]` to contribute `1` to the appeal of `s[l...r]`, it must be that `s[i]` is not present in `s[l...i-1]`.
//
// Consider the character `s[i]`. Its previous occurrence was at `prev_idx = last_pos[s[i]]`.
// The number of substrings `s[j...i]` ending at `i` is `i + 1`.
// The number of substrings `s[j...i]` where `s[i]` is a *new* character is `i - prev_idx`.
// These are the substrings starting from `prev_idx + 1` up to `i`.
// For example, if `s = "aba"`, at `i = 2` ('a'). `prev_idx` for 'a' is 0.
// Substrings ending at index 2: "a", "ba", "aba".
// `prev_idx` for 'a' is 0.
// Substrings starting from `0 + 1 = 1` up to `2`:
// `s[1...2]` = "ba" (appeal of 'a' is new)
// `s[2...2]` = "a" (appeal of 'a' is new)
// Number of such substrings = `i - prev_idx = 2 - 0 = 2`.
//
// The number of substrings ending at index `i` is `i + 1`.
// The number of substrings ending at index `i` that *already* contained `s[i]` before index `i` is `prev_idx + 1` (these are substrings starting from index 0 to `prev_idx`).
// So, the number of substrings ending at `i` that introduce `s[i]` as a *new* distinct character is `(i + 1) - (prev_idx + 1) = i - prev_idx`.
//
// This logic is almost correct, but it only considers substrings ending at `i`. We need to consider all substrings `s[l...r]` where `l <= i <= r`.
//
// Let's use the idea that for each character `s[i]`, it adds 1 to the appeal of substrings `s[l...r]` such that `l <= i <= r`, and `s[i]` is the *first* occurrence of this character in `s[l...r]`.
//
// For character `s[i]` at index `i`:
// Let `prev = last_pos[s[i]]` (index of previous occurrence of `s[i]`).
// Let `second_prev = second_last_pos[s[i]]` (index of occurrence before `prev`).
//
// The character `s[i]` contributes to appeal for substrings `s[l...r]` where `l <= i <= r`.
// For `s[i]` to be a *new* distinct character in `s[l...r]`, it must be that `l > prev`.
// So `l` can range from `prev + 1` to `i`.
// And `r` can range from `i` to `n-1`.
//
// Number of choices for `l`: `i - (prev + 1) + 1 = i - prev`.
// Number of choices for `r`: `(n-1) - i + 1 = n - i`.
//
// So, the total contribution of `s[i]` to the global sum is `(i - prev) * (n - i)`.
// This formula works if `s[i]` is a new character overall, i.e., `prev == -1`.
//
// If `s[i]` has appeared before at `prev`, then we only care about substrings starting *after* `prev`.
// The substrings `s[l...r]` where `l` is between `prev + 1` and `i`, and `r` is between `i` and `n-1`.
// The number of such starting positions `l` is `i - (prev + 1) + 1 = i - prev`.
// The number of such ending positions `r` is `(n - 1) - i + 1 = n - i`.
// So contribution is `(i - prev) * (n - i)`.
//
// Example: s = "abbca", n = 5
//
// i=0, s[0]='a'. last_pos['a'] = -1. Contribution = (0 - (-1)) * (5 - 0) = 1 * 5 = 5.
//   Update: second_last_pos['a'] = -1, last_pos['a'] = 0.
//
// i=1, s[1]='b'. last_pos['b'] = -1. Contribution = (1 - (-1)) * (5 - 1) = 2 * 4 = 8.
//   Update: second_last_pos['b'] = -1, last_pos['b'] = 1.
//
// i=2, s[2]='b'. last_pos['b'] = 1. Contribution = (2 - 1) * (5 - 2) = 1 * 3 = 3.
//   Update: second_last_pos['b'] = 1, last_pos['b'] = 2.
//
// i=3, s[3]='c'. last_pos['c'] = -1. Contribution = (3 - (-1)) * (5 - 3) = 4 * 2 = 8.
//   Update: second_last_pos['c'] = -1, last_pos['c'] = 3.
//
// i=4, s[4]='a'. last_pos['a'] = 0. Contribution = (4 - 0) * (5 - 4) = 4 * 1 = 4.
//   Update: second_last_pos['a'] = 0, last_pos['a'] = 4.
//
// Total sum = 5 + 8 + 3 + 8 + 4 = 28. This matches Example 1.
//
// Let's trace "code", n = 4
//
// i=0, s[0]='c'. last_pos['c'] = -1. Contribution = (0 - (-1)) * (4 - 0) = 1 * 4 = 4.
//   Update: last_pos['c'] = 0.
//
// i=1, s[1]='o'. last_pos['o'] = -1. Contribution = (1 - (-1)) * (4 - 1) = 2 * 3 = 6.
//   Update: last_pos['o'] = 1.
//
// i=2, s[2]='d'. last_pos['d'] = -1. Contribution = (2 - (-1)) * (4 - 2) = 3 * 2 = 6.
//   Update: last_pos['d'] = 2.
//
// i=3, s[3]='e'. last_pos['e'] = -1. Contribution = (3 - (-1)) * (4 - 3) = 4 * 1 = 4.
//   Update: last_pos['e'] = 3.
//
// Total sum = 4 + 6 + 6 + 4 = 20. This matches Example 2.
//
// The logic seems to be: for each character `s[i]`, its contribution to the total appeal is the number of substrings `s[l...r]` such that `l <= i <= r` AND `s[i]` is the first occurrence of its kind in `s[l...r]`.
//
// If `s[i]` is the current character at index `i`, and its previous occurrence was at `prev_idx = last_pos[s[i]]`.
// For `s[i]` to be the *first* occurrence in `s[l...r]`, we must have `l > prev_idx`.
// So, `l` can be any index from `prev_idx + 1` to `i`.
// `r` can be any index from `i` to `n-1`.
//
// Number of choices for `l` = `i - (prev_idx + 1) + 1 = i - prev_idx`.
// Number of choices for `r` = `(n - 1) - i + 1 = n - i`.
//
// So, the contribution of `s[i]` is `(i - prev_idx) * (n - i)`.
// This formula holds even when `prev_idx` is -1 (meaning it's the first occurrence). In that case, `i - (-1) = i + 1`, which is the correct number of starting positions from 0 to `i`.
//
// We need to update `last_pos` after calculating the contribution for the current character.
//
// Time Complexity: O(n), where n is the length of the string s. We iterate through the string once. Hash table operations (access and update) are O(1) on average for characters.
// Space Complexity: O(1), because the `last_pos` and `second_last_pos` maps (or arrays) store at most 26 entries (for lowercase English letters).
//
// Implementation details:
// Use an array of size 26 for `last_pos`, initialized to -1.
// Map characters to indices: `char.charCodeAt(0) - 'a'.charCodeAt(0)`.
//
// The state we need to keep track of for each character is its last seen position.
// `last_pos[char_code]` = index of the last occurrence of the character represented by `char_code`.
// Initialize `last_pos` with -1 for all 26 characters.
// Initialize `total_appeal = 0`.
// Iterate `i` from 0 to `s.length - 1`:
//   `char_code = s.charCodeAt(i) - 97` (where 97 is ASCII for 'a').
//   `prev_pos = last_pos[char_code]`.
//   `contribution = (i - prev_pos) * (s.length - i)`.
//   `total_appeal += contribution`.
//   `last_pos[char_code] = i`.
// Return `total_appeal`.
//
// This appears to be the correct, efficient approach.

/**
 * @param {string} s
 * @return {number}
 */
var totalAppealSum = function(s) {
    // Problem Summary: Calculate the sum of appeals of all substrings.
    // Appeal is the number of distinct characters in a string.
    // Link: https://leetcode.com/problems/total-appeal-of-a-string/
    //
    // Approach:
    // We iterate through the string and for each character `s[i]`, we calculate its contribution to the total appeal.
    // A character `s[i]` contributes to the appeal of a substring `s[l...r]` if `l <= i <= r` and `s[i]` is the first occurrence of its kind within `s[l...r]`.
    //
    // Let `last_pos[char_code]` store the index of the last seen occurrence of the character corresponding to `char_code`. Initialize all to -1.
    // For a character `s[i]` at index `i`:
    //   Let `prev_idx` be the index of its previous occurrence (i.e., `last_pos[s[i]]`).
    //   For `s[i]` to be the first occurrence in a substring `s[l...r]`, the start index `l` must be greater than `prev_idx`.
    //   So, `l` can range from `prev_idx + 1` to `i`. The number of possible `l` values is `i - (prev_idx + 1) + 1 = i - prev_idx`.
    //   The end index `r` can range from `i` to `s.length - 1`. The number of possible `r` values is `(s.length - 1) - i + 1 = s.length - i`.
    //   Therefore, the total number of substrings `s[l...r]` where `s[i]` is the first occurrence and `l <= i <= r` is `(i - prev_idx) * (s.length - i)`.
    //   We add this contribution to our total appeal sum.
    //   After processing `s[i]`, we update `last_pos[s[i]]` to `i`.
    //
    // Time Complexity: O(n), where n is the length of the string `s`. We iterate through the string once. Array lookups and updates are O(1).
    // Space Complexity: O(1), as we use a fixed-size array (26 elements) to store the last seen positions of characters.
    
    const n = s.length;
    // Array to store the last seen index of each character ('a' to 'z').
    // Initialize with -1, indicating no previous occurrence.
    const last_pos = new Array(26).fill(-1);
    
    let total_appeal = 0;
    
    // Iterate through the string from left to right.
    for (let i = 0; i < n; i++) {
        // Get the character code for the current character, mapped to 0-25 for 'a'-'z'.
        const char_code = s.charCodeAt(i) - 97; // 97 is ASCII for 'a'
        
        // Get the index of the previous occurrence of this character.
        const prev_pos = last_pos[char_code];
        
        // Calculate the number of substrings starting from `prev_pos + 1` up to `i` (inclusive).
        // These are the valid starting points `l` for substrings `s[l...r]` where `s[i]` is the first occurrence.
        // Number of choices for `l`: `i - (prev_pos + 1) + 1 = i - prev_pos`.
        const num_start_choices = i - prev_pos;
        
        // Calculate the number of substrings ending from `i` up to `n - 1` (inclusive).
        // These are the valid ending points `r` for substrings `s[l...r]` where `s[i]` is the first occurrence.
        // Number of choices for `r`: `(n - 1) - i + 1 = n - i`.
        const num_end_choices = n - i;
        
        // The contribution of the current character `s[i]` to the total appeal is the product of
        // the number of valid starting positions and the number of valid ending positions.
        const contribution = num_start_choices * num_end_choices;
        
        // Add this contribution to the total appeal sum.
        total_appeal += contribution;
        
        // Update the last seen position for the current character to the current index `i`.
        last_pos[char_code] = i;
    }
    
    // Return the total appeal sum of all substrings.
    return total_appeal;
};
