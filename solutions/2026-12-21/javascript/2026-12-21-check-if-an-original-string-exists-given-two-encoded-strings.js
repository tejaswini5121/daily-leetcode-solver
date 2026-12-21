/**
 * @summary Checks if two encoded strings can originate from the same original string.
 * @link https://leetcode.com/problems/check-if-an-original-string-exists-given-two-encoded-strings/
 * @approach This problem can be solved using dynamic programming. We use a 2D DP table where `dp[i][j]` represents
 * whether the prefixes `s1[:i]` and `s2[:j]` can be derived from a common original string.
 * The transitions involve matching characters, parsing numbers, and advancing pointers accordingly.
 *
 * When parsing a number, we need to consider how many characters it represents in the original string.
 * For example, if `s1[i]` is a digit, it represents a number that consumes some characters from the original string.
 * Similarly, if `s2[j]` is a digit, it represents a number that consumes characters from the original string.
 *
 * The state `dp[i][j]` can be true if:
 * 1. `s1[i]` and `s2[j]` are the same character: `dp[i+1][j+1]` is true.
 * 2. `s1[i]` is a character and `s2[j]` is a digit: We parse the digit(s) at `s2[j]`. Let the parsed number be `num`.
 *    If `dp[i+1][j + length_of_num_in_s2]` is true, then `dp[i][j]` is true. This means `s1[i]` corresponds to
 *    the `num` characters represented by `s2[j]`.
 * 3. `s1[i]` is a digit and `s2[j]` is a character: Similar to case 2, but roles are reversed.
 * 4. `s1[i]` and `s2[j]` are digits: We parse numbers from both `s1` and `s2`. Let the parsed numbers be `num1` and `num2`.
 *    If `num1 == num2` and `dp[i + length_of_num1_in_s1][j + length_of_num2_in_s2]` is true, then `dp[i][j]` is true.
 *
 * The base case is `dp[s1.length][s2.length] = true` (empty strings match).
 * We iterate from the end of the strings backwards to fill the DP table.
 *
 * The state `dp[i][j]` can be defined as whether the suffix `s1[i:]` and `s2[j:]` can be derived from a common original string.
 *
 * Time Complexity: O(N * M * K), where N is the length of s1, M is the length of s2, and K is the maximum number of consecutive digits (which is 3 here).
 * The K factor comes from parsing numbers up to 3 digits.
 * Space Complexity: O(N * M) for the DP table.
 */
