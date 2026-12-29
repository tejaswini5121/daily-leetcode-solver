```cpp
// Problem: Maximum Profit from Valid Topological Order in DAG
// Link: https://leetcode.com/problems/maximum-profit-from-valid-topological-order-in-dag/
// Approach:
// This problem asks for the maximum profit from a valid topological order in a DAG.
// The profit is calculated as the sum of (node_score * node_position) for all nodes.
// Since n is small (<= 22), this suggests an exponential time complexity solution, likely involving
// bit manipulation and dynamic programming on subsets of nodes.
//
// We can use dynamic programming where dp[mask] stores the maximum profit achievable
// for the subset of nodes represented by the bitmask `mask`.
//
// To calculate dp[mask], we iterate through each node `i` that is present in the `mask`.
// If node `i` can be the *last* node processed in the topological order for the subset `mask`,
// then we can potentially form this state from a previous state.
//
// A node `i` can be the last processed node in a subset `mask` if all its predecessors
// are also present in the `mask` (i.e., all predecessors are already processed).
//
// Let `prev_mask = mask ^ (1 << i)` be the mask representing the subset of nodes
// excluding node `i`. If node `i` can be placed *after* all nodes in `prev_mask`,
// then we can transition from `dp[prev_mask]` to `dp[mask]`.
//
// The position of node `i` in the topological order of the subset `mask` will be
// `__builtin_popcount(mask)` (the number of set bits in `mask`), which represents
// the current size of the ordered subset.
//
// So, the recurrence relation would be:
// `dp[mask] = max(dp[prev_mask] + score[i] * __builtin_popcount(mask))`
// for all `i` such that `(mask >> i) & 1` is true (i.e., node `i` is in `mask`)
// and `i` has no predecessors outside of `prev_mask`.
//
// To efficiently check the predecessor condition, we can precompute the in-degree of each node
// and an adjacency list or bitmask representation of predecessors.
//
// Let `predecessors_mask[i]` be a bitmask where the j-th bit is set if node `j` is a
// predecessor of node `i`.
//
// For a node `i` to be the last node processed in subset `mask` (i.e., `(mask >> i) & 1` is true),
// all its predecessors must be within the `prev_mask`. This means `(predecessors_mask[i] & (~prev_mask)) == 0`.
//
// Base case: `dp[0] = 0` (empty subset has zero profit).
//
// We iterate through masks from 1 to `(1 << n) - 1`. For each mask, we try to add a node `i`
// that can be the last one.
//
// To optimize checking valid transitions:
// Instead of iterating through `i` in `mask` and checking if it can be last, we can iterate
// through all `i` that can be added to a `prev_mask` to form `mask`.
//
// For each `prev_mask` from `0` to `(1 << n) - 1`:
//   If `dp[prev_mask]` is reachable (i.e., not -1 or some indicator of unreachability):
//     Iterate through all nodes `i` from `0` to `n - 1`:
//       If node `i` is NOT in `prev_mask` (i.e., `!((prev_mask >> i) & 1)`):
//         Let `current_mask = prev_mask | (1 << i)`.
//         Check if all predecessors of `i` are in `prev_mask`.
//         This can be checked using `(predecessors_mask[i] & (~prev_mask)) == 0`.
//         If this condition is true, then `i` can be the next node added.
//         The position of `i` will be `__builtin_popcount(current_mask)`.
//         `dp[current_mask] = max(dp[current_mask], dp[prev_mask] + score[i] * __builtin_popcount(current_mask))`
//
// Initialize `dp` array with -1 to indicate unreachability. `dp[0] = 0`.
//
// The final answer will be `dp[(1 << n) - 1]`, which represents the maximum profit for the set of all nodes.
//
// Time Complexity:
// We have `2^n` states for the DP. For each state `mask`, we iterate through `n` possible next nodes.
// Checking predecessor condition takes O(1) if `predecessors_mask` is precomputed.
// Precomputation of `predecessors_mask` takes O(E) where E is the number of edges.
// Total time complexity is O(n * 2^n + E). Since n <= 22, this is feasible.
//
// Space Complexity:
// We need O(2^n) for the DP table and O(n) for graph representation (in-degree, predecessors).
// Total space complexity is O(2^n).
//
//
// Precomputation of `predecessors_mask`:
// For each edge `u -> v`, we set the `u`-th bit in `predecessors_mask[v]`.
//
// DP state transition with iteration order:
// It is often easier to iterate through masks in increasing order of their size (popcount).
// Or, iterate through all masks `mask` from `0` to `(1 << n) - 1`.
// If `dp[mask]` is valid, try to extend it to `dp[mask | (1 << i)]` where `i` is not in `mask`.
//
// Let's refine the transition:
// For `mask` from `0` to `(1 << n) - 1`:
//   If `dp[mask]` is a valid profit (e.g., `dp[mask] != -1`):
//     For `i` from `0` to `n - 1`:
//       If node `i` is NOT in `mask` (i.e., `!((mask >> i) & 1)`):
//         Check if all predecessors of `i` are present in `mask`.
//         Condition: `(predecessors_mask[i] & (~mask)) == 0`
//         If this condition holds, node `i` can be the next node to be added to the topological order.
//         `next_mask = mask | (1 << i)`
//         `position = __builtin_popcount(next_mask)`
//         `profit_if_adding_i = dp[mask] + score[i] * position`
//         `dp[next_mask] = max(dp[next_mask], profit_if_adding_i)`
//
// Initialization:
// `dp` array of size `(1 << n)` initialized to a very small negative number (or -1 if we are careful with 0 profit).
// Let's use `LLONG_MIN` for safety.
// `dp[0] = 0`.
//
// Final Answer: `dp[(1 << n) - 1]`.

#include <vector>
#include <numeric>
#include <algorithm>
#include <climits>

class Solution {
public:
    long long maxProfit(int n, std::vector<std::vector<int>>& edges, std::vector<int>& score) {
        // Precompute predecessors mask for each node.
        // predecessors_mask[i] will be a bitmask where the j-th bit is set if j is a predecessor of i.
        std::vector<int> predecessors_mask(n, 0);
        for (const auto& edge : edges) {
            int u = edge[0];
            int v = edge[1];
            predecessors_mask[v] |= (1 << u); // Set the bit corresponding to u for node v
        }

        // DP table: dp[mask] will store the maximum profit for the subset of nodes represented by 'mask'.
        // Initialize with a very small value to indicate unreachability.
        // The size of the DP table is 2^n.
        std::vector<long long> dp(1 << n, LLONG_MIN);

        // Base case: An empty set of nodes has a profit of 0.
        dp[0] = 0;

        // Iterate through all possible subsets of nodes represented by masks.
        for (int mask = 0; mask < (1 << n); ++mask) {
            // If the current state (mask) is unreachable, skip it.
            if (dp[mask] == LLONG_MIN) {
                continue;
            }

            // Try to add each node 'i' that is not yet in the current mask.
            for (int i = 0; i < n; ++i) {
                // Check if node 'i' is NOT in the current mask.
                if (!((mask >> i) & 1)) {
                    // Check if all predecessors of node 'i' are already in the current mask.
                    // This means that there should be no predecessor of 'i' outside the current mask.
                    // `predecessors_mask[i] & (~mask)` checks for predecessors of 'i' that are NOT in 'mask'.
                    // If this result is 0, it means all predecessors are in 'mask'.
                    if ((predecessors_mask[i] & (~mask)) == 0) {
                        // If node 'i' can be the next node in the topological order for this subset:
                        int next_mask = mask | (1 << i); // Create the new mask by adding node 'i'.
                        // The position of node 'i' in the topological order of 'next_mask' is its 1-based index.
                        // This is equivalent to the number of set bits (nodes) in 'next_mask'.
                        int position = __builtin_popcount(next_mask);

                        // Calculate the profit if we add node 'i' at this position.
                        long long current_profit = dp[mask] + (long long)score[i] * position;

                        // Update the DP table for the next_mask if this path yields a higher profit.
                        dp[next_mask] = std::max(dp[next_mask], current_profit);
                    }
                }
            }
        }

        // The maximum profit for processing all nodes is stored in dp[(1 << n) - 1].
        return dp[(1 << n) - 1];
    }
};
```