```python
# Calculates the index with the minimum average difference in an array.
# The average difference at index i is the absolute difference between the
# average of the first i+1 elements and the average of the remaining elements,
# both rounded down.
#
# Problem Link: https://leetcode.com/problems/minimum-average-difference/
#
# Approach:
# We can use prefix sums to efficiently calculate the sum of the first i+1
# elements and the sum of the remaining elements.
# 1. Calculate the total sum of the array.
# 2. Iterate through the array from index 0 to n-1.
# 3. For each index `i`:
#    a. Calculate the sum of the first `i+1` elements using the prefix sum.
#    b. Calculate the sum of the remaining `n-i-1` elements by subtracting
#       the first sum from the total sum.
#    c. Calculate the average of the first `i+1` elements (sum_left / (i+1)).
#       Handle the case where `i+1` is 0 (though not possible given constraints,
#       it's good practice). Integer division is used.
#    d. Calculate the average of the remaining `n-i-1` elements
#       (sum_right / (n-i-1)). If `n-i-1` is 0, the average is 0. Integer
#       division is used.
#    e. Calculate the absolute difference between the two averages.
#    f. Keep track of the minimum average difference found so far and the
#       index at which it occurred. If multiple indices have the same minimum
#       difference, return the smallest index.
#
# Time Complexity: O(n) - We iterate through the array twice: once to calculate
#                 the total sum (or once to build prefix sums, which can be combined)
#                 and once to calculate average differences.
# Space Complexity: O(1) - We only use a few extra variables to store sums,
#                  minimum difference, and the result index. If we explicitly
#                  build a prefix sum array, it would be O(n). However, we can
#                  achieve O(1) space by maintaining a running sum.
class Solution:
    def minimumAverageDifference(self, nums: list[int]) -> int:
        n = len(nums)
        
        # Calculate the total sum of the array
        total_sum = sum(nums)
        
        # Initialize variables to keep track of the minimum average difference
        # and the index that yields it.
        min_avg_diff = float('inf')
        min_avg_diff_index = -1
        
        # Initialize the sum of the first part of the array
        sum_left = 0
        
        # Iterate through each possible split point (index i)
        for i in range(n):
            # Add the current element to the sum of the left part
            sum_left += nums[i]
            
            # Calculate the sum of the right part
            # The number of elements on the right is n - (i + 1)
            sum_right = total_sum - sum_left
            
            # Calculate the average of the left part (first i+1 elements)
            # Average of 0 elements is 0, but (i+1) will always be >= 1 here.
            avg_left = sum_left // (i + 1)
            
            # Calculate the average of the right part (last n-i-1 elements)
            # If there are no elements on the right, the average is 0.
            num_right_elements = n - (i + 1)
            avg_right = 0
            if num_right_elements > 0:
                avg_right = sum_right // num_right_elements
            
            # Calculate the absolute difference between the two averages
            current_avg_diff = abs(avg_left - avg_right)
            
            # Update the minimum average difference and its index if the current
            # difference is smaller, or if it's equal and we want the smallest index.
            if current_avg_diff < min_avg_diff:
                min_avg_diff = current_avg_diff
                min_avg_diff_index = i
        
        # Return the index with the minimum average difference
        return min_avg_diff_index

```