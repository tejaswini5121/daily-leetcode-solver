```java
import java.util.*;

class Solution {
    /*
     * Problem: Sort Items by Groups Respecting Dependencies
     * Link: https://leetcode.com/problems/sort-items-by-groups-respecting-dependencies/
     *
     * Approach:
     * This problem can be broken down into two levels of topological sorting:
     * 1. Sort items within each group.
     * 2. Sort the groups themselves.
     *
     * We can use Kahn's algorithm (BFS-based topological sort) for both levels.
     *
     * High-Level Steps:
     * 1. Assign a unique group ID to items that belong to no group (-1).
     * 2. Build two adjacency lists and in-degree maps:
     *    - `itemGraph`: Represents dependencies between items.
     *    - `groupGraph`: Represents dependencies between groups.
     * 3. Perform topological sort on items within each group.
     * 4. Perform topological sort on groups.
     * 5. Combine the sorted items based on the sorted group order.
     *
     * Detailed Steps:
     *
     * Part 1: Data Structures and Initialization
     * - `assignedGroup`: An array to store the new group ID for each item. If `group[i]` is -1, assign a new unique group ID starting from `m`.
     * - `itemGraph`: An adjacency list where `itemGraph[i]` stores items that depend on item `i`.
     * - `itemInDegree`: An array where `itemInDegree[i]` stores the number of items that must come before item `i`.
     * - `groupGraph`: An adjacency list where `groupGraph[g]` stores groups that depend on group `g`.
     * - `groupInDegree`: An array where `groupInDegree[g]` stores the number of groups that must come before group `g`.
     * - `groupToItems`: A map where keys are group IDs and values are lists of items belonging to that group.
     *
     * Part 2: Building Graphs and In-degrees
     * - Iterate through `group` array:
     *   - If `group[i]` is -1, assign a new group ID from `m` and increment `m`.
     *   - Add item `i` to the `groupToItems` list for its assigned group.
     * - Iterate through `beforeItems` array:
     *   - For each item `i` and its prerequisites `beforeItems[i]`:
     *     - For each `pre` in `beforeItems[i]`:
     *       - Add an edge from `pre` to `i` in `itemGraph`.
     *       - Increment `itemInDegree[i]`.
     *       - If `assignedGroup[pre]` is different from `assignedGroup[i]`:
     *         - Add an edge from `assignedGroup[pre]` to `assignedGroup[i]` in `groupGraph`.
     *         - Increment `groupInDegree[assignedGroup[i]]`.
     *
     * Part 3: Topological Sort Function
     * - Create a generic `topologicalSort` function that takes an adjacency list (`graph`), in-degree array (`inDegree`), and the number of nodes (`n`) as input.
     * - This function will return a sorted list of nodes or an empty list if a cycle is detected.
     *   - Initialize a queue with all nodes having an in-degree of 0.
     *   - While the queue is not empty:
     *     - Dequeue a node `u`.
     *     - Add `u` to the result list.
     *     - For each neighbor `v` of `u`:
     *       - Decrement `inDegree[v]`.
     *       - If `inDegree[v]` becomes 0, enqueue `v`.
     *   - If the size of the result list is not equal to `n`, it means a cycle exists, return an empty list.
     *   - Otherwise, return the result list.
     *
     * Part 4: Performing Topological Sorts
     * - Call `topologicalSort` for items: `sortedItems = topologicalSort(itemGraph, itemInDegree, n)`
     * - Call `topologicalSort` for groups: `sortedGroups = topologicalSort(groupGraph, groupInDegree, m)`
     * - If either `sortedItems` or `sortedGroups` is empty, return an empty list (cycle detected).
     *
     * Part 5: Combining Results
     * - Initialize `result` list.
     * - Create a map `groupSortedItems` to store the topologically sorted items for each group.
     * - For each group `g` from 0 to `m-1`:
     *   - Get the list of items for group `g` from `groupToItems.get(g)`.
     *   - If the list is not empty, perform a topological sort on these items using their dependencies (but only considering dependencies within the same group).
     *     - Create `intraGroupItemGraph` and `intraGroupItemInDegree` for items within group `g`.
     *     - Populate these structures by iterating through `groupToItems.get(g)` and checking `itemGraph` and `itemInDegree`.
     *     - Call `topologicalSort` on these `intraGroupItemGraph` and `intraGroupItemInDegree`.
     *     - Store the result in `groupSortedItems.put(g, sortedIntraGroupItems)`.
     * - Iterate through `sortedGroups`:
     *   - For each sorted group `g`:
     *     - Get the `sortedIntraGroupItems` from `groupSortedItems.get(g)`.
     *     - If `sortedIntraGroupItems` is not null and not empty, add all its elements to the `result` list.
     *
     * - Finally, return the `result` list.
     *
     * Time Complexity:
     * - Building graphs: O(N + E), where N is the number of items and E is the total number of `beforeItems` dependencies.
     * - Topological sort for items: O(N + E).
     * - Topological sort for groups: O(M + G), where M is the number of groups and G is the number of group dependencies.
     * - Sorting items within each group: In the worst case, an item might be in a large group. If K is the size of the largest group and E_k is the number of intra-group dependencies for that group, it's O(K + E_k). Summing over all groups, this part is also bounded by O(N + E).
     * - Combining results: O(N).
     * - Overall: O(N + E + M + G). Since G is at most M^2 and E is at most N^2, and M <= N, this is effectively O(N^2) in the worst case due to potential dense group dependencies, but generally O(N+E) is a good estimate if the graph is sparse.
     *
     * Space Complexity:
     * - Adjacency lists and in-degree arrays: O(N + E) for items, O(M + G) for groups.
     * - `groupToItems` map: O(N).
     * - Result lists: O(N).
     * - Overall: O(N + E + M + G), effectively O(N^2) in worst case for dense graphs, or O(N+E) for sparse graphs.
     */
    public int[] sortItems(int n, int m, int[] group, int[][] beforeItems) {
        // 1. Assign new group IDs to items with group -1
        int currentGroup = m;
        int[] assignedGroup = new int[n];
        for (int i = 0; i < n; i++) {
            if (group[i] == -1) {
                assignedGroup[i] = currentGroup++;
            } else {
                assignedGroup[i] = group[i];
            }
        }
        // Total number of groups, including newly assigned ones
        int totalGroups = currentGroup;

        // 2. Build graphs and in-degrees
        // itemGraph: dependency between items
        // itemInDegree: in-degree for items
        List<List<Integer>> itemGraph = new ArrayList<>(n);
        int[] itemInDegree = new int[n];
        for (int i = 0; i < n; i++) {
            itemGraph.add(new ArrayList<>());
        }

        // groupGraph: dependency between groups
        // groupInDegree: in-degree for groups
        List<List<Integer>> groupGraph = new ArrayList<>(totalGroups);
        int[] groupInDegree = new int[totalGroups];
        for (int i = 0; i < totalGroups; i++) {
            groupGraph.add(new ArrayList<>());
        }

        // Map to store items belonging to each group
        Map<Integer, List<Integer>> groupToItems = new HashMap<>();
        for (int i = 0; i < n; i++) {
            groupToItems.computeIfAbsent(assignedGroup[i], k -> new ArrayList<>()).add(i);
        }

        // Populate graphs and in-degrees based on beforeItems
        for (int i = 0; i < n; i++) {
            for (int pre : beforeItems[i]) {
                // Add item dependency: pre -> i
                itemGraph.get(pre).add(i);
                itemInDegree[i]++;

                // Add group dependency if items are in different groups: group[pre] -> group[i]
                if (assignedGroup[pre] != assignedGroup[i]) {
                    groupGraph.get(assignedGroup[pre]).add(assignedGroup[i]);
                    groupInDegree[assignedGroup[i]]++;
                }
            }
        }

        // 3. Perform topological sort on items
        List<Integer> sortedItems = topologicalSort(itemGraph, itemInDegree, n);
        if (sortedItems.isEmpty()) {
            return new int[]{}; // Cycle detected in item dependencies
        }

        // 4. Perform topological sort on groups
        List<Integer> sortedGroups = topologicalSort(groupGraph, groupInDegree, totalGroups);
        if (sortedGroups.isEmpty()) {
            return new int[]{}; // Cycle detected in group dependencies
        }

        // 5. Combine results: Sort items within each group and then order groups
        Map<Integer, List<Integer>> sortedItemsInGroups = new HashMap<>();
        for (int groupId : groupToItems.keySet()) {
            List<Integer> itemsInThisGroup = groupToItems.get(groupId);
            if (itemsInThisGroup.isEmpty()) {
                sortedItemsInGroups.put(groupId, new ArrayList<>());
                continue;
            }

            // Build intra-group item graph and in-degrees for the current group
            List<List<Integer>> intraGroupItemGraph = new ArrayList<>(itemsInThisGroup.size());
            Map<Integer, Integer> itemToIndexMap = new HashMap<>(); // Map item value to its index in itemsInThisGroup
            int[] intraGroupItemInDegree = new int[itemsInThisGroup.size()];

            for (int i = 0; i < itemsInThisGroup.size(); i++) {
                intraGroupItemGraph.add(new ArrayList<>());
                itemToIndexMap.put(itemsInThisGroup.get(i), i);
            }

            // Populate intra-group graph using dependencies from the global itemGraph
            for (int i = 0; i < itemsInThisGroup.size(); i++) {
                int currentItem = itemsInThisGroup.get(i);
                for (int neighborItem : itemGraph.get(currentItem)) {
                    // Check if the neighbor is also in the same group
                    if (assignedGroup[neighborItem] == groupId) {
                        int neighborIndex = itemToIndexMap.get(neighborItem);
                        intraGroupItemGraph.get(i).add(neighborIndex);
                        intraGroupItemInDegree[neighborIndex]++;
                    }
                }
            }
            
            // Perform topological sort for items within this group
            List<Integer> sortedGroupItems = topologicalSort(intraGroupItemGraph, intraGroupItemInDegree, itemsInThisGroup.size());
            if (sortedGroupItems.isEmpty()) {
                return new int[]{}; // Cycle within a group
            }
            
            // Store the sorted items by their original values
            List<Integer> actualSortedItems = new ArrayList<>();
            for(int index : sortedGroupItems) {
                actualSortedItems.add(itemsInThisGroup.get(index));
            }
            sortedItemsInGroups.put(groupId, actualSortedItems);
        }

        // Construct the final result by iterating through sorted groups
        List<Integer> finalResult = new ArrayList<>();
        for (int groupId : sortedGroups) {
            List<Integer> groupItems = sortedItemsInGroups.get(groupId);
            if (groupItems != null) {
                finalResult.addAll(groupItems);
            }
        }

        // Convert List<Integer> to int[]
        int[] resultArr = new int[finalResult.size()];
        for (int i = 0; i < finalResult.size(); i++) {
            resultArr[i] = finalResult.get(i);
        }
        return resultArr;
    }

    /**
     * Performs topological sort using Kahn's algorithm (BFS).
     *
     * @param graph The adjacency list representing dependencies.
     * @param inDegree The array storing the in-degree of each node.
     * @param n The number of nodes.
     * @return A topologically sorted list of nodes, or an empty list if a cycle is detected.
     */
    private List<Integer> topologicalSort(List<List<Integer>> graph, int[] inDegree, int n) {
        List<Integer> sortedOrder = new ArrayList<>();
        Queue<Integer> queue = new LinkedList<>();

        // Initialize queue with all nodes having an in-degree of 0
        for (int i = 0; i < n; i++) {
            if (inDegree[i] == 0) {
                queue.offer(i);
            }
        }

        while (!queue.isEmpty()) {
            int u = queue.poll();
            sortedOrder.add(u);

            // For each neighbor v of u, decrease its in-degree
            for (int v : graph.get(u)) {
                inDegree[v]--;
                // If in-degree of v becomes 0, add it to the queue
                if (inDegree[v] == 0) {
                    queue.offer(v);
                }
            }
        }

        // If the sorted order does not contain all nodes, a cycle exists
        if (sortedOrder.size() != n) {
            return new ArrayList<>(); // Cycle detected
        }
        return sortedOrder;
    }
}
```