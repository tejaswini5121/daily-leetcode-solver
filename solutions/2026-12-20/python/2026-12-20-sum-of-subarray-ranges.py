```python
# Problem: Sum of Subarray Ranges
# Link: https://leetcode.com/problems/sum-of-subarray-ranges/
# Approach:
# The problem asks for the sum of ranges of all subarrays. The range of a subarray is defined as the difference between its maximum and minimum element.
# A naive O(n^3) solution would be to iterate through all possible subarrays, find the max and min for each, and sum their differences.
# A slightly better O(n^2) solution would be to iterate through all possible start and end points of subarrays, and for each subarray, keep track of the current minimum and maximum.
#
# The follow-up asks for an O(n) solution. This suggests we need to avoid iterating through all subarrays explicitly.
# The sum of subarray ranges can be expressed as:
# Sum(max(subarray) - min(subarray)) for all subarrays
# = Sum(max(subarray)) for all subarrays - Sum(min(subarray)) for all subarrays
#
# We can calculate the sum of maximums and the sum of minimums independently, each in O(n) time.
# To do this efficiently, we can use the concept of "contribution" of each element. For each element `nums[i]`, we want to know how many subarrays have `nums[i]` as their maximum (or minimum).
#
# To find how many subarrays have `nums[i]` as their maximum:
# For each `nums[i]`, we need to find the nearest element to its left that is strictly greater than `nums[i]` (let's call its index `left_greater`) and the nearest element to its right that is greater than or equal to `nums[i]` (let's call its index `right_greater`).
# If `nums[i]` is the maximum in a subarray `nums[j...k]`, then all elements in `nums[j...k]` must be less than or equal to `nums[i]`.
# The range of `j` would be from `left_greater + 1` to `i`.
# The range of `k` would be from `i` to `right_greater - 1`.
# The number of subarrays where `nums[i]` is the maximum is `(i - left_greater) * (right_greater - i)`.
#
# Similarly, to find how many subarrays have `nums[i]` as their minimum:
# For each `nums[i]`, we need to find the nearest element to its left that is strictly less than `nums[i]` (let's call its index `left_smaller`) and the nearest element to its right that is less than or equal to `nums[i]` (let's call its index `right_smaller`).
# The number of subarrays where `nums[i]` is the minimum is `(i - left_smaller) * (right_smaller - i)`.
#
# We can use a monotonic stack to efficiently find these `left_greater`, `right_greater`, `left_smaller`, and `right_smaller` indices for all elements in a single pass for each.
#
# For `left_greater` and `right_greater`:
# We use a monotonically decreasing stack. When considering `nums[i]`:
# - Pop elements from the stack that are less than `nums[i]`. For popped element `nums[j]`, `right_greater[j]` is `i`.
# - The element at the top of the stack (if any) will be the `left_greater[i]`.
# - Push `i` onto the stack.
#
# For `left_smaller` and `right_smaller`:
# We use a monotonically increasing stack. When considering `nums[i]`:
# - Pop elements from the stack that are greater than `nums[i]`. For popped element `nums[j]`, `right_smaller[j]` is `i`.
# - The element at the top of the stack (if any) will be the `left_smaller[i]`.
# - Push `i` onto the stack.
#
# We need to handle boundary conditions by initializing `left` indices to -1 and `right` indices to `n`.
#
# Time Complexity: O(n) because we iterate through the array a constant number of times (once for finding left/right greater, once for left/right smaller). Stack operations are amortized O(1).
# Space Complexity: O(n) for storing the `left` and `right` boundary arrays and for the stack.

class Solution:
    def subArrayRanges(self, nums: list[int]) -> int:
        n = len(nums)
        sum_of_maxes = 0
        sum_of_mins = 0

        # Calculate sum of maximums
        # left_greater[i]: index of the nearest element to the left of i that is strictly greater than nums[i]
        # right_greater[i]: index of the nearest element to the right of i that is greater than or equal to nums[i]
        left_greater = [-1] * n
        right_greater = [n] * n
        stack = []  # Monotonically decreasing stack

        for i in range(n):
            # While stack is not empty and the element at the top of the stack is less than the current element
            # This means current element nums[i] is the first element to the right that is >= nums[stack.top()]
            # We are finding right_greater for stack.top() here.
            while stack and nums[stack[-1]] < nums[i]:
                right_greater[stack.pop()] = i
            # The element at the top of the stack (if any) is the first element to the left that is strictly greater than nums[i]
            if stack:
                left_greater[i] = stack[-1]
            stack.append(i)

        # After the loop, any elements remaining in the stack do not have a greater element to their right up to n
        # so their right_greater remains n (default value).

        # Calculate the contribution of each element as a maximum
        for i in range(n):
            # Number of subarrays where nums[i] is the maximum is (i - left_greater[i]) * (right_greater[i] - i)
            # (i - left_greater[i]) is the number of possible start points for subarrays ending at or after i, where nums[i] is the maximum.
            # (right_greater[i] - i) is the number of possible end points for subarrays starting at or before i, where nums[i] is the maximum.
            sum_of_maxes += nums[i] * (i - left_greater[i]) * (right_greater[i] - i)

        # Calculate sum of minimums
        # left_smaller[i]: index of the nearest element to the left of i that is strictly less than nums[i]
        # right_smaller[i]: index of the nearest element to the right of i that is less than or equal to nums[i]
        left_smaller = [-1] * n
        right_smaller = [n] * n
        stack = []  # Monotonically increasing stack

        for i in range(n):
            # While stack is not empty and the element at the top of the stack is greater than the current element
            # This means current element nums[i] is the first element to the right that is <= nums[stack.top()]
            # We are finding right_smaller for stack.top() here.
            while stack and nums[stack[-1]] > nums[i]:
                right_smaller[stack.pop()] = i
            # The element at the top of the stack (if any) is the first element to the left that is strictly less than nums[i]
            if stack:
                left_smaller[i] = stack[-1]
            stack.append(i)

        # After the loop, any elements remaining in the stack do not have a smaller element to their right up to n
        # so their right_smaller remains n (default value).

        # Calculate the contribution of each element as a minimum
        for i in range(n):
            # Number of subarrays where nums[i] is the minimum is (i - left_smaller[i]) * (right_smaller[i] - i)
            sum_of_mins += nums[i] * (i - left_smaller[i]) * (right_smaller[i] - i)

        # The sum of all subarray ranges is sum_of_maxes - sum_of_mins
        return sum_of_maxes - sum_of_mins

```