```cpp
/*
Problem Summary:
Given a list of pairs [start, end], find an arrangement of these pairs such that the end of one pair matches the start of the next.
Link: https://leetcode.com/problems/valid-arrangement-of-pairs/

Approach:
This problem can be modeled as finding an Eulerian path or circuit in a directed graph.
Each pair [u, v] represents a directed edge from u to v.
We need to find a traversal that visits every edge exactly once.
An Eulerian path exists if at most one vertex has (out-degree - in-degree) = 1, and at most one vertex has (in-degree - out-degree) = 1, and all other vertices have in-degree == out-degree.
An Eulerian circuit exists if all vertices have in-degree == out-degree.
Since the problem guarantees a valid arrangement exists, we know we'll have either an Eulerian path or an Eulerian circuit.

We can use Hierholzer's algorithm to find the Eulerian path/circuit.
1. Build the adjacency list representation of the graph where each key is a starting node and the value is a list of its outgoing edges (ending nodes). To handle multiple edges from the same node efficiently, we'll use a map where the value is a multiset or a similar structure that allows efficient removal. Using `std::unordered_map<int, std::list<int>>` and removing elements from the list is efficient.
2. Calculate the in-degree and out-degree for each node. This will help us determine the starting node for our traversal.
   - If there's a node with `out-degree - in-degree == 1`, that's our starting node for an Eulerian path.
   - If all nodes have `in-degree == out-degree`, we can start from any node that has outgoing edges (an Eulerian circuit). The problem statement implies that `starti != endi`, so any starting node from the input pairs will work. We can pick the `starti` of the first pair as a default.
3. Use a DFS-like approach (stack-based iterative DFS is often preferred for this to avoid deep recursion) to traverse the graph.
   - Maintain a `stack` of current path nodes.
   - While the current node has outgoing edges:
     - Pick the next available neighbor.
     - Push the current node onto a `result_stack`.
     - Remove the edge from the adjacency list.
     - Move to the neighbor.
   - If the current node has no outgoing edges, pop it from the `stack` and add it to the `path` (which will be reversed later).
4. After the traversal, reverse the `path` to get the correct order of nodes.
5. Convert the sequence of nodes into the required arrangement of pairs.

Example Walkthrough:
pairs = [[5,1],[4,5],[11,9],[9,4]]

Graph representation:
11 -> 9
9 -> 4
4 -> 5
5 -> 1

In-degrees and Out-degrees:
Node | In | Out
-----|----|----
11   | 0  | 1
9    | 1  | 1
4    | 1  | 1
5    | 1  | 1
1    | 1  | 0

Out-degree - In-degree:
11: 1 - 0 = 1
9: 1 - 1 = 0
4: 1 - 1 = 0
5: 1 - 1 = 0
1: 0 - 1 = -1

Node 11 has out-degree - in-degree = 1. So, we start DFS from 11.

DFS Traversal (using iterative approach with a stack):
`stack` = [11]
`path` = []
`adj`: { 11: [9], 9: [4], 4: [5], 5: [1] }

1. `curr = 11`. Neighbors of 11: [9]. Pick 9.
   Push 11 to `result_stack`. `result_stack` = [11]
   Remove edge 11->9. `adj`: { 11: [], 9: [4], 4: [5], 5: [1] }
   `curr = 9`.

2. `curr = 9`. Neighbors of 9: [4]. Pick 4.
   Push 9 to `result_stack`. `result_stack` = [11, 9]
   Remove edge 9->4. `adj`: { 11: [], 9: [], 4: [5], 5: [1] }
   `curr = 4`.

3. `curr = 4`. Neighbors of 4: [5]. Pick 5.
   Push 4 to `result_stack`. `result_stack` = [11, 9, 4]
   Remove edge 4->5. `adj`: { 11: [], 9: [], 4: [], 5: [1] }
   `curr = 5`.

4. `curr = 5`. Neighbors of 5: [1]. Pick 1.
   Push 5 to `result_stack`. `result_stack` = [11, 9, 4, 5]
   Remove edge 5->1. `adj`: { 11: [], 9: [], 4: [], 5: [] }
   `curr = 1`.

5. `curr = 1`. No neighbors. Pop 1 from `stack`. Add 1 to `path`.
   `path` = [1]
   `stack` = [11, 9, 4, 5] (if we were using a DFS stack, but here we are using result_stack as implicitly popped elements)

   Let's refine the iterative DFS:
   Use a `stack` for the current path being explored.
   Use `path` (a vector) to store the final Eulerian path nodes in reverse order.

   `stack` = [start_node] (e.g., 11)
   `path` = []
   `adj`: { 11: [9], 9: [4], 4: [5], 5: [1] }

   While `stack` is not empty:
     `curr = stack.back()`
     If `adj[curr]` is not empty:
       `next_node = adj[curr].back()`
       `adj[curr].pop_back()` // Remove the edge
       `stack.push_back(next_node)` // Move to the next node
     Else:
       // No more outgoing edges from `curr`
       `path.push_back(curr)` // Add `curr` to the final path
       `stack.pop_back()` // Backtrack

   Initial `stack` = [11]
   Loop 1: `curr = 11`. `adj[11]` = [9]. `next_node = 9`. Pop 9 from `adj[11]`. `adj[11]` = []. `stack` = [11, 9].
   Loop 2: `curr = 9`. `adj[9]` = [4]. `next_node = 4`. Pop 4 from `adj[9]`. `adj[9]` = []. `stack` = [11, 9, 4].
   Loop 3: `curr = 4`. `adj[4]` = [5]. `next_node = 5`. Pop 5 from `adj[4]`. `adj[4]` = []. `stack` = [11, 9, 4, 5].
   Loop 4: `curr = 5`. `adj[5]` = [1]. `next_node = 1`. Pop 1 from `adj[5]`. `adj[5]` = []. `stack` = [11, 9, 4, 5, 1].
   Loop 5: `curr = 1`. `adj[1]` is empty. `path` = [1]. `stack` = [11, 9, 4, 5].
   Loop 6: `curr = 5`. `adj[5]` is empty. `path` = [1, 5]. `stack` = [11, 9, 4].
   Loop 7: `curr = 4`. `adj[4]` is empty. `path` = [1, 5, 4]. `stack` = [11, 9].
   Loop 8: `curr = 9`. `adj[9]` is empty. `path` = [1, 5, 4, 9]. `stack` = [11].
   Loop 9: `curr = 11`. `adj[11]` is empty. `path` = [1, 5, 4, 9, 11]. `stack` = [].

   Stack is empty. `path` = [1, 5, 4, 9, 11].
   Reverse `path`: [11, 9, 4, 5, 1].

   Now, construct the result pairs:
   [11, 9], [9, 4], [4, 5], [5, 1]. This matches the example output.

   Data Structures:
   - `std::unordered_map<int, std::list<int>> adj`: To store graph adjacency lists. Using `std::list` for O(1) removal from the back.
   - `std::unordered_map<int, int> in_degree`, `std::unordered_map<int, int> out_degree`: To store degrees.
   - `std::vector<int> stack`: For iterative DFS.
   - `std::vector<int> path`: To store the Eulerian path nodes in reverse order.

   Determining the start node:
   Iterate through all pairs to populate `adj`, `in_degree`, `out_degree`.
   Find a potential start node:
   - Initialize `start_node` to `pairs[0][0]` (default for Eulerian circuit).
   - Iterate through `out_degree` map. If `out_degree[node] - in_degree[node] == 1`, then `start_node = node`. Break.

   Constructing the final result:
   Iterate through the reversed `path` (e.g., `p[0], p[1], ..., p[k]`).
   The pairs will be `[p[0], p[1]], [p[1], p[2]], ..., [p[k-1], p[k]]`.

Time Complexity:
- Building the graph and calculating degrees: O(N), where N is the number of pairs. Each pair is processed once to add edges and update degrees. Map/unordered_map operations are amortized O(1).
- Finding the start node: O(V), where V is the number of unique nodes. In the worst case, V can be 2N.
- Hierholzer's algorithm (DFS traversal): O(E), where E is the number of edges. Since each pair is an edge, E = N. Each edge is visited and removed exactly once.
- Reversing the path: O(N).
- Constructing the result pairs: O(N).

Overall Time Complexity: O(N).

Space Complexity:
- Adjacency list (`adj`): O(N) as it stores all edges.
- In-degree and Out-degree maps: O(V), where V is the number of unique nodes (at most 2N).
- DFS stack and `path` vector: O(N) in the worst case (for a path that visits all nodes).

Overall Space Complexity: O(N).

Edge Cases and Considerations:
- Large integer values for `starti` and `endi`: `int` might not be sufficient. `long long` or `std::map` might be better if values exceed `int` limits. The problem statement says `0 <= starti, endi <= 10^9`, so `int` is fine for values, but `std::unordered_map` might use more memory for large hash values. `std::map` would be `O(log V)` for lookups. Given the constraints and the typical LeetCode environment, `std::unordered_map` with `int` keys should be acceptable unless hash collisions become a major issue or memory is extremely tight. Let's stick with `std::unordered_map` for performance.
- `starti != endi`: This simplifies things as we don't have self-loops, but it doesn't fundamentally change the Eulerian path approach.
- The guarantee that a valid arrangement exists simplifies finding the start node. We don't need to validate if an Eulerian path/circuit is even possible.

Implementation Details:
- Use `std::unordered_map<int, std::list<int>>` for the adjacency list. `std::list` allows efficient `pop_back()` which is useful for Hierholzer's.
- When retrieving neighbors from `adj.at(curr)`, we should be careful if `curr` is not in the map. However, if `curr` is in the `stack`, it must have been a key in `adj` at some point.
- The `path` vector will store the sequence of nodes in reverse.
- The final result is constructed by pairing adjacent nodes in the reversed `path`.
*/

#include <vector>
#include <unordered_map>
#include <list>
#include <algorithm>

class Solution {
public:
    std::vector<std::vector<int>> validArrangement(std::vector<std::vector<int>>& pairs) {
        // Adjacency list: maps a starting node to a list of its destination nodes.
        // Using std::list for efficient O(1) removal from the back (pop_back).
        std::unordered_map<int, std::list<int>> adj;
        // Maps to store in-degrees and out-degrees of each node.
        std::unordered_map<int, int> in_degree;
        std::unordered_map<int, int> out_degree;

        // Build the graph and calculate degrees.
        for (const auto& pair : pairs) {
            int u = pair[0];
            int v = pair[1];
            adj[u].push_back(v);
            out_degree[u]++;
            in_degree[v]++;
            // Ensure all nodes involved are initialized in degree maps,
            // even if they have 0 in or out degree initially from this loop.
            // This is to prevent issues when calculating degree differences later.
            if (in_degree.find(u) == in_degree.end()) in_degree[u] = 0;
            if (out_degree.find(v) == out_degree.end()) out_degree[v] = 0;
        }

        // Determine the starting node for the Eulerian path.
        // In an Eulerian path, at most one node has (out-degree - in-degree) = 1.
        // If all nodes have (out-degree - in-degree) = 0, it's an Eulerian circuit,
        // and we can start from any node with outgoing edges.
        int start_node = pairs[0][0]; // Default start node if it's a circuit.
        for (auto const& [node, out_deg] : out_degree) {
            if (out_deg - in_degree[node] == 1) {
                start_node = node;
                break; // Found the unique start node for an Eulerian path.
            }
        }

        // Hierholzer's algorithm implementation using an iterative DFS.
        // 'stack' stores the current path being explored.
        // 'path' stores the Eulerian path nodes in reverse order.
        std::vector<int> stack;
        std::vector<int> path;
        stack.push_back(start_node);

        while (!stack.empty()) {
            int current_node = stack.back();

            // If the current node has outgoing edges:
            if (adj.count(current_node) && !adj[current_node].empty()) {
                // Get the next destination node.
                int next_node = adj[current_node].back();
                // Remove the edge from the adjacency list (effectively "traversing" it).
                adj[current_node].pop_back();
                // Push the next node onto the stack to explore further.
                stack.push_back(next_node);
            } else {
                // If the current node has no more outgoing edges, it means we've finished exploring
                // all paths from this node. Add it to our final path and backtrack.
                path.push_back(current_node);
                stack.pop_back();
            }
        }

        // The 'path' vector contains the Eulerian path nodes in reverse order.
        // Reverse it to get the correct sequence.
        std::reverse(path.begin(), path.end());

        // Construct the final arrangement of pairs from the Eulerian path.
        std::vector<std::vector<int>> result;
        for (size_t i = 0; i < path.size() - 1; ++i) {
            result.push_back({path[i], path[i+1]});
        }

        return result;
    }
};
```