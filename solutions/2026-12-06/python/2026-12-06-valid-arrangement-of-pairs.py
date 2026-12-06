```python
# Summary: Find a valid arrangement of pairs where the end of one pair matches the start of the next.
# Link: https://leetcode.com/problems/valid-arrangement-of-pairs/
#
# Approach:
# This problem can be modeled as finding an Eulerian path or circuit in a directed graph.
# Each unique number in the pairs represents a node in the graph.
# A pair [starti, endi] represents a directed edge from node 'starti' to node 'endi'.
#
# We need to find a path that visits every edge exactly once.
#
# 1. Graph Representation:
#    - We'll use a dictionary (adjacency list) to store the graph. `graph[u]` will be a list of all nodes `v` such that there's an edge `u -> v`.
#    - We also need to track the in-degree and out-degree of each node. This is crucial for identifying the starting node of the Eulerian path.
#
# 2. Eulerian Path Conditions:
#    - For a directed graph to have an Eulerian path, at most one vertex can have an out-degree one greater than its in-degree (this is the start node), and at most one vertex can have an in-degree one greater than its out-degree (this is the end node). All other vertices must have equal in-degrees and out-degrees.
#    - Since the problem guarantees a valid arrangement exists, we'll always satisfy these conditions.
#
# 3. Finding the Start Node:
#    - We iterate through all unique numbers (nodes) present in the pairs.
#    - We calculate the out-degree and in-degree for each number.
#    - The start node for our Eulerian path will be the one where `out_degree[node] - in_degree[node] == 1`.
#    - If no such node exists (i.e., all nodes have equal in-degrees and out-degrees), it means we have an Eulerian circuit, and we can start from any node that has outgoing edges. We'll pick the first number from the first pair as a default start if no specific start node is found.
#
# 4. Hierholzer's Algorithm for Eulerian Path/Circuit:
#    - We use a stack-based approach (simulating DFS) to find the Eulerian path.
#    - Start DFS from the identified `start_node`.
#    - When traversing from node `u` to node `v`:
#        - Pop `v` from `graph[u]`.
#        - Recursively call DFS on `v`.
#    - Once we've explored all paths from a node `u`, add `u` to the result list.
#    - The result list will be in reverse order of the path, so we'll reverse it at the end.
#
# 5. Result Construction:
#    - The DFS traversal gives us the nodes in the order they are visited in the Eulerian path.
#    - Since each edge represents a pair `[start, end]`, and we have the sequence of nodes `n1, n2, n3, ...`, the arrangement of pairs will be `[n1, n2], [n2, n3], [n3, n4], ...`.
#
# Time Complexity:
# - Building the graph and calculating degrees: O(N), where N is the number of pairs. Each pair is processed once.
# - Finding the start node: O(U), where U is the number of unique nodes. In the worst case, U can be up to 2N.
# - Hierholzer's algorithm (DFS): O(N) because each edge (pair) is traversed and processed exactly once.
# - Reversing the result: O(N).
# Total: O(N)
#
# Space Complexity:
# - Adjacency list (graph): O(N) because it stores all edges.
# - In-degree and Out-degree dictionaries: O(U), where U is the number of unique nodes, up to O(N).
# - Stack for DFS: O(N) in the worst case (a long path).
# - Result list: O(N).
# Total: O(N)

import collections

class Solution:
    def validArrangement(self, pairs: list[list[int]]) -> list[list[int]]:
        # 1. Graph Representation and Degree Calculation
        graph = collections.defaultdict(list)  # Adjacency list: node -> list of neighbors
        in_degree = collections.defaultdict(int)
        out_degree = collections.defaultdict(int)
        all_nodes = set() # To keep track of all unique numbers encountered

        for start, end in pairs:
            graph[start].append(end)
            out_degree[start] += 1
            in_degree[end] += 1
            all_nodes.add(start)
            all_nodes.add(end)

        # 2. Find the Starting Node for the Eulerian Path
        start_node = -1
        # The starting node for an Eulerian path has out_degree = in_degree + 1.
        # If all nodes have out_degree = in_degree, it's an Eulerian circuit,
        # and we can start from any node with outgoing edges.
        for node in all_nodes:
            if out_degree[node] - in_degree[node] == 1:
                start_node = node
                break

        # If no specific start node found (Eulerian circuit), pick any node that has outgoing edges.
        # The problem guarantees a valid arrangement, so at least one node must have outgoing edges.
        if start_node == -1:
            start_node = pairs[0][0]

        # 3. Hierholzer's Algorithm (DFS-based) to find the Eulerian Path
        path = [] # Stores the sequence of nodes in the Eulerian path (in reverse order initially)
        stack = [start_node] # Stack for DFS traversal

        while stack:
            u = stack[-1] # Peek at the current node

            # If the current node 'u' has outgoing edges
            if graph[u]:
                v = graph[u].pop() # Take one outgoing edge (u -> v)
                stack.append(v)     # Push the neighbor 'v' onto the stack
            else:
                # If 'u' has no more outgoing edges, it means we've explored all paths from 'u'.
                # Pop 'u' from the stack and add it to our path.
                path.append(stack.pop())

        # 4. Construct the Resulting Arrangement of Pairs
        # The 'path' list contains the nodes in reverse order of the Eulerian path.
        # We need to reverse it and then form pairs.
        # For a path [n1, n2, n3, ...], the pairs are [n1, n2], [n2, n3], ...
        result = []
        for i in range(len(path) - 1):
            result.append([path[len(path) - 1 - i - 1], path[len(path) - 1 - i]])

        return result

```