/**
 * Problem: Check if an Original String Exists Given Two Encoded Strings
 * Link: https://leetcode.com/problems/check-if-an-original-string-exists-given-two-encoded-strings/
 *
 * Approach:
 * This problem can be solved using dynamic programming with memoization. We can define a recursive function `canMatch(index1, index2, diff)`
 * that checks if the remaining parts of s1 (starting from `index1`) and s2 (starting from `index2`) can be matched, given a current
 * difference in the lengths of the original string segments represented by the encoded strings so far.
 *
 * `index1`: Current index in encoded string s1.
 * `index2`: Current index in encoded string s2.
 * `diff`: The difference in length between the original string segment represented by s1 and s2 up to the current indices.
 *         A positive `diff` means s1 represents a longer segment than s2.
 *         A negative `diff` means s2 represents a longer segment than s1.
 *         A `diff` of 0 means they represent segments of equal length.
 *
 * The base cases for the recursion are:
 * 1. If both `index1` and `index2` have reached the end of their respective strings:
 *    - If `diff` is 0, it means we have successfully matched the entire original string, so return `true`.
 *    - Otherwise, return `false`.
 * 2. If either `index1` or `index2` has reached the end but the other has not, and `diff` is not 0, it means we cannot match.
 *    Return `false`. (This is implicitly handled by the logic, but it's good to think about.)
 *
 * Recursive Steps:
 * We have two main scenarios at each step:
 *
 * Scenario 1: Current characters at `index1` and `index2` are both letters.
 *    - If `s1.charAt(index1) == s2.charAt(index2)`: We can match these letters. Recursively call `canMatch(index1 + 1, index2 + 1, diff)`.
 *    - If `s1.charAt(index1) != s2.charAt(index2)`: These letters don't match, so return `false`.
 *
 * Scenario 2: One or both of the current characters are digits, or one is a letter and the other a digit.
 *    We need to parse the numbers and adjust the `diff`.
 *
 *    Consider the character at `index1` in `s1`:
 *    - If it's a digit: Parse the number it represents (and potentially consecutive digits up to length 3). Let this number be `num1`.
 *      - We then recursively explore matching this `num1` characters from s2. This means trying to match the current character of s2 against `num1` characters, potentially starting with numbers or letters in s2.
 *      - For each possible way to consume `num1` characters from s2 (either as letters or by parsing numbers in s2), we update `diff` and make a recursive call.
 *        - If `s2.charAt(index2)` is a letter: We consume `num1` characters. If `num1 == 1`, we advance `index2` and recurse with `canMatch(index1 + 1, index2 + 1, diff - 1)`. (Length of s1 segment is `num1`, length of s2 segment is 1, so `diff` changes by `num1 - 1`).
 *        - If `s2.charAt(index2)` is a digit: Parse the number `num2`. We consume `num1` characters from s1 and `num2` characters from s2. The new difference will be `diff - num1 + num2`. We advance `index1` by the number of digits parsed for `num1`, and `index2` by the number of digits parsed for `num2`. Recurse with `canMatch(new_index1, new_index2, diff - num1 + num2)`.
 *    - If it's a letter: This letter consumes 1 character from the original string. So, `diff` decreases by 1. We then try to match this letter with either a single letter from s2 or a number from s2.
 *      - If `s2.charAt(index2)` is a letter: If `s1.charAt(index1) == s2.charAt(index2)`, recurse with `canMatch(index1 + 1, index2 + 1, diff - 1)`.
 *      - If `s2.charAt(index2)` is a digit: Parse `num2`. If `diff - 1 + num2 == 0`, it means we can match. Recurse with `canMatch(index1 + 1, index2 + digits_in_num2, diff - 1 + num2)`.
 *
 *    Similarly, consider the character at `index2` in `s2`:
 *    - If it's a digit: Parse the number `num2`. `diff` increases by `num2`. We then try to match this `num2` with characters from s1.
 *    - If it's a letter: This letter consumes 1 character. `diff` increases by 1. We try to match this letter with characters from s1.
 *
 * The core idea is to maintain the `diff` and at each step, consider all valid ways to consume characters from both `s1` and `s2` that could correspond to the same original string.
 *
 * Memoization:
 * To avoid redundant computations, we use a 3D DP table `memo[index1][index2][diff + offset]`.
 * The `diff` can range from -(s1.length + s2.length) to (s1.length + s2.length). To use it as an array index, we offset it. A reasonable offset would be `s1.length + s2.length`.
 * The state would be `memo[index1][index2][diff_with_offset]`.
 *
 * Helper function `parseNumber(s, index)`: This function parses a number from the string `s` starting at `index`. It returns a pair: the parsed number and the new index after parsing.
 *
 * Time Complexity:
 * O(N1 * N2 * (N1 + N2)) where N1 and N2 are the lengths of s1 and s2.
 * The `diff` can range up to `N1 + N2`. For each state (index1, index2, diff), we might explore multiple transitions, but each transition involves parsing numbers (at most 3 digits) and advancing indices. The total number of states is roughly `N1 * N2 * (N1 + N2)`.
 *
 * Space Complexity:
 * O(N1 * N2 * (N1 + N2)) for the memoization table.
 */
