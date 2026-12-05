/**
 * @summary Removes adjacent characters that are consecutive in the alphabet (circularly) until no more removals are possible.
 * @link https://leetcode.com/problems/resulting-string-after-adjacent-removals/
 * @approach This problem can be efficiently solved using a stack. We iterate through the input string `s`. For each character, we check if the stack is not empty and if the current character forms a removable pair with the character at the top of the stack. A removable pair is defined as two characters that are adjacent in the alphabet, considering 'a' and 'z' as adjacent. If they form a removable pair, we pop the top element from the stack (simulating removal). Otherwise, we push the current character onto the stack. After processing all characters, the characters remaining in the stack, when joined, form the resulting string. The circularity of the alphabet is handled by checking the absolute difference of their character codes.
 * @timeComplexity O(n), where n is the length of the input string `s`. We iterate through the string once, and stack operations (push, pop, peek) take O(1) time.
 * @spaceComplexity O(n) in the worst case, where n is the length of the input string `s`. This occurs when no characters are removed, and the stack stores all characters.
 */
/**
 * @param {string} s
 * @return {string}
 */
const resultingString = (s) => {
    // Initialize an empty array to act as a stack.
    const stack = [];

    // Iterate through each character in the input string `s`.
    for (const char of s) {
        // Check if the stack is not empty.
        if (stack.length > 0) {
            // Get the last character added to the stack (top of the stack).
            const topChar = stack[stack.length - 1];

            // Check if the current character and the top character form a removable pair.
            // This happens if they are consecutive in the alphabet, considering circularity ('a' and 'z').
            // We calculate the absolute difference of their character codes.
            const diff = Math.abs(char.charCodeAt(0) - topChar.charCodeAt(0));

            // A difference of 1 means they are directly consecutive (e.g., 'a' and 'b', 'b' and 'a').
            // A difference of 25 means they are circularly consecutive ('a' and 'z', 'z' and 'a').
            if (diff === 1 || diff === 25) {
                // If they form a removable pair, pop the top character from the stack.
                // This simulates removing the adjacent pair.
                stack.pop();
            } else {
                // If they do not form a removable pair, push the current character onto the stack.
                stack.push(char);
            }
        } else {
            // If the stack is empty, there's no character to compare with, so push the current character.
            stack.push(char);
        }
    }

    // After processing all characters, join the characters remaining in the stack to form the resulting string.
    return stack.join('');
};