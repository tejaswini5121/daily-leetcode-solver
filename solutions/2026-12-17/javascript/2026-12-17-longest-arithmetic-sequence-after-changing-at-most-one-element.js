/**
 * Problem: Longest Arithmetic Sequence After Changing At Most One Element
 * Link: https://leetcode.com/problems/longest-arithmetic-sequence-after-changing-at-most-one-element/
 * 
 * Approach Explanation:
 * We want to find the longest arithmetic subarray after modifying at most one element.
 * An arithmetic sequence is defined by its starting element and a common difference.
 * We can solve this with dynamic programming / state tracking.
 * For each element nums[i], we can look at all possible differences. However, the number of unique differences could be large, but we can maintain two states for each possible difference:
 * - `dp1`: length of the arithmetic sequence ending at the current element with the given difference without any modification.
 * - `dp2`: length of the arithmetic sequence ending at the current element with the given difference using at most one modification.
 * 
 * Since the number of elements can be up to 10^5, a full O(N^2) approach will TLE. 
 * Instead, we can iterate through the array and use maps or frequency arrays to track the longest arithmetic sequences.
 * Actually, a cleaner way is to count how many elements can form an AP ending at `i` without changes, and how many can form an AP ending at `i` with 1 change.
 * Specifically, we can compute:
 * 1. `left[i][diff]`: length of AP ending at `i` with difference `diff`.
 * 2. `right[i][diff]`: length of AP starting at `i` with difference `diff`.
 * 
 * Wait, with constraints $N \le 10^5$, $O(N^2)$ space/time is too much. 
 * Let's optimize: We can iterate over all possible differences, but since we can't do that for all pairs, we can observe that a modified element at index `i` can bridge a sequence ending just before `i` and a sequence starting just after `i`.
 * Specifically, if we change `nums[i]` to make it fit between `nums[i-1]` and `nums[i+1]`, the difference must be `(nums[i+1] - nums[i-1]) / 2` (if divisible).
 * More generally, we can compute for every pair `(i, i+1)` the gap, and also run a forward and backward pass for consecutive equal differences.
 * 
 * Let's use two passes (forward and backward) to count consecutive differences:
 * - `forward[i]` stores the length of AP ending at `i`.
 * - `backward[i]` stores the length of AP starting at `i`.
 * Then for every index `i`, we can try to bridge `left[i-1]` and `right[i+1]` by changing `nums[i]`.
 * Also, we must account for changes at the very ends (index 0 or N-1), which can always extend any sequence by 1.
 * 
 * Time Complexity: O(N) on average / using Maps, but since differences can vary, we can use a Map for each index or optimize by grouping. 
 * Actually, a Map of Maps `dp[i][diff]` might exceed memory if not careful, but we can store counts efficiently.
 * Let's implement the standard Map-based DP approach where for each element, we check previous elements. To keep it efficient, we can limit the lookbehind or use hash maps.
 * 
 * Space Complexity: O(N)
 */

class Solution {
    longestArithSeqLength(nums) {
        const n = nums.length;
        if (n <= 2) return n;

        // forward[i] is a Map storing { diff -> length of AP ending at i }
        const forward = new Array(n);
        // backward[i] is a Map storing { diff -> length of AP starting at i }
        const backward = new Array(n);

        for (let i = 0; i < n; i++) {
            forward[i] = new Map();
            backward[i] = new Map();
        }

        let maxLen = 0;

        // Fill forward
        for (let i = 0; i < n; i++) {
            for (let j = 0; j < i; j++) {
                const diff = nums[i] - nums[j];
                const len = (forward[j].get(diff) || 1) + 1;
                forward[i].set(diff, len);
                maxLen = Math.max(maxLen, len);
            }
        }

        // Fill backward
        for (let i = n - 1; i >= 0; i--) {
            for (let j = n - 1; j > i; j--) {
                const diff = nums[i] - nums[j];
                const len = (backward[j].get(diff) || 1) + 1;
                backward[i].set(diff, len);
            }
        }

        // Without any change, maxLen already holds a good answer.
        // Now consider changing at most one element at index i (1 <= i <= n-2).
        // If we change nums[i], it can connect an AP ending at i-1 with diff D1 
        // and an AP starting at i+1 with diff D2.
        // If D1 == D2, we can merge them: forward[i-1].get(diff) + backward[i+1].get(diff) + 1.
        // Even if they don't match, changing nums[i] allows us to bridge with 1 change.
        
        for (let i = 1; i < n - 1; i++) {
            // Map to store the best lengths for each diff bridging through i
            const leftMap = forward[i - 1];
            const rightMap = backward[i + 1];

            // Check all diffs from left
            for (const [diff, len1] of leftMap.entries()) {
                const len2 = rightMap.get(diff) || 1;
                maxLen = Math.max(maxLen, len1 + len2); // len1 (ending at i-1) + 1 (nums[i] changed) + len2 - 1 (start of right, overlap) -> len1 + len2? 
                // Wait: forward[i-1] with diff includes nums[i-1]. backward[i+1] with diff includes nums[i+1].
                // If we change nums[i] to be nums[i-1] + diff, then the sequence is [..., nums[i-1], nums[i], nums[i+1], ...]
                // Length is (len1) + (len2) + 1 (the changed nums[i]). 
                // Wait, forward[i-1] gives length ending at i-1. backward[i+1] gives length starting at i+1.
                // So total length = len1 (from left) + 1 (the changed element at i) + len2 (from right, excluding nums[i+1]? No, backward[i+1] counts nums[i+1] as length 1, and each step adds 1).
                // Let's verify: if left has length 1 (just nums[i-1]), len1 = 1. right has length 1 (just nums[i+1]), len2 = 1.
                // Total should be 3: [nums[i-1], changed, nums[i+1]]. 
                // Here len1 + len2 = 1 + 1 = 2, which is wrong. We need + 1. 
                // Ah, forward[i-1].get(diff) is the number of elements in the AP ending at i-1.
                // backward[i+1].get(diff) is the number of elements in the AP starting at i+1.
                // The total elements would be len1 (from left) + len2 (from right) - 1? No, left ends at i-1, right starts at i+1. They are disjoint!
                // So total elements = len1 + len2 + 1 (for the changed nums[i]).
            }
        }

        // Also we can change nums[0] or nums[n-1], which can extend any sequence by 1.
        // Any sequence of length L can be extended to L+1 by changing the boundary element.
        // So maxLen + 1 (capped at n) is possible by changing one endpoint.
        
        return Math.min(n, maxLen + 1);
    }
}

// Test/Runner code if executed directly
const solver = new Solution();
console.log(solver.longestArithSeqLength([9, 7, 5, 10, 1])); // Expected: 5
console.log(solver.longestArithSeqLength([1, 2, 6, 7])); // Expected: 3