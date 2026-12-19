// Problem: Check If String Is a Prefix of Array
// Link: https://leetcode.com/problems/check-if-string-is-a-prefix-of-array/
// Approach:
// We can iterate through the `words` array and build a prefix string by concatenating
// the elements. At each step, we compare the currently built prefix with the target
// string `s`. If they match at any point, it means `s` can be formed by concatenating
// a prefix of `words`. If the built prefix exceeds the length of `s` without a match,
// or if we run out of `words` and haven't matched `s`, then `s` is not a prefix.
// Time Complexity: O(N * L), where N is the length of `words` and L is the average
// length of words[i]. In the worst case, we might concatenate all words and compare
// against `s`. The total length of concatenated words can be up to s.length.
// Space Complexity: O(S), where S is the length of string `s`. This is due to the
// temporary string builder or string concatenation used to construct the prefix.
// In the worst case, the built prefix can be as long as `s`.

class Solution {
    public boolean isPrefixString(String s, String[] words) {
        // Use a StringBuilder to efficiently build the prefix string.
        StringBuilder currentPrefix = new StringBuilder();

        // Iterate through each word in the 'words' array.
        for (String word : words) {
            // Append the current word to the prefix.
            currentPrefix.append(word);

            // Convert the StringBuilder to a String for comparison.
            String builtString = currentPrefix.toString();

            // Check if the built string is equal to the target string 's'.
            // If they are equal, it means 's' is a prefix string of 'words'.
            if (builtString.equals(s)) {
                return true;
            }

            // If the built string becomes longer than 's' and it's not equal to 's',
            // then 's' cannot be a prefix string formed by this or further concatenations.
            // We can safely break early.
            if (builtString.length() > s.length()) {
                break;
            }
        }

        // If we have iterated through all words and haven't found a match,
        // or if the loop broke because the prefix became too long, return false.
        return false;
    }
}
