```cpp
/*
Problem: Replace Elements in an Array
Link: https://leetcode.com/problems/replace-elements-in-an-array/

Approach:
The problem requires replacing elements in an array based on a series of operations.
A naive approach would be to iterate through the `nums` array for each operation and perform the replacement. However, this would result in a time complexity of O(m * n), which is too slow given the constraints (n, m <= 10^5).

A more efficient approach uses a hash map (or an unordered_map in C++) to store the current position of each number in the `nums` array. This allows us to quickly find where a number exists.

We first populate the hash map, mapping each number to its index in the `nums` array.
Then, we iterate through the `operations`. For each operation `[old_val, new_val]`:
1. We find the index of `old_val` using the hash map.
2. We update the `nums` array at that index with `new_val`.
3. We update the hash map: remove the entry for `old_val` and add an entry for `new_val` pointing to the same index.

This way, each operation takes O(1) on average to find the element and update the array and the hash map.

Time Complexity:
- Initializing the hash map: O(n)
- Processing operations: O(m) (each operation is O(1) on average)
Total Time Complexity: O(n + m)

Space Complexity:
- Hash map: O(n) to store the mappings of numbers to their indices.
Total Space Complexity: O(n)
*/
#include <vector>
#include <unordered_map>

class Solution {
public:
    std::vector<int> replaceArray(std::vector<int>& nums, std::vector<std::vector<int>>& operations) {
        // Use an unordered_map to store the current index of each number.
        // This allows for O(1) average time lookup to find where a number is located.
        std::unordered_map<int, int> val_to_index;

        // Populate the map with initial numbers and their indices from the nums array.
        for (int i = 0; i < nums.size(); ++i) {
            val_to_index[nums[i]] = i;
        }

        // Process each operation.
        for (const auto& op : operations) {
            int old_val = op[0]; // The value to be replaced.
            int new_val = op[1]; // The new value to replace with.

            // Find the index of the old_val using the map.
            // We are guaranteed that old_val exists in the map (and thus in nums).
            int index_to_replace = val_to_index[old_val];

            // Update the nums array at the found index with the new_val.
            nums[index_to_replace] = new_val;

            // Update the map:
            // 1. Remove the entry for old_val (it's no longer in the array at this conceptual state).
            val_to_index.erase(old_val);
            // 2. Add the new_val to the map, associating it with the same index.
            val_to_index[new_val] = index_to_replace;
        }

        // Return the modified nums array.
        return nums;
    }
};
```