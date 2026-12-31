// Problem: Find Center of Star Graph
// Link: https://leetcode.com/problems/find-center-of-star-graph/
//
// Approach:
// A star graph has a single center node connected to all other n-1 nodes.
// This means the center node will be present in *every* edge.
// Therefore, we only need to look at the first two edges given.
// The node that appears in both of these edges must be the center node.
// Since the problem guarantees a valid star graph, this logic is sufficient.
//
// Time Complexity: O(1) - We only inspect a constant number of edges (the first two).
// Space Complexity: O(1) - We use a constant amount of extra space.
class Solution {
    public int findCenter(int[][] edges) {
        // The center node of a star graph is connected to every other node.
        // This implies that the center node will be present in every edge.
        // We can find the center by looking at any two edges.
        // The node that is common to both of these edges must be the center.

        // Get the first edge.
        int[] edge1 = edges[0];
        // Get the second edge.
        int[] edge2 = edges[1];

        // Check if the first node of the first edge is present in the second edge.
        // If it is, then edge1[0] is the center.
        if (edge1[0] == edge2[0] || edge1[0] == edge2[1]) {
            return edge1[0];
        } else {
            // Otherwise, the second node of the first edge must be the center.
            // This is because the problem guarantees a valid star graph,
            // so one of the nodes from the first edge *must* be the center.
            return edge1[1];
        }
    }
}
