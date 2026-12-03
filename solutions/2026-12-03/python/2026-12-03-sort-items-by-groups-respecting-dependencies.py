```python
# Problem: Sort Items by Groups Respecting Dependencies
# Link: https://leetcode.com/problems/sort-items-by-groups-respecting-dependencies/
#
# Approach:
# This problem can be solved using topological sorting. We need to sort both items within their groups and the groups themselves.
# This requires building two dependency graphs: one for items and one for groups.
#
# 1. Item Graph and Group Graph Construction:
#    - We create an `item_graph` to represent dependencies between items. If `item_a` must come before `item_b`, we add a directed edge from `item_a` to `item_b`.
#    - We create a `group_graph` to represent dependencies between groups. If an item in `group_a` must come before an item in `group_b`, and `group_a` is different from `group_b`, we add a directed edge from `group_a` to `group_b`.
#    - We also need to track the in-degrees for both item and group graphs to perform topological sort.
#    - Assign new group IDs to items with `group[i] == -1` to ensure they are treated as belonging to their own unique groups, simplifying the group graph logic.
#
# 2. Topological Sort Function:
#    - A helper function `topological_sort(graph, in_degree, nodes)` is implemented.
#    - It uses a breadth-first search (BFS) approach.
#    - A queue is initialized with nodes having an in-degree of 0.
#    - While the queue is not empty, we dequeue a node, add it to the sorted list, and decrement the in-degree of its neighbors.
#    - If a neighbor's in-degree becomes 0, it's enqueued.
#    - If the length of the sorted list is not equal to the number of nodes, it indicates a cycle, and an empty list is returned.
#
# 3. Main Sorting Logic:
#    - First, we perform topological sort on the `item_graph` for all `n` items. If this fails (returns empty list), no solution exists.
#    - Then, we perform topological sort on the `group_graph` for all `m` groups. If this fails, no solution exists.
#
# 4. Combining Sorted Items and Groups:
#    - We create a dictionary `sorted_items_by_group` to store the sorted items for each group.
#    - Iterate through the globally sorted items obtained from the item topological sort. For each item, add it to the corresponding group's list in `sorted_items_by_group`.
#    - Finally, iterate through the globally sorted groups obtained from the group topological sort. For each group, append the sorted items belonging to that group (from `sorted_items_by_group`) to the final result list.
#
# Time Complexity Analysis:
# - Building the item graph and its in-degrees: O(n + sum(len(beforeItems[i]))) which is O(n^2) in the worst case for `beforeItems`.
# - Building the group graph and its in-degrees: O(n) because each item contributes at most one edge between groups.
# - Topological sort for items: O(n + E_item), where E_item is the number of edges in the item graph, max O(n^2).
# - Topological sort for groups: O(m + E_group), where E_group is the number of edges in the group graph, max O(n).
# - Grouping sorted items: O(n).
# - Combining sorted groups and items: O(n).
# The dominant factor is building the item graph and its topological sort. Thus, the overall time complexity is O(n^2) in the worst case.
#
# Space Complexity Analysis:
# - Item graph: O(n + E_item), max O(n^2).
# - Item in-degrees: O(n).
# - Group graph: O(m + E_group), max O(n).
# - Group in-degrees: O(m).
# - Queue for BFS: O(n) in worst case.
# - `sorted_items_by_group`: O(n).
# - Final result list: O(n).
# The dominant factor is the item graph. Thus, the overall space complexity is O(n^2) in the worst case.
#
# Note: The constraints allow for n up to 3 * 10^4. An O(n^2) solution might be too slow. However, the total number of `beforeItems` edges across all items is bounded. If sum(len(beforeItems[i])) is considered, the time complexity is O(n + sum(len(beforeItems[i]))) and space is O(n + sum(len(beforeItems[i]))). Since sum(len(beforeItems[i])) <= n*(n-1), it can be O(n^2). LeetCode's test cases might have constraints on the total number of dependencies that make O(n^2) acceptable, or the effective number of edges is smaller.

import collections

class Solution:
    def sortItems(self, n: int, m: int, group: list[int], beforeItems: list[list[int]]) -> list[int]:

        # Helper function for topological sort
        # This function takes a graph (adjacency list), its in-degree map, and a list of nodes to sort.
        # It returns a topologically sorted list of nodes or an empty list if a cycle is detected.
        def topological_sort(graph, in_degree, nodes):
            queue = collections.deque([node for node in nodes if in_degree[node] == 0])
            sorted_list = []

            while queue:
                current_node = queue.popleft()
                sorted_list.append(current_node)

                if current_node in graph:
                    for neighbor in graph[current_node]:
                        in_degree[neighbor] -= 1
                        if in_degree[neighbor] == 0:
                            queue.append(neighbor)

            # If the length of the sorted list is not equal to the number of nodes, there's a cycle.
            return sorted_list if len(sorted_list) == len(nodes) else []

        # 1. Assign new group IDs to items belonging to no group (-1).
        # This simplifies the logic by ensuring every item belongs to a valid group.
        current_group_id = m
        for i in range(n):
            if group[i] == -1:
                group[i] = current_group_id
                current_group_id += 1
        
        # Update the total number of groups if new groups were created.
        num_groups = current_group_id

        # 2. Initialize data structures for item graph and group graph.
        # item_graph: Adjacency list representing item dependencies. item_graph[u] = [v1, v2, ...] means u must come before v1, v2, ...
        # item_in_degree: Dictionary storing the in-degree of each item.
        # group_graph: Adjacency list representing group dependencies. group_graph[g1] = [g2, g3, ...] means g1 must come before g2, g3, ...
        # group_in_degree: Dictionary storing the in-degree of each group.
        item_graph = collections.defaultdict(list)
        item_in_degree = collections.defaultdict(int)
        group_graph = collections.defaultdict(list)
        group_in_degree = collections.defaultdict(int)

        # Initialize all item and group in-degrees to 0. This is crucial for nodes with no incoming edges.
        for i in range(n):
            item_in_degree[i] = 0
        for i in range(num_groups):
            group_in_degree[i] = 0

        # 3. Build the item graph and group graph based on beforeItems.
        for i in range(n): # For each item `i`
            for prev_item in beforeItems[i]: # For each item `prev_item` that must come before `i`
                # Add dependency in item graph: prev_item -> i
                item_graph[prev_item].append(i)
                item_in_degree[i] += 1

                # Check if items belong to different groups to establish group dependency.
                if group[prev_item] != group[i]:
                    # Add dependency in group graph: group[prev_item] -> group[i]
                    # We only add an edge if it doesn't already exist to avoid duplicate processing and overcounting in-degrees.
                    if group[i] not in group_graph[group[prev_item]]:
                        group_graph[group[prev_item]].append(group[i])
                        group_in_degree[group[i]] += 1

        # 4. Perform topological sort on items.
        # We sort all `n` items. The `nodes` list is simply the range of item indices.
        sorted_items = topological_sort(item_graph, item_in_degree, list(range(n)))
        # If item sorting results in a cycle, return an empty list.
        if not sorted_items:
            return []

        # 5. Perform topological sort on groups.
        # We sort the `num_groups` groups. The `nodes` list is the range of group indices.
        sorted_groups = topological_sort(group_graph, group_in_degree, list(range(num_groups)))
        # If group sorting results in a cycle, return an empty list.
        if not sorted_groups:
            return []

        # 6. Organize sorted items by their groups.
        # `sorted_items_by_group` will map each group ID to a list of items belonging to that group,
        # in the order determined by the item topological sort.
        sorted_items_by_group = collections.defaultdict(list)
        for item in sorted_items:
            sorted_items_by_group[group[item]].append(item)

        # 7. Combine the sorted groups and their sorted items.
        # Iterate through the topologically sorted groups. For each group, append its sorted items
        # to the final result list.
        final_sorted_list = []
        for g_id in sorted_groups:
            final_sorted_list.extend(sorted_items_by_group[g_id])

        return final_sorted_list

```