class Solution {
    // Memoization table: memo[index1][index2][diff_with_offset]
    // Stores the result of canMatch(index1, index2, diff).
    // 0: uncomputed, 1: true, -1: false
    Boolean[][][] memo;
    String s1, s2;
    int offset; // To handle negative diff values in array indices

    public boolean possiblyEquals(String s1, String s2) {
        this.s1 = s1;
        this.s2 = s2;
        // The maximum possible difference in lengths can be the sum of lengths of both strings
        // For example, s1="100", s2="abc". diff can be 3.
        // Or s1="a", s2="100". diff can be -3.
        // A safe offset is the maximum possible length, which is around 40+40=80.
        // Let's use a slightly larger offset to be safe, e.g., 100.
        offset = 100;
        memo = new Boolean[s1.length() + 1][s2.length() + 1][2 * offset + 1];
        return canMatch(0, 0, 0);
    }

    // Recursive function to check if remaining parts of s1 and s2 can match
    // index1: current index in s1
    // index2: current index in s2
    // diff: current difference in length of original segments represented by s1 and s2
    private boolean canMatch(int index1, int index2, int diff) {
        // Check memoization table
        if (memo[index1][index2][diff + offset] != null) {
            return memo[index1][index2][diff + offset];
        }

        // Base Case: Both strings are fully parsed
        if (index1 == s1.length() && index2 == s2.length()) {
            // If diff is 0, it means the lengths match perfectly.
            return memo[index1][index2][diff + offset] = (diff == 0);
        }

        // If diff becomes too large or too small, it's impossible to match.
        // The maximum possible remaining difference is the sum of remaining lengths.
        if (Math.abs(diff) > (s1.length() - index1) + (s2.length() - index2)) {
            return memo[index1][index2][diff + offset] = false;
        }

        boolean result = false;

        // Case 1: Current character in s1 is a digit
        if (index1 < s1.length() && Character.isDigit(s1.charAt(index1))) {
            int num1 = 0;
            int i = index1;
            // Parse number from s1 (at most 3 digits)
            while (i < s1.length() && Character.isDigit(s1.charAt(i))) {
                num1 = num1 * 10 + (s1.charAt(i) - '0');
                // Optimization: If number exceeds remaining length of s2 plus current diff, it's impossible.
                // This check is important to prune branches early.
                if (num1 > s2.length() - index2 + diff) {
                    break;
                }
                // Try matching this number with the remaining part of s2
                // The new difference will be `diff - num1 + consumed_from_s2`
                // Here, we assume we are consuming `num1` characters from s1.
                // We explore two possibilities for s2:
                // 1. s2 starts with a letter: This letter consumes 1 character from the original string.
                //    The diff becomes `diff - num1 + 1`. The original string length represented by this segment is `num1`.
                if (index2 < s2.length() && Character.isLetter(s2.charAt(index2))) {
                    if (canMatch(i + 1, index2 + 1, diff - num1 + 1)) {
                        result = true;
                        break; // Found a match, no need to continue parsing num1
                    }
                }
                // 2. s2 starts with a digit: This represents a number of characters from the original string.
                //    We need to parse this number and calculate the new diff.
                else if (index2 < s2.length() && Character.isDigit(s2.charAt(index2))) {
                    int num2 = 0;
                    int j = index2;
                    while (j < s2.length() && Character.isDigit(s2.charAt(j))) {
                        num2 = num2 * 10 + (s2.charAt(j) - '0');
                        // The new difference is `diff - num1 + num2`
                        if (canMatch(i + 1, j + 1, diff - num1 + num2)) {
                            result = true;
                            break; // Found a match
                        }
                        j++;
                    }
                    if (result) break; // If inner loop found a match, break outer
                } else { // s2 is exhausted or starts with a character we can't form num2 from
                    // If we have parsed a number `num1` and s2 is exhausted, it can only match if diff - num1 == 0
                    if (index2 == s2.length() && diff - num1 == 0) {
                        result = true;
                        break;
                    }
                }
                i++; // Move to the next digit in s1 to parse a larger number
            }
        }

        // Case 2: Current character in s2 is a digit
        // This is handled symmetrically to Case 1. If Case 1 didn't find a result, try this.
        if (!result && index2 < s2.length() && Character.isDigit(s2.charAt(index2))) {
            int num2 = 0;
            int j = index2;
            // Parse number from s2 (at most 3 digits)
            while (j < s2.length() && Character.isDigit(s2.charAt(j))) {
                num2 = num2 * 10 + (s2.charAt(j) - '0');
                // Optimization: If number exceeds remaining length of s1 plus current diff, it's impossible.
                if (num2 > s1.length() - index1 - diff) {
                    break;
                }
                // Try matching this number with the remaining part of s1
                // The new difference will be `diff + num2 - consumed_from_s1`
                // Here, we assume we are consuming `num2` characters from s2.
                // We explore two possibilities for s1:
                // 1. s1 starts with a letter: This letter consumes 1 character from the original string.
                //    The diff becomes `diff + num2 - 1`. The original string length represented by this segment is `num2`.
                if (index1 < s1.length() && Character.isLetter(s1.charAt(index1))) {
                    if (canMatch(index1 + 1, j + 1, diff + num2 - 1)) {
                        result = true;
                        break; // Found a match
                    }
                }
                // 2. s1 starts with a digit: This represents a number of characters from the original string.
                //    We need to parse this number and calculate the new diff.
                else if (index1 < s1.length() && Character.isDigit(s1.charAt(index1))) {
                    int num1 = 0;
                    int i = index1;
                    while (i < s1.length() && Character.isDigit(s1.charAt(i))) {
                        num1 = num1 * 10 + (s1.charAt(i) - '0');
                        // The new difference is `diff + num2 - num1`
                        if (canMatch(i + 1, j + 1, diff + num2 - num1)) {
                            result = true;
                            break; // Found a match
                        }
                        i++;
                    }
                    if (result) break; // If inner loop found a match, break outer
                } else { // s1 is exhausted or starts with a character we can't form num1 from
                    // If we have parsed a number `num2` and s1 is exhausted, it can only match if diff + num2 == 0
                    if (index1 == s1.length() && diff + num2 == 0) {
                        result = true;
                        break;
                    }
                }
                j++; // Move to the next digit in s2 to parse a larger number
            }
        }

        // Case 3: Current characters in both s1 and s2 are letters
        // This case is only considered if no numeric parsing led to a solution, or if both are letters initially.
        // It also acts as a fallback.
        if (!result && index1 < s1.length() && index2 < s2.length() && Character.isLetter(s1.charAt(index1)) && Character.isLetter(s2.charAt(index2))) {
            // If the letters match, we consume one character from each string.
            // The difference in length decreases by 1 (since both contribute 1 char to original string).
            if (s1.charAt(index1) == s2.charAt(index2)) {
                if (canMatch(index1 + 1, index2 + 1, diff - 1)) {
                    result = true;
                }
            }
            // If letters don't match, result remains false.
        }

        // Store the computed result in the memoization table
        return memo[index1][index2][diff + offset] = result;
    }
}