var possiblyEquals = function(s1, s2) {
    const n1 = s1.length;
    const n2 = s2.length;

    // dp[i][j] will be true if s1[i:] and s2[j:] can be derived from a common original string.
    // We use a map for memoization to handle the same states being computed multiple times.
    // The key will be a string "i,j".
    const memo = new Map();

    /**
     * Helper function to parse a number starting from a given index in a string.
     * @param {string} s The string to parse from.
     * @param {number} index The starting index.
     * @returns {[number, number]} A tuple containing the parsed number and the number of characters consumed in the string.
     */
    function parseNum(s, index) {
        let num = 0;
        let count = 0;
        while (index < s.length && s.charAt(index) >= '0' && s.charAt(index) <= '9') {
            num = num * 10 + (s.charAt(index) - '0');
            count++;
            index++;
        }
        return [num, count];
    }

    /**
     * Recursive DP function to check if s1[i:] and s2[j:] can match.
     * @param {number} i Current index in s1.
     * @param {number} j Current index in s2.
     * @returns {boolean} True if the suffixes match, false otherwise.
     */
    function solve(i, j) {
        // If we have reached the end of both strings, they match.
        if (i === n1 && j === n2) {
            return true;
        }

        // If we have already computed this state, return the memoized result.
        const key = `${i},${j}`;
        if (memo.has(key)) {
            return memo.get(key);
        }

        let result = false;

        // Case 1: Both current characters are letters.
        if (i < n1 && j < n2 && s1.charAt(i) >= 'a' && s1.charAt(i) <= 'z' && s2.charAt(j) >= 'a' && s2.charAt(j) <= 'z') {
            if (s1.charAt(i) === s2.charAt(j)) {
                result = solve(i + 1, j + 1);
            }
        }
        // Case 2: s1 has a letter, s2 has a number.
        else if (i < n1 && s1.charAt(i) >= 'a' && s1.charAt(i) <= 'z' && j < n2 && s2.charAt(j) >= '0' && s2.charAt(j) <= '9') {
            const [num, count] = parseNum(s2, j);
            // If the number of characters represented by s2's number matches s1's current character.
            if (num === 1) {
                result = solve(i + 1, j + count);
            }
        }
        // Case 3: s1 has a number, s2 has a letter.
        else if (i < n1 && s1.charAt(i) >= '0' && s1.charAt(i) <= '9' && j < n2 && s2.charAt(j) >= 'a' && s2.charAt(j) <= 'z') {
            const [num, count] = parseNum(s1, i);
            // If the number of characters represented by s1's number matches s2's current character.
            if (num === 1) {
                result = solve(i + count, j + 1);
            }
        }
        // Case 4: Both have numbers.
        else if (i < n1 && s1.charAt(i) >= '0' && s1.charAt(i) <= '9' && j < n2 && s2.charAt(j) >= '0' && s2.charAt(j) <= '9') {
            const [num1, count1] = parseNum(s1, i);
            const [num2, count2] = parseNum(s2, j);
            // If the numbers are equal, we advance both pointers by their respective counts.
            if (num1 === num2) {
                result = solve(i + count1, j + count2);
            }
        }
        // Case 5: s1 has a letter, s2 has reached the end.
        else if (i < n1 && s1.charAt(i) >= 'a' && s1.charAt(i) <= 'z' && j === n2) {
            // If s1 still has letters, it cannot match an empty suffix of s2.
            result = false;
        }
        // Case 6: s1 has reached the end, s2 has a letter.
        else if (i === n1 && j < n2 && s2.charAt(j) >= 'a' && s2.charAt(j) <= 'z') {
            // If s2 still has letters, it cannot match an empty suffix of s1.
            result = false;
        }
        // Case 7: s1 has a number, s2 has reached the end.
        else if (i < n1 && s1.charAt(i) >= '0' && s1.charAt(i) <= '9' && j === n2) {
            const [num1, count1] = parseNum(s1, i);
            // If s1's number represents 0 characters, then it can match an empty suffix of s2.
            if (num1 === 0) {
                result = solve(i + count1, j);
            } else {
                result = false; // Cannot match a non-zero number with an empty string.
            }
        }
        // Case 8: s1 has reached the end, s2 has a number.
        else if (i === n1 && j < n2 && s2.charAt(j) >= '0' && s2.charAt(j) <= '9') {
            const [num2, count2] = parseNum(s2, j);
            // If s2's number represents 0 characters, then it can match an empty suffix of s1.
            if (num2 === 0) {
                result = solve(i, j + count2);
            } else {
                result = false; // Cannot match a non-zero number with an empty string.
            }
        }
        // If we are at the end of one string and the other string has a number,
        // we need to ensure that the number represents 0 characters remaining,
        // which is only possible if the number itself is 0.
        else if (i < n1 && s1.charAt(i) >= '0' && s1.charAt(i) <= '9' && j === n2) {
            const [num, count] = parseNum(s1, i);
            if (num === 0) {
                result = solve(i + count, j);
            }
        } else if (i === n1 && j < n2 && s2.charAt(j) >= '0' && s2.charAt(j) <= '9') {
            const [num, count] = parseNum(s2, j);
            if (num === 0) {
                result = solve(i, j + count);
            }
        }

        // Memoize the result before returning.
        memo.set(key, result);
        return result;
    }

    // Start the DP from the beginning of both strings.
    return solve(0, 0);
};
