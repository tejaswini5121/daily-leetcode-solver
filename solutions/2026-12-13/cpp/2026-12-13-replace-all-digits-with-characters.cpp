```cpp
// Problem: Replace All Digits with Characters
// Link: https://leetcode.com/problems/replace-all-digits-with-characters/
//
// Approach:
// Iterate through the string. For every odd index `i`, we need to replace the digit `s[i]`
// with the result of a shift operation. The shift operation is defined as taking the character
// at the previous even index `s[i-1]` and shifting it forward by the integer value of the
// digit `s[i]`.
//
// The `shift` operation can be implemented by converting the character `s[i-1]` to its
// ASCII value, adding the integer value of the digit `s[i]`, and then converting the
// resulting ASCII value back to a character.
//
// We can build a new string or modify the input string in place. Since strings in C++
// are immutable by default, it's easier to build a new string.
//
// Time Complexity: O(N), where N is the length of the string `s`. We iterate through the string once.
// Space Complexity: O(N) for creating the new string. If modifying in-place were possible
// (e.g., if `s` were a mutable character array), it would be O(1).
#include <string>
#include <vector>

class Solution {
public:
    std::string replaceDigits(std::string s) {
        // Initialize an empty string to store the result.
        std::string result = "";
        // Iterate through the input string `s`.
        for (int i = 0; i < s.length(); ++i) {
            // Check if the current index `i` is odd.
            if (i % 2 != 0) {
                // If it's an odd index, `s[i]` is a digit and `s[i-1]` is a character.
                // Get the character at the previous index.
                char prevChar = s[i - 1];
                // Get the digit at the current index and convert it to an integer.
                // Subtract '0' to convert the character digit to its integer value.
                int shiftAmount = s[i] - '0';
                // Perform the shift operation.
                // Convert `prevChar` to its ASCII value, add `shiftAmount`, and convert back to char.
                char shiftedChar = prevChar + shiftAmount;
                // Append the shifted character to the result string.
                result += shiftedChar;
            } else {
                // If it's an even index, `s[i]` is a lowercase English letter.
                // Append the character directly to the result string.
                result += s[i];
            }
        }
        // Return the modified string.
        return result;
    }
};
```