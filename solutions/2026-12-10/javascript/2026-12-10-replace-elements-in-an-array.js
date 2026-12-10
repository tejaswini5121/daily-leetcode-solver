```javascript
/**
 * @param {number[]} nums
 * @param {number[][]} operations
 * @return {number[]}
 */

// Problem: Replace Elements in an Array
// Link: https://leetcode.com/problems/replace-elements-in-an-array/
// Approach: We can use a hash map (or an object in JavaScript) to store the current position of each number in the array.
// When an operation is performed, we find the number to be replaced in the map, update its value to the new number,
// and then update the position of the new number in the map. This allows for O(1) lookups and updates on average.
// After processing all operations, we reconstruct the final array using the updated values and their positions.

// Time Complexity: O(n + m), where n is the length of nums and m is the number of operations.
// We iterate through nums once to build the initial map (O(n)).
// Then, for each of the m operations, we perform constant time lookups and updates in the hash map (O(m)).
// Finally, we iterate through the map to reconstruct the array (O(n)).
// Space Complexity: O(n), for storing the mapping of numbers to their indices in the hash map.

const replaceElements = (nums, operations) => {
    // Create a map to store the current index of each number in nums.
    // This allows us to quickly find and update numbers.
    const numToIndex = new Map();
    for (let i = 0; i < nums.length; i++) {
        numToIndex.set(nums[i], i);
    }

    // Process each operation.
    for (const [oldVal, newVal] of operations) {
        // Get the index of the number to be replaced.
        const indexToReplace = numToIndex.get(oldVal);

        // Update the array at the found index with the new value.
        nums[indexToReplace] = newVal;

        // Update the map:
        // Remove the old value's entry from the map.
        numToIndex.delete(oldVal);
        // Add the new value's entry to the map, pointing to the same index.
        numToIndex.set(newVal, indexToReplace);
    }

    // The nums array has been modified in-place to reflect the final state.
    // Return the modified nums array.
    return nums;
};
```