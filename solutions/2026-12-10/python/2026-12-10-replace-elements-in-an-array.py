```python
# Summary: Replace occurrences of specified numbers in an array with new numbers based on a series of operations.
# Link: https://leetcode.com/problems/replace-elements-in-an-array/
#
# Approach:
# To efficiently handle the replacements, we can use a hash map (dictionary in Python) to store the current mapping of values.
# Initially, we populate the hash map with the original values from `nums` and their corresponding indices.
# Then, we iterate through the `operations`. For each operation [old_val, new_val]:
# 1. Find the index of `old_val` using the hash map.
# 2. Update the hash map:
#    - Remove `old_val` from the map.
#    - Add `new_val` to the map, mapping it to the same index where `old_val` was found.
# After processing all operations, we iterate through the hash map to reconstruct the final array.
#
# Time Complexity: O(n + m), where n is the length of `nums` and m is the number of operations.
#   - O(n) to build the initial hash map.
#   - O(m) to process each operation, as hash map lookups and updates are O(1) on average.
#   - O(n) to reconstruct the final array from the hash map.
#
# Space Complexity: O(n), for storing the hash map which, in the worst case, can hold all n distinct numbers.

class Solution:
    def replaceArray(self, nums: list[int], operations: list[list[int]]) -> list[int]:
        # Create a dictionary to map each number to its index in the array.
        # This allows for O(1) average time lookup of a number's current position.
        val_to_index = {val: i for i, val in enumerate(nums)}

        # Process each operation.
        for old_val, new_val in operations:
            # Get the index of the old value. This lookup is O(1) on average.
            index_to_replace = val_to_index[old_val]

            # Update the mapping:
            # 1. Remove the old value from the dictionary.
            del val_to_index[old_val]
            # 2. Add the new value and map it to the same index.
            val_to_index[new_val] = index_to_replace

        # After all operations are done, reconstruct the final array.
        # Create an array of the same size as the original nums.
        result_array = [0] * len(nums)

        # Iterate through the final mapping in the dictionary.
        # For each new value and its index, place the value at that index in the result array.
        for val, index in val_to_index.items():
            result_array[index] = val

        # Return the modified array.
        return result_array

```