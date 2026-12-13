// Problem: Replace All Digits with Characters
// Link: https://leetcode.com/problems/replace-all-digits-with-characters/
// Approach:
// The problem asks us to replace digits in a string with shifted characters.
// The string alternates between lowercase letters and digits.
// For every odd index `i`, we need to replace the digit `s[i]` with the character
// obtained by shifting `s[i-1]` by `s[i]` positions.
// We can iterate through the string. When we encounter an odd index `i`,
// we take the character at the previous index `s[i-1]` and the digit at the current index `s[i]`.
// To perform the shift operation, we can convert the character `s[i-1]` to its
// ASCII value, add the integer value of the digit `s[i]` to it, and then convert
// the resulting ASCII value back to a character.
// Since the problem guarantees that the shifted character will not exceed 'z',
// we don't need to worry about wrapping around the alphabet.
// We can build a new string or modify the existing string (if mutable, but JS strings are immutable).
// For JavaScript, it's often easier to convert the string to an array of characters,
// modify the array, and then join it back into a string.
//
// Time Complexity: O(n)
// We iterate through the string once to perform the replacements.
// Converting a string to an array and joining it back are also O(n) operations,
// where n is the length of the string.
//
// Space Complexity: O(n)
// We create an array of characters to store the modified string, which takes O(n) space.
// If we were to build a new string incrementally, it would also take O(n) space in the worst case.

const replaceDigits = (s) => {
    // Convert the input string to an array of characters for easier modification.
    const chars = s.split('');

    // Iterate through the character array, focusing on odd indices.
    // The loop starts from index 1 and increments by 2 (i.e., 1, 3, 5, ...).
    for (let i = 1; i < chars.length; i += 2) {
        // Get the character at the previous even index (s[i-1]).
        const prevChar = chars[i - 1];
        // Get the digit at the current odd index (s[i]).
        const digit = chars[i];

        // Convert the previous character to its ASCII code.
        const prevCharCode = prevChar.charCodeAt(0);
        // Convert the digit character to an integer.
        const shiftAmount = parseInt(digit, 10);

        // Calculate the ASCII code of the new character by shifting.
        const newCharCode = prevCharCode + shiftAmount;

        // Convert the new ASCII code back to a character.
        const newChar = String.fromCharCode(newCharCode);

        // Replace the digit at the current odd index with the new character.
        chars[i] = newChar;
    }

    // Join the modified character array back into a string and return it.
    return chars.join('');
};
