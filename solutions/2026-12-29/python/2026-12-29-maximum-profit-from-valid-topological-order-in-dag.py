```python
# Problem: Maximum Profit from Valid Topological Order in DAG
# Link: https://leetcode.com/problems/maximum-profit-from-valid-topological-order-in-dag/
# Approach:
# This problem asks for the maximum profit from a valid topological order.
# The profit is calculated as the sum of (score[node] * position).
# Since n is small (up to 22), we can use dynamic programming with bitmasking.
#
# The state of our DP can be represented by (mask), where mask is a bitmask
# indicating which nodes have already been included in the topological order.
# dp[mask] will store the maximum profit achievable using the nodes represented by the set bits in 'mask'.
#
# To transition from dp[mask] to dp[mask | (1 << i)], we need to consider adding node 'i'
# to the current topological order. Node 'i' can only be added if all its prerequisites
# (nodes 'j' such that there's an edge j -> i) are already included in 'mask'.
#
# The position of node 'i' when added will be (number of set bits in mask) + 1.
#
# We need to pre-process the graph to efficiently check for prerequisites.
# We can use an adjacency list to store the graph and an array `in_degree` to store the
# number of incoming edges for each node.
# For the DP approach, it's more efficient to know the *prerequisites* of a node,
# i.e., for a node 'i', which nodes must come *before* it.
# We can build an adjacency list `prerequisites` where `prerequisites[i]` is a list
# of nodes 'j' such that there's an edge j -> i.
#
# The base case is dp[0] = 0 (no nodes processed, no profit).
#
# For each mask, iterate through all nodes 'i'. If node 'i' has not been processed yet
# (i.e., the i-th bit is not set in mask) AND all prerequisites of 'i' are present in 'mask',
# then we can potentially add 'i' to the topological order.
#
# The position of node 'i' when it's added will be `bin(mask).count('1') + 1`.
# The profit gained by adding node 'i' is `score[i] * position`.
#
# The new mask will be `mask | (1 << i)`.
# The DP transition will be:
# `dp[mask | (1 << i)] = max(dp[mask | (1 << i)], dp[mask] + score[i] * (bin(mask).count('1') + 1))`
#
# We need to iterate through masks from 0 to (1 << n) - 1.
#
# For each mask, iterate through all nodes i from 0 to n-1.
# Check if node i is already included in the mask. If not:
#   Check if all prerequisites of node i are present in the mask.
#   If yes, then this node i is a candidate to be the *next* node in the topological order.
#   Calculate the profit by adding node i and update dp[mask | (1 << i)].
#
# The final answer will be dp[(1 << n) - 1], which represents the maximum profit
# when all nodes have been processed.
#
# Time Complexity: O(n * 2^n). We have 2^n possible masks. For each mask, we iterate through n nodes.
# Inside the loop, checking prerequisites takes O(degree of node) which is at most O(n).
# So, overall O(n^2 * 2^n) if we check prerequisites naively.
# To optimize prerequisite checking: for each node 'i', we can precompute a bitmask
# `prereq_mask[i]` where the j-th bit is set if node 'j' is a prerequisite of node 'i'.
# Then, the condition `all prerequisites of 'i' are present in 'mask'` becomes `(prereq_mask[i] & mask) == prereq_mask[i]`.
# This check is O(1).
# Thus, the refined time complexity is O(n * 2^n).
#
# Space Complexity: O(2^n) for the DP table. O(n + E) for storing the graph and prerequisite masks,
# where E is the number of edges. Since E <= n*(n-1)/2, this is O(n^2).
# Total space complexity is O(n^2 + 2^n). Given n <= 22, 2^n dominates.

import sys

class Solution:
    def maximumProfit(self, n: int, edges: list[list[int]], score: list[int]) -> int:
        # Adjacency list to store prerequisites for each node.
        # prereqs[i] will store a bitmask representing nodes that must come before node i.
        prereqs_mask = [0] * n

        # Build the prerequisite masks from the edges.
        for u, v in edges:
            # If there's an edge u -> v, then u is a prerequisite for v.
            # Set the u-th bit in the prerequisite mask for v.
            prereqs_mask[v] |= (1 << u)

        # dp[mask] will store the maximum profit achievable using the nodes represented by the set bits in 'mask'.
        # Initialize with a very small number to represent unreachable states.
        # dp state size is 2^n.
        dp = [-1] * (1 << n)

        # Base case: If no nodes are processed (mask is 0), the profit is 0.
        dp[0] = 0

        # Iterate through all possible masks from 0 to (1 << n) - 1.
        # A mask represents a subset of nodes already included in a valid topological order.
        for mask in range(1 << n):
            # If the current DP state is unreachable, skip it.
            if dp[mask] == -1:
                continue

            # Determine the position for the next node to be added.
            # This is 1-based position, so it's (number of set bits in mask) + 1.
            position = bin(mask).count('1') + 1

            # Try to add each node 'i' that is not yet in the current mask.
            for i in range(n):
                # Check if node 'i' is NOT already in the current mask.
                if not (mask & (1 << i)):
                    # Check if all prerequisites for node 'i' are present in the current mask.
                    # The condition (prereqs_mask[i] & mask) == prereqs_mask[i] checks if all bits set in
                    # prereqs_mask[i] are also set in 'mask'.
                    if (prereqs_mask[i] & mask) == prereqs_mask[i]:
                        # If node 'i' can be the next node in the topological order:
                        # Calculate the new mask by including node 'i'.
                        next_mask = mask | (1 << i)
                        # Calculate the profit gained by adding node 'i'.
                        current_profit = score[i] * position
                        # Update the DP table:
                        # We want to maximize the profit, so we take the maximum of the
                        # current value at dp[next_mask] and the profit obtained by reaching
                        # next_mask through the current path (dp[mask] + current_profit).
                        dp[next_mask] = max(dp[next_mask], dp[mask] + current_profit)

        # The final answer is the maximum profit when all nodes are processed.
        # This corresponds to the mask where all bits are set: (1 << n) - 1.
        return dp[(1 << n) - 1]

```