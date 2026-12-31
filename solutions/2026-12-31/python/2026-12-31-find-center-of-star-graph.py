```python
# Problem: Find Center of Star Graph
# Summary: Given the edges of a star graph, identify and return the central node.
# Link: https://leetcode.com/problems/find-center-of-star-graph/
#
# Approach:
# A star graph has a unique center node that is connected to all other n-1 nodes.
# This means the center node will appear in every single edge.
# Therefore, we only need to examine the first two edges provided. The node that
# appears in both of these edges must be the center node. Since the problem
# guarantees a valid star graph, this approach is sufficient.
#
# Time Complexity: O(1) - We only examine a constant number of edges (the first two).
# Space Complexity: O(1) - We use a constant amount of extra space.

class Solution:
    def findCenter(self, edges: list[list[int]]) -> int:
        # The first edge connects two nodes.
        # Let these nodes be u1 and v1 from the first edge: edges[0] = [u1, v1]
        u1 = edges[0][0]
        v1 = edges[0][1]

        # The second edge connects two nodes.
        # Let these nodes be u2 and v2 from the second edge: edges[1] = [u2, v2]
        u2 = edges[1][0]
        v2 = edges[1][1]

        # In a star graph, the center node is common to all edges.
        # Therefore, the center node must be present in both the first and second edges.
        # We check which node from the first edge (u1 or v1) is also present in the second edge.

        # If u1 is present in the second edge (i.e., u1 == u2 or u1 == v2), then u1 is the center.
        if u1 == u2 or u1 == v2:
            return u1
        # Otherwise, v1 must be present in the second edge, making v1 the center.
        # This is guaranteed because the input represents a valid star graph.
        else:
            return v1

# Example Usage (for testing purposes, not part of the LeetCode submission)
# sol = Solution()
# print(sol.findCenter([[1,2],[2,3],[4,2]]))  # Output: 2
# print(sol.findCenter([[1,2],[5,1],[1,3],[1,4]])) # Output: 1
```