```java
import java.util.Stack;

/**
 * Problem: Sum of Subarray Ranges
 * Link: https://leetcode.com/problems/sum-of-subarray-ranges/
 *
 * Approach:
 * The problem asks for the sum of ranges (max - min) of all subarrays.
 * A naive approach would be to iterate through all subarrays, find the max and min for each,
 * and sum up the differences. This would have a time complexity of O(n^3) or O(n^2) if
 * max/min are updated incrementally.
 *
 * To achieve O(n) time complexity, we can rephrase the problem:
 * Sum of Ranges = Sum of Maximums of all subarrays - Sum of Minimums of all subarrays.
 *
 * We can calculate the sum of maximums and the sum of minimums independently.
 * For each element `nums[i]`, we need to determine how many subarrays it is the maximum of,
 * and how many subarrays it is the minimum of.
 *
 * To find how many subarrays `nums[i]` is the maximum of:
 * We need to find the "previous greater element" (PGE) and the "next greater element" (NGE) for `nums[i]`.
 * Let `left_greater[i]` be the index of the first element to the left of `i` that is strictly greater than `nums[i]`.
 * If no such element exists, `left_greater[i] = -1`.
 * Let `right_greater[i]` be the index of the first element to the right of `i` that is greater than or equal to `nums[i]`.
 * If no such element exists, `right_greater[i] = n`.
 *
 * The number of subarrays where `nums[i]` is the maximum is `(i - left_greater[i]) * (right_greater[i] - i)`.
 * The contribution of `nums[i]` to the sum of maximums is `nums[i] * (i - left_greater[i]) * (right_greater[i] - i)`.
 *
 * Similarly, to find how many subarrays `nums[i]` is the minimum of:
 * We need to find the "previous smaller element" (PSE) and the "next smaller element" (NSE) for `nums[i]`.
 * Let `left_smaller[i]` be the index of the first element to the left of `i` that is strictly smaller than `nums[i]`.
 * If no such element exists, `left_smaller[i] = -1`.
 * Let `right_smaller[i]` be the index of the first element to the right of `i` that is smaller than or equal to `nums[i]`.
 * If no such element exists, `right_smaller[i] = n`.
 *
 * The number of subarrays where `nums[i]` is the minimum is `(i - left_smaller[i]) * (right_smaller[i] - i)`.
 * The contribution of `nums[i]` to the sum of minimums is `nums[i] * (i - left_smaller[i]) * (right_smaller[i] - i)`.
 *
 * We can use a monotonic stack to efficiently find PGE, NGE, PSE, and NSE for all elements in O(n) time.
 *
 * For NGE and NSE, we can iterate from left to right.
 * For PGE and PSE, we can iterate from right to left, or iterate from left to right and adjust the logic.
 *
 * Let's use the convention:
 * `left_greater[i]`: index of the first element to the left of `i` that is strictly greater than `nums[i]`.
 * `right_greater[i]`: index of the first element to the right of `i` that is strictly greater than `nums[i]`.
 * `left_smaller[i]`: index of the first element to the left of `i` that is strictly smaller than `nums[i]`.
 * `right_smaller[i]`: index of the first element to the right of `i` that is strictly smaller than `nums[i]`.
 *
 * To avoid double counting when there are duplicate elements, we adjust the definitions of NGE and NSE to be
 * strictly greater/smaller for one boundary (e.g., right) and greater/smaller than or equal to for the other boundary (e.g., left).
 *
 * Let's use this convention for clarity and correctness:
 *
 * For sum of maximums:
 * `ple[i]`: Previous Less Element (index of first element to left < nums[i]). Default -1.
 * `nle[i]`: Next Less Element (index of first element to right < nums[i]). Default n.
 *
 * `prev_greater_equal[i]`: Previous Greater or Equal element (index of first element to left >= nums[i]). Default -1.
 * `next_greater[i]`: Next Greater element (index of first element to right > nums[i]). Default n.
 *
 * For sum of minimums:
 * `pg[i]`: Previous Greater element (index of first element to left > nums[i]). Default -1.
 * `ng[i]`: Next Greater element (index of first element to right > nums[i]). Default n.
 *
 * `prev_smaller_equal[i]`: Previous Smaller or Equal element (index of first element to left <= nums[i]). Default -1.
 * `next_smaller[i]`: Next Smaller element (index of first element to right < nums[i]). Default n.
 *
 *
 * A more common and simpler way to handle duplicates without complex definitions:
 *
 * For Sum of Maximums:
 * For each `nums[i]`, we want to find the number of subarrays where `nums[i]` is the maximum.
 * This happens for subarrays starting at an index `j` such that `left_boundary < j <= i`
 * and ending at an index `k` such that `i <= k < right_boundary`.
 *
 * `left_boundary`: Index of the first element to the left of `i` that is *strictly greater* than `nums[i]`. If none, -1.
 * `right_boundary`: Index of the first element to the right of `i` that is *strictly greater* than `nums[i]`. If none, n.
 *
 * Number of subarrays where `nums[i]` is the maximum = `(i - left_boundary) * (right_boundary - i)`.
 * Contribution to sum of maximums = `nums[i] * (i - left_boundary) * (right_boundary - i)`.
 *
 * For Sum of Minimums:
 * For each `nums[i]`, we want to find the number of subarrays where `nums[i]` is the minimum.
 * This happens for subarrays starting at an index `j` such that `left_boundary < j <= i`
 * and ending at an index `k` such that `i <= k < right_boundary`.
 *
 * `left_boundary`: Index of the first element to the left of `i` that is *strictly smaller* than `nums[i]`. If none, -1.
 * `right_boundary`: Index of the first element to the right of `i` that is *strictly smaller* than `nums[i]`. If none, n.
 *
 * Number of subarrays where `nums[i]` is the minimum = `(i - left_boundary) * (right_boundary - i)`.
 * Contribution to sum of minimums = `nums[i] * (i - left_boundary) * (right_boundary - i)`.
 *
 * To handle duplicates:
 * For maximums: `nums[i]` is the maximum if all elements to its left in the subarray are strictly less than `nums[i]`,
 * and all elements to its right are strictly less than `nums[i]`.
 * If we want `nums[i]` to be the *unique* maximum, we would use strictly less on both sides.
 * When duplicates are allowed, an element `nums[i]` can be the maximum if elements to its left are <= `nums[i]`
 * and elements to its right are < `nums[i]`. Or vice-versa.
 *
 * Let's use monotonic stacks to find `prev_greater` and `next_greater` (for sum of maximums),
 * and `prev_smaller` and `next_smaller` (for sum of minimums).
 *
 * To handle duplicates correctly and ensure each subarray's max/min is counted once:
 *
 * Sum of Maximums:
 * `left_bound_max[i]`: index of the first element to the left of `i` that is strictly GREATER than `nums[i]`.
 * `right_bound_max[i]`: index of the first element to the right of `i` that is GREATER THAN OR EQUAL TO `nums[i]`.
 *
 * `left_bound_min[i]`: index of the first element to the left of `i` that is strictly SMALLER than `nums[i]`.
 * `right_bound_min[i]`: index of the first element to the right of `i` that is SMALLER THAN OR EQUAL TO `nums[i]`.
 *
 * Using these definitions, for an element `nums[i]`,
 * Number of subarrays where `nums[i]` is the maximum = `(i - left_bound_max[i]) * (right_bound_max[i] - i)`
 * Number of subarrays where `nums[i]` is the minimum = `(i - left_bound_min[i]) * (right_bound_min[i] - i)`
 *
 * Let's implement this.
 *
 * Time Complexity: O(n) because we use monotonic stacks to find boundaries, and each element is pushed/popped from the stack at most once.
 * Space Complexity: O(n) for storing the `left_bound` and `right_bound` arrays, and the stack.
 */
class Solution {
    public long subArrayRanges(int[] nums) {
        int n = nums.length;
        long sumOfMaxes = 0;
        long sumOfMins = 0;

        // Arrays to store the boundaries for maximum calculation
        int[] leftGreater = new int[n]; // Index of previous element strictly greater than nums[i]
        int[] rightGreater = new int[n]; // Index of next element greater than or equal to nums[i]

        // Arrays to store the boundaries for minimum calculation
        int[] leftSmaller = new int[n]; // Index of previous element strictly smaller than nums[i]
        int[] rightSmaller = new int[n]; // Index of next element smaller than or equal to nums[i]

        // Monotonic stack for finding previous greater elements and next greater or equal elements
        Stack<Integer> stackMax = new Stack<>();
        // Initialize rightGreater to n (no greater or equal element to the right)
        for (int i = 0; i < n; i++) {
            rightGreater[i] = n;
        }

        // Calculate leftGreater and rightGreater
        for (int i = 0; i < n; i++) {
            // For leftGreater: While stack is not empty and current element is GREATER than stack top element
            // This means nums[stack.peek()] is the previous greater element for nums[i]
            // We are looking for the first element to the left that is STRICTLY GREATER
            while (!stackMax.isEmpty() && nums[stackMax.peek()] <= nums[i]) {
                // The element at stack.peek() cannot be the maximum for subarrays ending at i and beyond if nums[i] is larger or equal.
                // So, the 'rightGreater' for stack.peek() will be 'i'.
                // This logic is for finding `next_smaller_equal` or `next_greater_equal` for elements that are POPPED.
                // Let's re-evaluate the definitions and loop directions.

                // To find `leftGreater[i]`:
                // Iterate from left to right. If nums[stack.peek()] <= nums[i], then nums[stack.peek()] cannot be the previous greater element for `nums[i]`.
                // Pop it. The element that remains at the top of the stack (if any) will be the previous greater element for `nums[i]`.
                // If stack becomes empty, then there is no previous greater element, so `leftGreater[i] = -1`.
                // This seems correct for `leftGreater`.
                // Let's adjust the stack logic for `rightGreater` simultaneously.

                // The standard approach is to compute `prev_greater` and `next_greater` for all elements.
                // Let's use two passes or a single pass with careful stack management.

                // Pass 1: Calculate `leftGreater` and `rightGreater`
                // `leftGreater[i]`: previous element strictly greater than nums[i]
                // `rightGreater[i]`: next element strictly greater than nums[i]

                // For `leftGreater`: Iterate i from 0 to n-1.
                // While stack not empty and nums[stack.peek()] <= nums[i], pop.
                // If stack empty, leftGreater[i] = -1. Else leftGreater[i] = stack.peek().
                // Push i onto stack.
                // For `rightGreater`: Iterate i from n-1 to 0.
                // While stack not empty and nums[stack.peek()] <= nums[i], pop.
                // If stack empty, rightGreater[i] = n. Else rightGreater[i] = stack.peek().
                // Push i onto stack.

                // This would be two separate passes for maximum boundaries.
                // The problem requires handling duplicates such that each subarray range is counted exactly once.
                // The convention for unique counts is typically:
                // For maximum: `left_boundary < i <= right_boundary` where `nums[i]` is the maximum.
                // `left_boundary`: index of first element to left > nums[i].
                // `right_boundary`: index of first element to right >= nums[i].
                // Or symmetrically:
                // `left_boundary`: index of first element to left >= nums[i].
                // `right_boundary`: index of first element to right > nums[i].

                // Let's use the first convention:
                // `prev_greater[i]`: index of previous element strictly greater than `nums[i]`.
                // `next_greater_equal[i]`: index of next element greater than or equal to `nums[i]`.

                // Calculate `prev_greater`
                // Iterate from left to right
                // Stack stores indices in increasing order of `nums` values.
                // If `nums[i]` is encountered, pop elements from stack that are <= `nums[i]`.
                // The top of the stack after popping will be the `prev_greater`.
            }
            // After popping all elements <= nums[i], if stack is empty, there's no previous greater.
            // Otherwise, the top of the stack is the previous greater.
            // This element `nums[stack.peek()]` is greater than `nums[i]`.
            // If `nums[stack.peek()] == nums[i]`, this should be handled for `prev_greater`.
            // Let's use the strategy:
            // For sum of maxes, `nums[i]` contributes `nums[i]` to the sum for subarrays where `nums[i]` is the maximum.
            // Number of subarrays where `nums[i]` is maximum:
            // We need `left_bound` and `right_bound`.
            // `left_bound`: index of nearest element to left < `nums[i]`.
            // `right_bound`: index of nearest element to right < `nums[i]`.
            // No, this is incorrect for max.

            // Correct approach with Monotonic Stack for Sum of Max/Min contribution:
            // For SUM of Maximums:
            // `left_boundary[i]`: Index of the first element to the left of `i` that is strictly GREATER than `nums[i]`.
            // `right_boundary[i]`: Index of the first element to the right of `i` that is STRICTLY GREATER than `nums[i]`.
            // The number of subarrays for which `nums[i]` is the maximum is `(i - left_boundary[i]) * (right_boundary[i] - i)`.
            // However, this counts each subarray's max multiple times if there are duplicates.
            // To handle duplicates:
            // For Sum of Maximums:
            // `left_boundary_for_max[i]`: index of the first element to the left of `i` that is GREATER THAN OR EQUAL TO `nums[i]`.
            // `right_boundary_for_max[i]`: index of the first element to the right of `i` that is STRICTLY GREATER than `nums[i]`.
            // This ensures that for a block of equal maximums, only the rightmost one is considered.
            // Number of subarrays where `nums[i]` is the maximum = `(i - left_boundary_for_max[i]) * (right_boundary_for_max[i] - i)`.

            // For Sum of Minimums:
            // `left_boundary_for_min[i]`: index of the first element to the left of `i` that is SMALLER THAN OR EQUAL TO `nums[i]`.
            // `right_boundary_for_min[i]`: index of the first element to the right of `i` that is STRICTLY SMALLER than `nums[i]`.
            // This ensures that for a block of equal minimums, only the rightmost one is considered.
            // Number of subarrays where `nums[i]` is the minimum = `(i - left_boundary_for_min[i]) * (right_boundary_for_min[i] - i)`.


            // Let's implement calculation of these boundaries using monotonic stacks.

            // Calculate `left_boundary_for_max` and `right_boundary_for_max`
            // `left_boundary_for_max[i]`: Previous Greater or Equal element index
            // `right_boundary_for_max[i]`: Next Greater element index

            // For `left_boundary_for_max`: Iterate from left to right.
            // Stack stores indices in increasing order of values.
            // When we see `nums[i]`, pop from stack while `nums[stack.peek()] < nums[i]`.
            // The top element `stack.peek()` will be the previous GREATER OR EQUAL element's index.
            // Wait, this logic is for finding previous LESS element.

            // Let's rethink the stack for monotonic property and element comparison.
            // Stack will store indices.

            // Calculate `prev_greater_equal` for maximum sum
            Stack<Integer> stackPrevGreaterEqual = new Stack<>();
            for (int i = 0; i < n; i++) {
                // Pop elements that are strictly smaller than nums[i]
                // because they cannot be the previous greater or equal for nums[i]
                while (!stackPrevGreaterEqual.isEmpty() && nums[stackPrevGreaterEqual.peek()] < nums[i]) {
                    stackPrevGreaterEqual.pop();
                }
                // If stack is empty, no previous greater or equal element exists.
                // Otherwise, the top of the stack is the index of the previous greater or equal element.
                leftGreater[i] = stackPrevGreaterEqual.isEmpty() ? -1 : stackPrevGreaterEqual.peek();
                stackPrevGreaterEqual.push(i);
            }

            // Calculate `next_greater` for maximum sum
            Stack<Integer> stackNextGreater = new Stack<>();
            for (int i = n - 1; i >= 0; i--) {
                // Pop elements that are less than or equal to nums[i]
                // because they cannot be the next greater element for nums[i]
                while (!stackNextGreater.isEmpty() && nums[stackNextGreater.peek()] <= nums[i]) {
                    stackNextGreater.pop();
                }
                // If stack is empty, no next greater element exists.
                // Otherwise, the top of the stack is the index of the next greater element.
                rightGreater[i] = stackNextGreater.isEmpty() ? n : stackNextGreater.peek();
                stackNextGreater.push(i);
            }

            // Calculate `prev_smaller_equal` for minimum sum
            Stack<Integer> stackPrevSmallerEqual = new Stack<>();
            for (int i = 0; i < n; i++) {
                // Pop elements that are strictly greater than nums[i]
                // because they cannot be the previous smaller or equal for nums[i]
                while (!stackPrevSmallerEqual.isEmpty() && nums[stackPrevSmallerEqual.peek()] > nums[i]) {
                    stackPrevSmallerEqual.pop();
                }
                // If stack is empty, no previous smaller or equal element exists.
                // Otherwise, the top of the stack is the index of the previous smaller or equal element.
                leftSmaller[i] = stackPrevSmallerEqual.isEmpty() ? -1 : stackPrevSmallerEqual.peek();
                stackPrevSmallerEqual.push(i);
            }

            // Calculate `next_smaller` for minimum sum
            Stack<Integer> stackNextSmaller = new Stack<>();
            for (int i = n - 1; i >= 0; i--) {
                // Pop elements that are greater than or equal to nums[i]
                // because they cannot be the next smaller element for nums[i]
                while (!stackNextSmaller.isEmpty() && nums[stackNextSmaller.peek()] >= nums[i]) {
                    stackNextSmaller.pop();
                }
                // If stack is empty, no next smaller element exists.
                // Otherwise, the top of the stack is the index of the next smaller element.
                rightSmaller[i] = stackNextSmaller.isEmpty() ? n : stackNextSmaller.peek();
                stackNextSmaller.push(i);
            }

            // Calculate sum of maximums and sum of minimums
            for (int i = 0; i < n; i++) {
                // Contribution to sum of maximums:
                // Number of subarrays where nums[i] is the maximum is determined by:
                // `(i - left_boundary_for_max) * (right_boundary_for_max - i)`
                // `left_boundary_for_max` = index of first element to left >= nums[i] (i.e., `leftGreater[i]` as calculated for previous_greater_equal)
                // `right_boundary_for_max` = index of first element to right > nums[i] (i.e., `rightGreater[i]` as calculated for next_greater)
                // Number of starting points for subarrays is `i - leftGreater[i]`
                // Number of ending points for subarrays is `rightGreater[i] - i`
                long countMax = (long) (i - leftGreater[i]) * (rightGreater[i] - i);
                sumOfMaxes += (long) nums[i] * countMax;

                // Contribution to sum of minimums:
                // Number of subarrays where nums[i] is the minimum is determined by:
                // `(i - left_boundary_for_min) * (right_boundary_for_min - i)`
                // `left_boundary_for_min` = index of first element to left <= nums[i] (i.e., `leftSmaller[i]` as calculated for previous_smaller_equal)
                // `right_boundary_for_min` = index of first element to right < nums[i] (i.e., `rightSmaller[i]` as calculated for next_smaller)
                // Number of starting points for subarrays is `i - leftSmaller[i]`
                // Number of ending points for subarrays is `rightSmaller[i] - i`
                long countMin = (long) (i - leftSmaller[i]) * (rightSmaller[i] - i);
                sumOfMins += (long) nums[i] * countMin;
            }

            return sumOfMaxes - sumOfMins;
        }
    }
}
```