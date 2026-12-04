// Problem: First Matching Character From Both Ends
// Summary: Find the smallest index 'i' where the character at 'i' from the start of the string matches the character at 'i' from the end of the string.
// Link: https://leetcode.com/problems/first-matching-character-from-both-ends/
//
// Approach:
// We can use a two-pointer approach. One pointer starts from the beginning of the string (index 0) and the other from the end of the string (index n-1).
// We iterate through the string by incrementing the left pointer and decrementing the right pointer.
// In each iteration, we compare the characters at the current left and right pointer positions.
// The condition to check is s[i] == s[n - i - 1].
// The loop should run from i = 0 up to n/2 (inclusive of n/2 for odd length strings to check the middle element against itself).
// The first time this condition is met, we return the current index 'i'.
// If the loop finishes without finding any matching characters, it means no such index exists, and we return -1.
//
// Time Complexity: O(n), where n is the length of the string. We iterate through at most half of the string.
// Space Complexity: O(1), as we only use a few variables for pointers and length.

class Solution {
    public int firstMatchingCharFromBothEnds(String s) {
        // Get the length of the string.
        int n = s.length();

        // Iterate from the beginning of the string up to the middle.
        // For an odd length string, the middle element will be compared with itself.
        // The loop condition i < n / 2 is sufficient because if n is odd, say 5, n/2 is 2.
        // We check i=0, i=1. When i=2, n-i-1 = 5-2-1 = 2. So the middle element is implicitly checked.
        // However, to be explicit and cover all cases where the middle element should be considered,
        // iterating up to n/2 is correct for indices.
        // If i == n - 1 - i, it means we are at the middle element of an odd-length string,
        // and it trivially matches itself.
        for (int i = 0; i < n / 2; i++) {
            // Get the character at the current index 'i' from the start.
            char charFromStart = s.charAt(i);
            // Get the character at the corresponding index from the end.
            // The index from the end is n - 1 - i.
            char charFromEnd = s.charAt(n - 1 - i);

            // If the characters match, we have found the smallest index 'i' that satisfies the condition.
            if (charFromStart == charFromEnd) {
                // Return this index.
                return i;
            }
        }

        // If the loop completes without finding any matching characters,
        // it means no such index exists.
        return -1;
    }
}
// The Solution class is designed to be runnable.
// To test this code, you would typically create a main method in a separate class
// or within this class (if allowed by LeetCode's structure, which usually expects a Solution class).
// Example of how you might test it:
/*
class Main {
    public static void main(String[] args) {
        Solution sol = new Solution();

        String s1 = "abcacbd";
        System.out.println("Input: " + s1 + ", Output: " + sol.firstMatchingCharFromBothEnds(s1)); // Expected: 1

        String s2 = "abc";
        System.out.println("Input: " + s2 + ", Output: " + sol.firstMatchingCharFromBothEnds(s2)); // Expected: 1

        String s3 = "abcdab";
        System.out.println("Input: " + s3 + ", Output: " + sol.firstMatchingCharFromBothEnds(s3)); // Expected: -1

        String s4 = "aba";
        System.out.println("Input: " + s4 + ", Output: " + sol.firstMatchingCharFromBothEnds(s4)); // Expected: 0

        String s5 = "aa";
        System.out.println("Input: " + s5 + ", Output: " + sol.firstMatchingCharFromBothEnds(s5)); // Expected: 0
    }
}
*/