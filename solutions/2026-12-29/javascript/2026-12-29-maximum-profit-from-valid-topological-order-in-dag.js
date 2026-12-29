/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[]} score
 * @return {number}
 */
// Problem: Maximum Profit from Valid Topological Order in DAG
// Link: https://leetcode.com/problems/maximum-profit-from-valid-topological-order-in-dag/
//
// Approach:
// This problem asks for the maximum profit achievable by selecting a valid topological order for a Directed Acyclic Graph (DAG).
// The profit is calculated as the sum of (score of node * its 1-based position in the order).
// Since the number of nodes 'n' is small (up to 22), this suggests an approach involving bit manipulation and dynamic programming.
//
// We can model this problem using dynamic programming with bitmasks.
// Let dp[mask] represent the maximum profit achievable by processing the set of nodes represented by 'mask'.
// 'mask' is an integer where the i-th bit is set if node 'i' has been processed.
//
// To compute dp[mask], we consider the last node 'i' that was added to form this 'mask'.
// If node 'i' is the last node processed in the current topological order represented by 'mask', then the previous state must have been 'mask ^ (1 << i)' (i.e., the mask without node 'i').
// For node 'i' to be a valid last node, all its predecessors must already be present in the previous state (mask ^ (1 << i)).
//
// The number of nodes already processed in the previous state (mask ^ (1 << i)) is given by the number of set bits in (mask ^ (1 << i)), which we can calculate using `__builtin_popcount` or a similar bit-counting method. Let this count be 'k'.
// The current node 'i' will be at the (k + 1)-th position in the topological order.
//
// The recurrence relation would be:
// dp[mask] = max(dp[mask ^ (1 << i)] + score[i] * (k + 1))
// for all nodes 'i' such that the i-th bit is set in 'mask', and all predecessors of 'i' are *not* in 'mask ^ (1 << i)'.
//
// To efficiently check for predecessors, we can precompute an adjacency list or an in-degree map.
// For each node 'i' and each possible mask:
// 1. Iterate through all nodes 'j' whose bit is set in 'mask'.
// 2. Check if 'j' can be the last node added to form 'mask'. This means all predecessors of 'j' must be in the previous mask (mask ^ (1 << j)).
// 3. If 'j' is a valid last node, calculate the number of processed nodes (popcount of (mask ^ (1 << j))). Let this be 'k'.
// 4. The current node 'j' is at position (k + 1).
// 5. Update dp[mask] using the recurrence: dp[mask] = max(dp[mask], dp[mask ^ (1 << j)] + score[j] * (k + 1)).
//
// Base Case: dp[0] = 0 (no nodes processed, profit is 0).
//
// To handle the predecessor check efficiently:
// We can precompute for each node 'i', a bitmask `predecessor_mask[i]` where the j-th bit is set if there's an edge from j to i.
// For node 'i' to be a valid next node when the current processed mask is `prev_mask`, all its predecessors must be present in `prev_mask`. This means `(predecessor_mask[i] & prev_mask) == predecessor_mask[i]`.
//
// When calculating dp[mask], if we are considering node 'i' as the *last* node to be added to reach 'mask', then the previous mask was `prev_mask = mask ^ (1 << i)`.
// Node 'i' can be the last node if all its predecessors are present in `prev_mask`. This condition is: `(predecessor_mask[i] & prev_mask) == predecessor_mask[i]`.
//
// The overall DP state transition would look like this:
// Initialize dp array with a very small negative number (or -1 to indicate uncomputed).
// dp[0] = 0.
// Iterate through all possible masks from 1 to (1 << n) - 1.
// For each mask:
//   Iterate through each node 'i' from 0 to n - 1.
//   If the i-th bit is set in 'mask':
//     Let `prev_mask = mask ^ (1 << i)`.
//     If dp[prev_mask] is valid (not -1):
//       Check if all predecessors of 'i' are present in `prev_mask`.
//       This check is: `(predecessor_mask[i] & prev_mask) == predecessor_mask[i]`.
//       If the check passes:
//         `popcount = number of set bits in prev_mask`.
//         `current_position = popcount + 1`.
//         `dp[mask] = max(dp[mask], dp[prev_mask] + score[i] * current_position)`.
//
// Time Complexity:
// - Precomputing predecessor masks: O(n + E), where E is the number of edges.
// - DP: There are 2^n possible masks. For each mask, we iterate through 'n' nodes. Inside the loop, bitwise operations and popcount take roughly O(1) or O(n) depending on implementation, but for small n (<=22), it's effectively constant time.
// - The popcount can be precalculated or efficiently computed.
// - The total time complexity is O(2^n * n).
//
// Space Complexity:
// - DP table: O(2^n) for storing DP states.
// - Predecessor masks: O(n).
// - Adjacency list/in-degree: O(n + E).
// - Total space complexity is O(2^n).
//
// The constraints (n <= 22) make O(2^n * n) feasible.
//
// Helper function for popcount (number of set bits).
// This can be optimized with built-in functions or lookup tables for performance.
function countSetBits(n) {
    let count = 0;
    while (n > 0) {
        n &= (n - 1); // Brian Kernighan's algorithm to count set bits
        count++;
    }
    return count;
}

