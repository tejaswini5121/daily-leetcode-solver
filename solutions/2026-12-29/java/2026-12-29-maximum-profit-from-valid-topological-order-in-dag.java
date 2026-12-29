```java
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

/**
 * Problem Summary: Find the maximum profit from a valid topological order in a DAG.
 * The profit is calculated by summing the product of each node's score and its 1-based position in the order.
 * Link: https://leetcode.com/problems/maximum-profit-from-valid-topological-order-in-dag/
 *
 * Approach:
 * This problem can be solved using dynamic programming with bitmasking.
 * Since the number of nodes 'n' is small (up to 22), we can represent the set of visited nodes using a bitmask.
 * Let dp[mask] be the maximum profit achievable for the set of nodes represented by 'mask', where 'mask' is a bitmask.
 *
 * To compute dp[mask], we consider all nodes 'i' that are set in the mask.
 * If node 'i' is the *last* node processed in the topological order for the subset of nodes represented by 'mask',
 * then all its predecessors must be present in the subset represented by 'mask' excluding 'i'.
 *
 * We need to define a DP state that allows us to check for valid topological order.
 * A better DP state: dp[mask] = maximum profit achievable using the set of nodes represented by 'mask',
 * where the position of the *last* node processed in this subset is implicitly determined by the number of set bits in 'mask'.
 *
 * The transition would be:
 * For each mask, iterate through all nodes 'i' that are present in the mask (i.e., the i-th bit is set).
 * If we consider node 'i' as the *next* node to be added to a topological order for a smaller subset (mask excluding 'i'),
 * then node 'i' can only be added if all its predecessors are already included in the 'mask' that excludes 'i'.
 *
 * Let's refine the DP state:
 * dp[mask] = maximum profit for the subset of nodes represented by 'mask'.
 * The position of a node 'j' within the topological order for 'mask' is countSetBits(mask_up_to_j) + 1.
 *
 * We need to precompute the in-degrees of each node and also represent the graph using adjacency lists (or predecessors for easier checks).
 * Since we are looking for valid topological orders, a node can be added if all its predecessors have been processed.
 *
 * Let's define the DP state as:
 * dp[mask]: The maximum profit achievable by processing the nodes represented by the bitmask 'mask'.
 * The number of set bits in 'mask' indicates the number of nodes processed so far.
 * The next node to be processed will be at position `Integer.bitCount(mask) + 1`.
 *
 * To calculate dp[mask]:
 * We iterate through all nodes 'i' such that the i-th bit is set in 'mask'.
 * If node 'i' is the *last* node added to form the set 'mask', then the previous state was `mask ^ (1 << i)` (mask without node 'i').
 * Node 'i' can be the last node added if all its predecessors are already in the set represented by `mask ^ (1 << i)`.
 *
 * Precomputation:
 * 1. `adj[u]`: List of nodes 'v' such that there is an edge u -> v.
 * 2. `predecessors[v]`: A bitmask where the i-th bit is set if node 'i' is a predecessor of node 'v'.
 * 3. `inDegree[v]`: The number of incoming edges for node 'v'. This is useful for standard topological sort but less direct for bitmask DP.
 *
 * DP Transition:
 * `dp[mask] = max(dp[mask ^ (1 << i)] + score[i] * (Integer.bitCount(mask)))` for all 'i' in 'mask',
 * provided that all predecessors of 'i' are present in `mask ^ (1 << i)`.
 *
 * The condition "all predecessors of 'i' are present in `mask ^ (1 << i)`" can be checked using the `predecessors` mask:
 * `(predecessors[i] & (mask ^ (1 << i))) == predecessors[i]`
 *
 * Base Case:
 * `dp[0] = 0` (empty set of nodes, profit is 0).
 *
 * Initialization:
 * `dp` array with -1 (or a very small negative number) to indicate uncomputed states.
 *
 * Iteration Order:
 * We can iterate through masks from 0 to (1 << n) - 1. For each mask, iterate through its unset bits to find potential next nodes.
 * Or, iterate through masks from 1 to (1 << n) - 1. For each mask, iterate through its set bits to consider which node was the *last* to be added.
 *
 * Let's use the second approach: iterating through masks and considering which node was the last to be added.
 *
 * For mask from 1 to (1 << n) - 1:
 *   For i from 0 to n - 1:
 *     If the i-th bit is set in 'mask': (Node 'i' is in the current subset)
 *       `prevMask = mask ^ (1 << i)`
 *       `position = Integer.bitCount(mask)` // 1-based position of node 'i' if it's the last in this subset
 *       // Check if all predecessors of 'i' are in `prevMask`
 *       `allPredecessorsPresent = true`
 *       For each predecessor `p` of `i`:
 *         If `(prevMask & (1 << p)) == 0`:
 *           `allPredecessorsPresent = false`
 *           break
 *       If `allPredecessorsPresent` and `dp[prevMask]` is reachable (not -1):
 *         `currentProfit = dp[prevMask] + score[i] * position`
 *         `dp[mask] = max(dp[mask], currentProfit)`
 *
 * The `predecessors` mask approach simplifies the predecessor check:
 * `(predecessors[i] & prevMask) == predecessors[i]`
 *
 * Final Answer: `dp[(1 << n) - 1]`
 *
 * Time Complexity: O(2^n * n) because we iterate through 2^n masks, and for each mask, we iterate through n possible last nodes.
 * Space Complexity: O(2^n) for the DP table and O(n^2) for graph representation (or O(n + E) where E is number of edges if using adjacency lists, but here we use predecessor masks which can be up to n bits).
 * Predecessor masks construction: O(n + E) where E is number of edges.
 * Total space: O(2^n + n^2) or O(2^n + n + E). Given n <= 22, 2^n dominates.
 */
class Solution {
    /**
     * Calculates the maximum profit achievable from a valid topological order in a Directed Acyclic Graph (DAG).
     *
     * @param n     The number of nodes in the graph.
     * @param edges A 2D array representing directed edges, where edges[i] = [ui, vi] means an edge from ui to vi.
     * @param score An array where score[i] is the score of node i.
     * @return The maximum possible profit.
     */
    public long maxProfit(int n, int[][] edges, int[] score) {
        // Predecessors mask: predecessorsMask[v] will store a bitmask where the i-th bit is set
        // if node 'i' is a direct predecessor of node 'v'.
        int[] predecessorsMask = new int[n];

        // Build the predecessors mask from the given edges.
        for (int[] edge : edges) {
            int u = edge[0]; // u is the source node
            int v = edge[1]; // v is the destination node
            // Set the u-th bit in the predecessor mask for node v.
            predecessorsMask[v] |= (1 << u);
        }

        // DP table: dp[mask] will store the maximum profit achievable for the set of nodes
        // represented by the bitmask 'mask'. The number of set bits in 'mask' determines
        // the number of nodes processed, and thus the position of the next node to be added.
        // Initialize with -1 to indicate that the state has not been computed yet.
        long[] dp = new long[1 << n];
        Arrays.fill(dp, -1);

        // Base case: For an empty set of nodes (mask 0), the profit is 0.
        dp[0] = 0;

        // Iterate through all possible masks from 0 up to (1 << n) - 1.
        // This order ensures that when we compute dp[mask], dp[prevMask] (where prevMask is a submask of mask)
        // has already been computed.
        for (int mask = 0; mask < (1 << n); mask++) {
            // If the current state 'dp[mask]' is unreachable, skip it.
            if (dp[mask] == -1) {
                continue;
            }

            // Iterate through all nodes 'i' from 0 to n-1.
            for (int i = 0; i < n; i++) {
                // Check if node 'i' is NOT already included in the current mask.
                if ((mask & (1 << i)) == 0) {
                    // If node 'i' is not in 'mask', it can potentially be the *next* node to be added
                    // to the topological order.

                    // To add node 'i', all its predecessors must already be present in the current 'mask'.
                    // We check this condition by comparing the predecessor mask of 'i' with the current 'mask'.
                    // If `(predecessorsMask[i] & mask) == predecessorsMask[i]`, it means all bits set in
                    // `predecessorsMask[i]` are also set in `mask`.
                    if ((predecessorsMask[i] & mask) == predecessorsMask[i]) {
                        // Node 'i' can be added. Calculate the new mask by including node 'i'.
                        int nextMask = mask | (1 << i);

                        // The position of node 'i' in the topological order will be the number of nodes
                        // already processed (i.e., number of set bits in 'mask') plus 1.
                        int position = Integer.bitCount(mask) + 1;

                        // Calculate the profit if we add node 'i' at this position.
                        long currentProfit = dp[mask] + (long) score[i] * position;

                        // Update dp[nextMask] if this new profit is greater than the previously recorded profit for 'nextMask'.
                        // We take the maximum because there might be multiple ways to reach 'nextMask', and we want the one with max profit.
                        dp[nextMask] = Math.max(dp[nextMask], currentProfit);
                    }
                }
            }
        }

        // The maximum profit for processing all nodes is stored in dp[(1 << n) - 1], which represents the mask
        // where all 'n' bits are set.
        return dp[(1 << n) - 1];
    }
}
```