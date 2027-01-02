// Problem Summary: Find the second largest digit in a string containing alphanumeric characters.
// Link: https://leetcode.com/problems/second-largest-digit-in-a-string/
// Approach Explanation:
// 1. Iterate through the input string 's'.
// 2. For each character, check if it's a digit.
// 3. If it's a digit, convert it to an integer and add it to a Set. Using a Set automatically handles duplicates.
// 4. After iterating through the string, convert the Set to an array.
// 5. Sort the array in descending order.
// 6. If the sorted array has fewer than 2 elements, it means there's no second largest digit, so return -1.
// 7. Otherwise, return the element at index 1 of the sorted array, which is the second largest digit.
// Time Complexity Analysis: O(N log N), where N is the number of unique digits found in the string.
//   - Iterating through the string takes O(L) time, where L is the length of the string.
//   - Inserting into a Set takes amortized O(1) time.
//   - Converting the Set to an array takes O(U) time, where U is the number of unique digits (at most 10).
//   - Sorting the array takes O(U log U) time. Since U is at most 10, this is effectively constant time.
//   - The dominant factor is the initial string iteration, but if we consider the sorting of unique digits,
//     the overall complexity is dominated by the string traversal if L is large, or by the sort if L is small
//     but the unique digits are many (which is capped at 10). For simplicity and given the constraints,
//     we can say O(L + U log U), which is effectively O(L) if L is much larger than U log U,
//     or if we consider the operations on unique digits after collecting them, it's O(U log U).
//     However, if we consider the general case where the number of unique digits is small (max 10),
//     the sorting step is O(1). Thus, the overall complexity is O(L) for iterating through the string.
// Space Complexity Analysis: O(U), where U is the number of unique digits found in the string.
//   - The Set will store at most 10 unique digits. This is constant space, O(1).
//   - The array created from the Set will also store at most 10 digits, which is O(1) space.
const secondHighest = (s) => {
    // Create a Set to store unique digits found in the string.
    // Sets automatically handle duplicate values.
    const digits = new Set();

    // Iterate through each character of the input string 's'.
    for (let i = 0; i < s.length; i++) {
        const char = s[i];

        // Check if the current character is a digit.
        // '0' <= char <= '9' is a reliable way to check for digits in JavaScript.
        if (char >= '0' && char <= '9') {
            // Convert the digit character to an integer and add it to the Set.
            digits.add(parseInt(char));
        }
    }

    // Convert the Set of unique digits into an array.
    // This allows us to sort the digits.
    const sortedDigits = Array.from(digits);

    // Sort the array of digits in descending order.
    // The sort function takes a comparator: (a, b) => b - a for descending order.
    sortedDigits.sort((a, b) => b - a);

    // Check if there are at least two unique digits.
    // If the length of the sorted array is less than 2, it means there isn't a second largest digit.
    if (sortedDigits.length < 2) {
        // Return -1 as per the problem statement if a second largest digit does not exist.
        return -1;
    } else {
        // The second largest digit will be at index 1 after sorting in descending order.
        return sortedDigits[1];
    }
};
```