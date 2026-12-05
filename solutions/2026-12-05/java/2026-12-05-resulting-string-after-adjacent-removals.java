// Solution for LeetCode problem: Resulting String After Adjacent Removals
// Link: https://leetcode.com/problems/resulting-string-after-adjacent-removals/
//
// Problem Summary: Repeatedly remove adjacent characters that are consecutive in the alphabet (circularly)
// until no more such pairs exist.
//
// Approach:
// This problem can be efficiently solved using a stack. We iterate through the input string `s`.
// For each character, we check if the stack is not empty and if the current character forms a consecutive
// pair with the character at the top of the stack.
//
// Consecutive check: Two characters `c1` and `c2` are consecutive if:
// 1. `abs(c1 - c2) == 1` (e.g., 'a' and 'b', 'b' and 'c')
// 2. Circular case: ('a' and 'z') or ('z' and 'a')
//    This can be checked by `(c1 == 'a' && c2 == 'z') || (c1 == 'z' && c2 == 'a')`.
//
// If a consecutive pair is found, we pop the character from the stack (effectively removing both).
// Otherwise, we push the current character onto the stack.
//
// After iterating through the entire string, the characters remaining in the stack, when read from bottom to top,
// form the resulting string. We can achieve this by converting the stack to a StringBuilder and then to a String.
//
// Time Complexity: O(N), where N is the length of the input string `s`.
// We iterate through the string once, and stack operations (push, pop, peek) take O(1) time.
//
// Space Complexity: O(N) in the worst case, if no characters are removed, the stack will store all characters.
class Solution {
    /**
     * Given a string s, repeatedly remove the leftmost pair of adjacent characters
     * that are consecutive in the alphabet (circularly) until no more operations can be performed.
     *
     * @param s The input string.
     * @return The resulting string after all possible removals.
     */
    public String resultingString(String s) {
        // Use a stack to keep track of characters that haven't been removed.
        // The stack simulates the resulting string being built.
        java.util.Stack<Character> stack = new java.util.Stack<>();

        // Iterate through each character in the input string.
        for (char currentChar : s.toCharArray()) {
            // Check if the stack is not empty and if the current character
            // forms a consecutive pair with the character at the top of the stack.
            if (!stack.isEmpty() && areConsecutive(stack.peek(), currentChar)) {
                // If they are consecutive, pop the top element from the stack.
                // This effectively removes both the top element and the current character.
                stack.pop();
            } else {
                // If they are not consecutive, push the current character onto the stack.
                stack.push(currentChar);
            }
        }

        // After processing all characters, the stack contains the characters of the resulting string
        // in the correct order (bottom to top).
        // Convert the stack to a StringBuilder and then to a String.
        StringBuilder resultBuilder = new StringBuilder();
        for (char c : stack) {
            resultBuilder.append(c);
        }

        return resultBuilder.toString();
    }

    /**
     * Checks if two characters are consecutive in the alphabet, considering circularity.
     * For example, 'a' and 'b' are consecutive, 'b' and 'a' are consecutive,
     * and 'a' and 'z' are also consecutive (circularly).
     *
     * @param c1 The first character.
     * @param c2 The second character.
     * @return true if the characters are consecutive, false otherwise.
     */
    private boolean areConsecutive(char c1, char c2) {
        // Standard consecutive check: difference is 1.
        if (Math.abs(c1 - c2) == 1) {
            return true;
        }
        // Circular consecutive check: 'a' and 'z' or 'z' and 'a'.
        if ((c1 == 'a' && c2 == 'z') || (c1 == 'z' && c2 == 'a')) {
            return true;
        }
        // If neither condition is met, they are not consecutive.
        return false;
    }
}
