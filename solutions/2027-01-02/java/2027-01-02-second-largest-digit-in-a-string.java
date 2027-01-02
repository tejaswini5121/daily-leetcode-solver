// Problem Summary: Find the second largest digit in an alphanumeric string.
// Link: https://leetcode.com/problems/second-largest-digit-in-a-string/
// Approach:
// 1. Initialize two variables, `firstLargest` and `secondLargest`, to -1.
// 2. Iterate through the input string `s`.
// 3. For each character, check if it is a digit.
// 4. If it is a digit, convert it to an integer.
// 5. Compare the current digit with `firstLargest`:
//    - If the current digit is greater than `firstLargest`, update `secondLargest` to the current `firstLargest` and update `firstLargest` to the current digit.
//    - Else if the current digit is greater than `secondLargest` AND is not equal to `firstLargest`, update `secondLargest` to the current digit.
// 6. After iterating through the entire string, return `secondLargest`.
// Time Complexity: O(n), where n is the length of the string. We iterate through the string once.
// Space Complexity: O(1), as we only use a few constant-size variables.
class Solution {
    public int secondHighest(String s) {
        // Initialize variables to store the largest and second largest digits found.
        // -1 indicates no digit has been found yet or no distinct second largest digit exists.
        int firstLargest = -1;
        int secondLargest = -1;

        // Iterate through each character of the input string.
        for (char c : s.toCharArray()) {
            // Check if the current character is a digit.
            if (Character.isDigit(c)) {
                // Convert the character digit to an integer.
                int digit = c - '0'; // e.g., '1' - '0' = 1

                // Update largest and second largest if necessary.
                if (digit > firstLargest) {
                    // If the current digit is larger than the current largest,
                    // the old largest becomes the new second largest,
                    // and the current digit becomes the new largest.
                    secondLargest = firstLargest;
                    firstLargest = digit;
                } else if (digit > secondLargest && digit < firstLargest) {
                    // If the current digit is smaller than the largest
                    // but larger than the second largest, and it's distinct from the largest,
                    // update the second largest.
                    secondLargest = digit;
                }
            }
        }

        // Return the second largest digit found. If no second largest was found (e.g., only one distinct digit or no digits), it will remain -1.
        return secondLargest;
    }
}