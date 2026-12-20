// Problem: Sum of Subarray Ranges
// Link: https://leetcode.com/problems/sum-of-subarray-ranges/
// Approach: The problem asks for the sum of ranges of all subarrays. The range of a subarray is the difference between its maximum and minimum element.
// A naive O(n^3) approach would iterate through all subarrays, and for each subarray, find its min and max.
// An O(n^2) approach can find the min and max for each subarray in O(1) amortized time as we expand the subarray.
// For an O(n) solution, we can observe that the sum of subarray ranges is equal to (sum of maximums of all subarrays) - (sum of minimums of all subarrays).
// We can calculate the sum of maximums and sum of minimums independently using a monotonic stack.
// For the sum of maximums: For each element `nums[i]`, we need to find how many subarrays have `nums[i]` as their maximum.
// This can be done by finding the "previous greater element" and "next greater element" for `nums[i]`.
// If `prev_greater_idx` is the index of the first element to the left of `i` that is strictly greater than `nums[i]`, and `next_greater_idx` is the index of the first element to the right of `i` that is greater than or equal to `nums[i]`, then `nums[i]` will be the maximum in subarrays starting from `prev_greater_idx + 1` to `i` and ending from `i` to `next_greater_idx - 1`.
// The number of such subarrays is `(i - prev_greater_idx) * (next_greater_idx - i)`.
// The contribution of `nums[i]` to the sum of maximums is `nums[i] * (i - prev_greater_idx) * (next_greater_idx - i)`.
// We use a monotonic decreasing stack to find the previous and next greater elements.
// For the sum of minimums: Similarly, for each element `nums[i]`, we need to find how many subarrays have `nums[i]` as their minimum.
// This can be done by finding the "previous smaller element" and "next smaller element" for `nums[i]`.
// If `prev_smaller_idx` is the index of the first element to the left of `i` that is strictly smaller than `nums[i]`, and `next_smaller_idx` is the index of the first element to the right of `i` that is smaller than or equal to `nums[i]`, then `nums[i]` will be the minimum in subarrays starting from `prev_smaller_idx + 1` to `i` and ending from `i` to `next_smaller_idx - 1`.
// The number of such subarrays is `(i - prev_smaller_idx) * (next_smaller_idx - i)`.
// The contribution of `nums[i]` to the sum of minimums is `nums[i] * (i - prev_smaller_idx) * (next_smaller_idx - i)`.
// We use a monotonic increasing stack to find the previous and next smaller elements.
// Time Complexity: O(n) because each element is pushed and popped from the stack at most once for both sum of maximums and sum of minimums calculations.
// Space Complexity: O(n) in the worst case for the monotonic stacks.
class Solution {
public:
    long long sumOfSubarrayRanges(vector<int>& nums) {
        int n = nums.size();
        long long sum_max = 0;
        long long sum_min = 0;

        // Calculate sum of maximums of all subarrays
        // For each element nums[i], find its contribution as the maximum in subarrays.
        // This contribution is nums[i] * (number of subarrays where nums[i] is max).
        // Number of subarrays where nums[i] is max = (i - prev_greater_idx) * (next_greater_idx - i)
        // prev_greater_idx: index of the previous element strictly greater than nums[i]
        // next_greater_idx: index of the next element greater than or equal to nums[i]
        stack<int> s_max_prev; // Monotonically decreasing stack for previous greater
        stack<int> s_max_next; // Monotonically decreasing stack for next greater

        vector<int> prev_greater(n, -1);
        vector<int> next_greater(n, n);

        for (int i = 0; i < n; ++i) {
            // Find previous greater element
            while (!s_max_prev.empty() && nums[s_max_prev.top()] <= nums[i]) {
                s_max_prev.pop();
            }
            if (!s_max_prev.empty()) {
                prev_greater[i] = s_max_prev.top();
            }
            s_max_prev.push(i);

            // Find next greater element (using reverse iteration for next greater efficiently)
        }

        for (int i = n - 1; i >= 0; --i) {
            // Find next greater element
            while (!s_max_next.empty() && nums[s_max_next.top()] < nums[i]) { // Strictly less for correct counting with duplicates
                s_max_next.pop();
            }
            if (!s_max_next.empty()) {
                next_greater[i] = s_max_next.top();
            }
            s_max_next.push(i);
        }

        for (int i = 0; i < n; ++i) {
            long long count_max = (long long)(i - prev_greater[i]) * (next_greater[i] - i);
            sum_max += (long long)nums[i] * count_max;
        }


        // Calculate sum of minimums of all subarrays
        // For each element nums[i], find its contribution as the minimum in subarrays.
        // This contribution is nums[i] * (number of subarrays where nums[i] is min).
        // Number of subarrays where nums[i] is min = (i - prev_smaller_idx) * (next_smaller_idx - i)
        // prev_smaller_idx: index of the previous element strictly smaller than nums[i]
        // next_smaller_idx: index of the next element smaller than or equal to nums[i]
        stack<int> s_min_prev; // Monotonically increasing stack for previous smaller
        stack<int> s_min_next; // Monotonically increasing stack for next smaller

        vector<int> prev_smaller(n, -1);
        vector<int> next_smaller(n, n);

        for (int i = 0; i < n; ++i) {
            // Find previous smaller element
            while (!s_min_prev.empty() && nums[s_min_prev.top()] >= nums[i]) {
                s_min_prev.pop();
            }
            if (!s_min_prev.empty()) {
                prev_smaller[i] = s_min_prev.top();
            }
            s_min_prev.push(i);

            // Find next smaller element (using reverse iteration for next smaller efficiently)
        }

        for (int i = n - 1; i >= 0; --i) {
            // Find next smaller element
            while (!s_min_next.empty() && nums[s_min_next.top()] > nums[i]) { // Strictly greater for correct counting with duplicates
                s_min_next.pop();
            }
            if (!s_min_next.empty()) {
                next_smaller[i] = s_min_next.top();
            }
            s_min_next.push(i);
        }

        for (int i = 0; i < n; ++i) {
            long long count_min = (long long)(i - prev_smaller[i]) * (next_smaller[i] - i);
            sum_min += (long long)nums[i] * count_min;
        }

        return sum_max - sum_min;
    }
};
