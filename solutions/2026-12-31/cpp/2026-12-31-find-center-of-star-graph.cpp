```cpp
/*
Problem Summary: Find the center node in a star graph given its edges.
A star graph has one central node connected to all other nodes.

Link: https://leetcode.com/problems/find-center-of-star-graph/

Approach:
In a star graph, the center node is the only node that appears in every edge.
We can find the center by observing the first two edges provided.
The center node must be present in both of these edges.
Therefore, we can simply check which node from the first edge is also present in the second edge.

Time Complexity: O(1) - We only need to look at the first two edges, which is a constant number of operations regardless of the input size.
Space Complexity: O(1) - We use a constant amount of extra space to store variables.
*/
#include <vector>
#include <iostream>

class Solution {
public:
    int findCenter(std::vector<std::vector<int>>& edges) {
        // A star graph has a central node connected to all other nodes.
        // This means the center node will appear in every edge.
        // We only need to examine the first two edges to find the center.
        // The node that is common to both the first and second edge must be the center.

        // Let the first edge be [u1, v1]
        int u1 = edges[0][0];
        int v1 = edges[0][1];

        // Let the second edge be [u2, v2]
        int u2 = edges[1][0];
        int v2 = edges[1][1];

        // Check if u1 is present in the second edge. If it is, then u1 is the center.
        if (u1 == u2 || u1 == v2) {
            return u1;
        }
        // If u1 is not the center, then v1 must be the center (since the given edges represent a valid star graph).
        // This implies v1 must be equal to either u2 or v2.
        else {
            return v1;
        }
    }
};

// Example usage (optional, for testing purposes)
/*
int main() {
    Solution sol;

    // Example 1
    std::vector<std::vector<int>> edges1 = {{1, 2}, {2, 3}, {4, 2}};
    std::cout << "Center of graph 1: " << sol.findCenter(edges1) << std::endl; // Output: 2

    // Example 2
    std::vector<std::vector<int>> edges2 = {{1, 2}, {5, 1}, {1, 3}, {1, 4}};
    std::cout << "Center of graph 2: " << sol.findCenter(edges2) << std::endl; // Output: 1

    return 0;
}
*/
```