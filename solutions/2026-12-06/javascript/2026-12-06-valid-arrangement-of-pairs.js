/**
 * @fileoverview LeetCode problem: Valid Arrangement of Pairs.
 * Finds a valid arrangement of pairs such that the end of one pair matches the start of the next.
 * Problem Link: https://leetcode.com/problems/valid-arrangement-of-pairs/
 *
 * Approach:
 * This problem can be modeled as finding an Eulerian path in a directed graph.
 * Each pair [start, end] represents a directed edge from 'start' to 'end'.
 * A valid arrangement of pairs corresponds to an Eulerian path that traverses every edge exactly once.
 *
 * We can use Hierholzer's algorithm or a similar DFS-based approach to find the Eulerian path.
 *
 * Steps:
 * 1. Build the graph: Represent the connections using an adjacency list. For each pair [u, v], add an edge from u to v.
 *    We also need to track the in-degree and out-degree of each node to identify the start of the Eulerian path.
 *    A node with out-degree = in-degree + 1 is the potential start node for an Eulerian path.
 *    If all nodes have out-degree == in-degree, any node can be a start node (Eulerian circuit).
 *    Since the problem guarantees a valid arrangement exists, there will be at most one node with out-degree = in-degree + 1.
 *
 * 2. Find the starting node:
 *    Iterate through all unique start nodes. Calculate their in-degrees and out-degrees.
 *    The node with out-degree = in-degree + 1 is our starting node. If all nodes have equal in-degrees and out-degrees,
 *    we can pick any node that has outgoing edges as the start.
 *
 * 3. Perform DFS to find the Eulerian path:
 *    Start a DFS from the identified starting node.
 *    When visiting a node 'u', iterate through its outgoing edges (neighbors 'v').
 *    For each edge (u, v), remove it from the adjacency list (to ensure it's visited only once) and recursively call DFS on 'v'.
 *    After visiting all neighbors of 'u' and returning from recursive calls, add 'u' to the result path.
 *    The result path will be in reverse order, so we reverse it at the end.
 *
 * Time Complexity:
 * Building the graph: O(N), where N is the number of pairs. We iterate through each pair once.
 * Calculating degrees: O(N).
 * Finding the start node: O(V), where V is the number of unique nodes. In the worst case, V can be up to 2N.
 * DFS traversal: O(N + E), where N is the number of edges (pairs) and E is the number of vertices (unique numbers).
 * In this problem, E = N. So, the DFS is O(N).
 * Reversing the result: O(N).
 * Overall: O(N).
 *
 * Space Complexity:
 * Adjacency list: O(N + V) to store the graph. In the worst case, V can be up to 2N, so O(N).
 * In-degree/Out-degree maps: O(V) to store degrees. O(N).
 * Recursion stack for DFS: O(N) in the worst case (a long chain of pairs).
 * Result list: O(N) to store the arrangement.
 * Overall: O(N).
 */

/**
 * @param {number[][]} pairs
 * @return {number[][]}
 */
var validArrangement = function(pairs) {
    // Map to store adjacency list: startNode -> [endNode1, endNode2, ...]
    const adj = new Map();
    // Map to store out-degrees: startNode -> count
    const outDegree = new Map();
    // Map to store in-degrees: endNode -> count
    const inDegree = new Map();
    // Set to keep track of all unique nodes
    const nodes = new Set();

    // 1. Build the graph and calculate degrees
    for (const [start, end] of pairs) {
        // Add to adjacency list
        if (!adj.has(start)) {
            adj.set(start, []);
        }
        adj.get(start).push(end);

        // Update degrees
        outDegree.set(start, (outDegree.get(start) || 0) + 1);
        inDegree.set(end, (inDegree.get(end) || 0) + 1);

        // Add nodes to the set
        nodes.add(start);
        nodes.add(end);
    }

    // 2. Find the starting node for the Eulerian path
    let startNode = -1; // Initialize with a sentinel value

    // Iterate through all unique start nodes to find the one with out-degree = in-degree + 1
    // If such a node exists, it's the start. Otherwise, any node with outgoing edges can be the start.
    for (const node of nodes) {
        const outD = outDegree.get(node) || 0;
        const inD = inDegree.get(node) || 0;

        if (outD === inD + 1) {
            startNode = node;
            break; // Found the unique start node for an Eulerian path
        }
    }

    // If no node has out-degree = in-degree + 1, it means it's an Eulerian circuit.
    // In this case, we can pick any node that has outgoing edges as the start.
    // The problem guarantees a valid arrangement exists, so 'startNode' will be assigned.
    if (startNode === -1) {
        // Pick the first node from the pairs that has outgoing edges as the start.
        // Since adj is populated from pairs, the first key in adj will have outgoing edges.
        startNode = pairs[0][0];
    }

    // 3. Perform DFS to find the Eulerian path (Hierholzer's algorithm variation)
    const resultPath = []; // Stores the arrangement in reverse order
    const stack = [startNode]; // DFS stack

    // DFS function
    const dfs = (currentNode) => {
        // While the current node has outgoing edges
        while (adj.has(currentNode) && adj.get(currentNode).length > 0) {
            // Get the next neighbor (and remove the edge)
            const nextNode = adj.get(currentNode).pop();
            // Recursively call DFS on the next node
            dfs(nextNode);
        }
        // After visiting all reachable nodes from currentNode, add currentNode to the result path.
        // This builds the path in reverse order.
        resultPath.push(currentNode);
    };

    // Initiate DFS from the start node
    dfs(startNode);

    // The resultPath is in reverse order, so reverse it.
    resultPath.reverse();

    // Convert the sequence of nodes back into pairs
    const finalArrangement = [];
    for (let i = 0; i < resultPath.length - 1; i++) {
        finalArrangement.push([resultPath[i], resultPath[i + 1]]);
    }

    return finalArrangement;
};
```