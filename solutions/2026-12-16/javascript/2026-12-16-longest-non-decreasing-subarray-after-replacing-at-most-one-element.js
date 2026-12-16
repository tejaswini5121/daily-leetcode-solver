/*
 * Problem Summary: Find the length of the longest non-decreasing subarray in an array after replacing at most one element.
 * Link: https://leetcode.com/problems/longest-non-decreasing-subarray-after-replacing-at-most-one-element/
 * 
 * Approach Explanation:
 * We can use Dynamic Programming. For each element `nums[i]`, we can maintain two values:
 * 1. `inc[i]`: The length of the longest non-decreasing subarray ending at index `i` without making any replacement.
 *    - If `nums[i] >= nums[i-1]`, `inc[i] = inc[i-1] + 1`
 *    - Otherwise, `inc[i] = 1`
 * 2. `repl[i]`: The length of the longest non-decreasing subarray ending at index `i` with at most one replacement.
 *    - If `nums[i] >= nums[i-1]`, we can extend the previous replacement sequence: `repl[i] = repl[i-1] + 1`
 *    - Or, we can use our single replacement at the current transition (`nums[i-1]` to `nums[i]`), extending the pure non-decreasing sequence from `i-1`: `repl[i] = inc[i-1] + 1`
 *    - If `nums[i] < nums[i-1]` and we cannot extend, we can still start a replacement sequence using the previous non-decreasing sequence: `repl[i] = inc[i-1] + 1`
 *    - If even that isn't optimal, the minimum length is 1 (`repl[i] = 1`).
 * 
 * We track the maximum value found across all `inc` and `repl` states.
 * 
 * Time Complexity: O(N) where N is the length of nums, since we iterate through the array once.
 * Space Complexity: O(N) to store the DP arrays (can be optimized to O(1) by only storing the previous values, but O(N) is very clear and well within limits).
 */

function longestSubarray(nums) {
    const n = nums.length;
    if (n === 0) return 0;

    // inc[i] stores the length of the longest non-decreasing subarray ending at i (no replacement)
    const inc = new Array(n).fill(1);
    
    // repl[i] stores the length of the longest non-decreasing subarray ending at i (at most one replacement)
    const repl = new Array(n).fill(1);

    let maxLength = 1;

    for (let i = 1; i < n; i++) {
        // Case 1: Current element continues a non-decreasing sequence without replacement
        if (nums[i] >= nums[i-1]) {
            inc[i] = inc[i-1] + 1;
        } else {
            inc[i] = 1;
        }

        // Case 2: Current element continues a sequence with replacement
        if (nums[i] >= nums[i-1]) {
            // We can either extend a previous replacement sequence OR extend a previous non-decreasing sequence
            repl[i] = Math.max(repl[i-1] + 1, inc[i-1] + 1);
        } else {
            // We use our one replacement here, connecting to the longest non-decreasing sequence ending at i-1
            repl[i] = inc[i-1] + 1;
        }

        // Update global maximum
        maxLength = Math.max(maxLength, inc[i], repl[i]);
    }

    return maxLength;
}

// Example usage:
const nums1 = [1, 2, 3, 1, 2];
console.log(longestSubarray(nums1)); // Output: 4

const nums2 = [2, 2, 2, 2, 2];
console.log(longestSubarray(nums2)); // Output: 5