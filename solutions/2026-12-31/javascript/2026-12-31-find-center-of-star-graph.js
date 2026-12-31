// Problem Summary: Given edges of a star graph, find the central node.
// Link: https://leetcode.com/problems/find-center-of-star-graph/
// Approach: In a star graph, the center node is connected to every other node. This means the center node will appear in every edge. Therefore, we only need to look at the first two edges provided. The node that is common to both of these edges must be the center.
// Time Complexity: O(1) - We only examine the first two edges, which is a constant number of operations.
// Space Complexity: O(1) - We use a constant amount of extra space to store the nodes from the first two edges.
/**
 * @param {number[][]} edges
 * @return {number}
 */
var findCenter = function(edges) {
    // Get the first edge.
    const edge1 = edges[0];
    // Get the second edge.
    const edge2 = edges[1];

    // The center node must be present in both edges.
    // Check if the first node of edge1 is present in edge2.
    if (edge1[0] === edge2[0] || edge1[0] === edge2[1]) {
        // If it is, then edge1[0] is the center.
        return edge1[0];
    } else {
        // Otherwise, the second node of edge1 must be the center,
        // as it must be present in edge2 (since it's a star graph).
        return edge1[1];
    }
};
```