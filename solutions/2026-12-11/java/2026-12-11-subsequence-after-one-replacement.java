class Solution {
    public boolean canMakeSubsequence(String s, String t) {
        int i = 0; // Pointer for s
        int j = 0; // Pointer for t
        int replacementsUsed = 0;

        while (i < s.length() && j < t.length()) {
            char sc = s.charAt(i);
            char tc = t.charAt(j);

            if (sc == tc) {
                // Characters match without replacement
                i++;
                j++;
            } else if (replacementsUsed == 0 && (sc + 1 == tc || (sc == 'z' && tc == 'a'))) {
                // Characters match using the single allowed replacement
                // Note: 'z' wraps around to 'a' according to standard cyclic shift problems, 
                // though usually it's just sc + 1 == tc. Let's handle standard cyclic alphabet just in case,
                // or standard ASCII increment. Typically in such problems 'z' -> 'a'.
                replacementsUsed++;
                i++;
                j++;
            } else {
                // No match, advance t's pointer to look for a match for the current character in s
                j++;
            }
        }

        // If we successfully matched all characters of s, return true
        return i == s.length();
    }
}

/*
 * Problem Summary: Determine if string s can become a subsequence of string t 
 * by replacing at most one character in s with any lowercase English letter.
 * Link: https://leetcode.com/problems/subsequence-after-one-replacement/
 * 
 * Approach:
 * We use a greedy two-pointer approach. We iterate through both strings s and t.
 * For each character in s, we try to find a matching character in t. 
 * A match is valid if:
 * 1. The characters are identical.
 * 2. The character in t is the immediate next alphabetical character of s (with 'z' wrapping to 'a'), 
 *    and we haven't used our single allowed replacement yet.
 * If neither is true, we advance the pointer in t to find a match.
 * If we successfully match all characters of s, we return true.
 * 
 * Time Complexity: O(N + M) where N is the length of s and M is the length of t, 
 * as we iterate through both strings at most once.
 * 
 * Space Complexity: O(1) as we only use a few variables for pointers and counters.
 */