var maxProfit = function(n, edges, score) {
    // Precompute predecessor masks for each node.
    // predecessorMasks[i] will be a bitmask where the j-th bit is set if there's an edge from node j to node i.
    const predecessorMasks = new Array(n).fill(0);
    for (const [u, v] of edges) {
        predecessorMasks[v] |= (1 << u); // Set the u-th bit for node v
    }

    // dp[mask] will store the maximum profit achievable by processing the set of nodes represented by 'mask'.
    // Initialize dp array with -1 to indicate uncomputed states.
    // The size of dp array is 2^n.
    const dp = new Array(1 << n).fill(-1);

    // Base case: When no nodes are processed (mask is 0), the profit is 0.
    dp[0] = 0;

    // Iterate through all possible masks from 0 to (1 << n) - 1.
    // We iterate up to (1 << n) - 1 because we are building up the mask.
    // The order of iteration matters for DP. We must ensure that dp[prev_mask] is computed before dp[mask].
    // Iterating from mask 0 upwards ensures this.
    for (let mask = 0; mask < (1 << n); mask++) {
        // If the current mask's DP value is not computed (or it's the base case), skip.
        // This check is implicitly handled by the loop's structure, but good to be aware.
        if (dp[mask] === -1) {
            continue;
        }

        // For the current mask, try to add each node 'i' that is NOT yet in the mask.
        for (let i = 0; i < n; i++) {
            // Check if node 'i' is already present in the current mask.
            // If the i-th bit is NOT set in 'mask', it means node 'i' can be a candidate to be added next.
            if (!((mask >> i) & 1)) {
                // We are considering adding node 'i' to the set of processed nodes represented by 'mask'.
                // The new mask will be `next_mask = mask | (1 << i)`.
                // For 'i' to be a valid next node, all its predecessors must already be present in the current 'mask'.
                // We use the precomputed `predecessorMasks[i]`.
                // The condition is: `(predecessorMasks[i] & mask) === predecessorMasks[i]`.
                // This means all the bits set in `predecessorMasks[i]` must also be set in `mask`.
                if ((predecessorMasks[i] & mask) === predecessorMasks[i]) {
                    // Node 'i' can be added.
                    // Calculate the number of nodes already processed in the current 'mask'.
                    const processedCount = countSetBits(mask); // Or use __builtin_popcount if available/emulated.

                    // The position of node 'i' in the topological order will be processedCount + 1 (1-based indexing).
                    const currentPosition = processedCount + 1;

                    // Calculate the profit if we add node 'i' at this position.
                    const currentProfit = dp[mask] + score[i] * currentPosition;

                    // The next mask will have the i-th bit set.
                    const next_mask = mask | (1 << i);

                    // Update the DP table for `next_mask`.
                    // We take the maximum profit found so far for `next_mask`.
                    // If `dp[next_mask]` was -1, it means it's the first time we are computing it for this mask.
                    dp[next_mask] = Math.max(dp[next_mask], currentProfit);
                }
            }
        }
    }

    // The final answer is the maximum profit achievable when all nodes are processed, which is represented by the mask (1 << n) - 1.
    return dp[(1 << n) - 1];
};
```