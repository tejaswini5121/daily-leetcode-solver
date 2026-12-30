// Problem: Find the kth distinct string in an array.
// Link: https://leetcode.com/problems/kth-distinct-string-in-an-array/
// Approach:
// 1. Use a hash map (or a Map in JavaScript) to store the frequency of each string in the array.
// 2. Iterate through the input array `arr` again. For each string, check its frequency in the map.
// 3. If the frequency of a string is 1, it means it's a distinct string. Decrement `k`.
// 4. If `k` becomes 0, this is the kth distinct string, so return it.
// 5. If we iterate through the entire array and `k` is still not 0, it means there are fewer than `k` distinct strings. Return an empty string "".
// Time Complexity: O(N), where N is the length of the array `arr`. We iterate through the array twice.
// Space Complexity: O(N) in the worst case, where N is the length of the array `arr`, if all strings are distinct and unique, to store them in the frequency map.
var kthDistinct = function(arr, k) {
    // Create a map to store the frequency of each string.
    const frequencyMap = new Map();

    // First pass: Populate the frequency map.
    for (const str of arr) {
        frequencyMap.set(str, (frequencyMap.get(str) || 0) + 1);
    }

    // Second pass: Find the kth distinct string.
    for (const str of arr) {
        // If the string's frequency is 1, it's distinct.
        if (frequencyMap.get(str) === 1) {
            // Decrement k. If k becomes 0, this is our target distinct string.
            k--;
            if (k === 0) {
                return str; // Found the kth distinct string
            }
        }
    }

    // If we finish iterating and k is not 0, it means there are fewer than k distinct strings.
    return ""; // No kth distinct string found
};
```