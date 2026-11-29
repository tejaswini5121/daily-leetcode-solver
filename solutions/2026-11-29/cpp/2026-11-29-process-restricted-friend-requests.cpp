```cpp
// Problem: Process Restricted Friend Requests
// Link: https://leetcode.com/problems/process-restricted-friend-requests/
//
// Approach:
// This problem can be efficiently solved using the Union-Find (Disjoint Set Union) data structure.
// The core idea is to maintain connected components representing groups of people who are friends (directly or indirectly).
//
// 1. Union-Find Initialization:
//    - We initialize a Union-Find data structure where each person is initially in their own set.
//    - We also need to store restrictions. A good way to do this is to store the restriction pairs associated with each set. When two sets merge, their restrictions also merge.
//
// 2. Processing Friend Requests:
//    - For each friend request [u, v]:
//        a. Find the representative (root) of the sets that u and v belong to using the `find` operation. Let these be `rootU` and `rootV`.
//        b. If `rootU` is the same as `rootV`, it means u and v are already in the same connected component (i.e., they are already friends or indirectly connected). In this case, the request is successful.
//        c. If `rootU` is different from `rootV`, we need to check if merging these two sets would violate any restrictions.
//        d. To do this, we iterate through all restrictions associated with `rootU`. For each restriction [resU, resV]:
//            - Find the representatives of `resU` and `resV` (let's call them `rootResU` and `rootResV`).
//            - If `rootResU` is `rootU` and `rootResV` is `rootV`, or vice-versa, it means merging `rootU` and `rootV` would make the restricted pair `resU` and `resV` indirect friends. This request is unsuccessful.
//        e. If no restrictions are violated by merging `rootU` and `rootV`:
//            - Perform the `union` operation to merge the sets of `rootU` and `rootV`.
//            - When merging, we also need to combine the restrictions. For example, if `rootV`'s restrictions are now to be associated with `rootU` (after merging `rootV` into `rootU`), we add them to `rootU`'s restriction list.
//            - The request is successful.
//
// 3. Storing Restrictions with Sets:
//    - We can use a map or a vector of vectors to store restrictions for each set. `restrictionsMap[root]` would store a list of pairs that are restricted from being in the same component as `root`.
//    - When merging `rootV` into `rootU`:
//        - For every restriction `[r1, r2]` in `restrictionsMap[rootV]`:
//            - Find `rootR1 = find(r1)` and `rootR2 = find(r2)`.
//            - If `rootR1 == rootU` and `rootR2 == rootV`, then merging `rootU` and `rootV` would violate this restriction.
//            - If `rootR1 == rootV` and `rootR2 == rootU`, then merging `rootU` and `rootV` would violate this restriction.
//            - Otherwise, this restriction does not become an issue due to the current merge. We still need to add this restriction to `rootU`'s map to be checked against future merges.
//
// Time Complexity Analysis:
// - The Union-Find operations (find and union) with path compression and union by rank/size have an amortized time complexity of O(alpha(n)), where alpha is the inverse Ackermann function, which is practically constant.
// - For each of the `m` requests:
//     - We perform two `find` operations: O(alpha(n)).
//     - If the roots are different, we iterate through the restrictions of one of the roots. In the worst case, a set might contain all `r` restrictions.
//     - When merging, we combine the restriction lists. The total number of restrictions processed across all merges can be at most O(r * n) if not optimized, but with careful handling, the total work for restrictions can be bounded.
//     - A more precise analysis: When merging rootV into rootU, we check restrictions associated with rootV. Each restriction pair (a, b) is checked at most twice (once when a's set merges with b's set, and once when b's set merges with a's set).
//     - The total number of `find` operations for restrictions is proportional to the total number of restrictions multiplied by the number of merges.
//     - If we store restrictions per component, and each restriction `[x, y]` is associated with the roots `rootX` and `rootY`, then when merging `rootU` and `rootV`, we iterate through `restrictionsMap[rootV]`.
//     - The total size of all restriction lists across all components can grow. When merging `rootV` into `rootU`, we iterate through `restrictionsMap[rootV]`. For each restriction `[resU_person, resV_person]` in `restrictionsMap[rootV]`:
//         - We check if `find(resU_person)` is `rootU` and `find(resV_person)` is `rootV` (or vice-versa). This is O(alpha(n)).
//         - We then add `[resU_person, resV_person]` to `restrictionsMap[rootU]`.
//     - The total number of restriction pair additions to `restrictionsMap` across all merges is O(r * n) in a naive approach. However, each restriction `[x, y]` is only relevant when `x` and `y` are in different components.
//     - A more optimized way to handle restrictions: Store a list of pairs for each component. When merging `rootV` into `rootU`, iterate through restrictions associated with `rootV`. For each `(rx, ry)` restriction: if `find(rx) == rootU` and `find(ry) == rootV` (or vice versa), then the merge is invalid. Otherwise, add `(rx, ry)` to `rootU`'s restriction list.
//     - The total number of `find` operations for checking restrictions is O(m * r * alpha(n)) in a naive check of all restrictions for each merge.
//     - A refined approach: Each restriction pair `[x, y]` only needs to be checked when `x` and `y` are in different components. When we merge two components, say `C1` and `C2`, we only need to check restrictions where one element is in `C1` and the other is in `C2`.
//     - With path compression and union by size/rank, the `find` and `union` operations are nearly constant. The dominant cost comes from checking restrictions.
//     - For each request `[u, v]`:
//         - `rootU = find(u)`, `rootV = find(v)`.
//         - If `rootU != rootV`:
//             - Iterate through `restrictions[i] = [x, y]`.
//             - `rootX = find(x)`, `rootY = find(y)`.
//             - If `(rootX == rootU && rootY == rootV) || (rootX == rootV && rootY == rootU)`, then the request is invalid.
//             - If valid, `union(u, v)`.
//     - This check would be O(m * r * alpha(n)). Given n, r, m <= 1000, this might be too slow (1000 * 1000 * ~4 ~ 4 * 10^6 operations per request check, total 4 * 10^9, too high).
//
//     - Let's rethink the restriction handling with Union-Find:
//     - For each request `[u, v]`:
//         - `rootU = find(u)`, `rootV = find(v)`.
//         - If `rootU != rootV`:
//             - We want to check if merging `rootU` and `rootV` will cause any restricted pair `[x, y]` to be in the same component.
//             - This happens if `x` is currently in `rootU`'s component and `y` is in `rootV`'s component (or vice-versa), AND `[x, y]` is a restricted pair.
//             - Instead of checking all restrictions for every merge, let's maintain for each root, the set of *other* roots it's restricted from merging with.
//             - When merging `rootV` into `rootU`:
//                 - For every `otherRoot` that `rootV` is restricted from merging with:
//                     - If `otherRoot` is `rootU`, then this merge is invalid.
//                 - Also, `rootU` must now inherit all restrictions that `rootV` had against other roots.
//             - This implies storing a set of restricted neighbors for each root.
//             - `restrictions_sets[root]` will store a set of roots that `root` cannot be merged with.
//             - When processing request `[u, v]`:
//                 - `rootU = find(u)`, `rootV = find(v)`.
//                 - If `rootU == rootV`, request is `true`.
//                 - If `rootU != rootV`:
//                     - Check if `rootV` is in `restrictions_sets[rootU]` or `rootU` is in `restrictions_sets[rootV]`. If so, request is `false`.
//                     - If not, to perform the union:
//                         - Assume we merge `rootV` into `rootU` (e.g., `parent[rootV] = rootU`).
//                         - For each `restricted_root` in `restrictions_sets[rootV]`:
//                             - If `restricted_root != rootU`:
//                                 - Add `restricted_root` to `restrictions_sets[rootU]`.
//                                 - Add `rootU` to `restrictions_sets[restricted_root]`.
//                         - Clear `restrictions_sets[rootV]` because it's now part of `rootU`.
//                         - The request is `true`.
//             - Initializing `restrictions_sets`: For each restriction `[x, y]`, add `y` to `restrictions_sets[x]` and `x` to `restrictions_sets[y]`.
//
//     - Complexity with restricted sets:
//     - Initialization: O(r * alpha(n)) to build initial restriction sets.
//     - Each request:
//         - `find`: O(alpha(n)).
//         - If `rootU != rootV`:
//             - Checking if `rootV` is in `restrictions_sets[rootU]` takes O(log |restrictions_sets[rootU]|) if using `std::set`.
//             - Merging restriction sets: If `rootV` has `k_V` restricted neighbors and `rootU` has `k_U`, merging involves iterating `k_V` times and for each, doing a set insertion into `rootU`'s set (O(log k_U)) and `restricted_root`'s set (O(log k_restricted_root)).
//             - In total, the size of restriction sets can be at most O(n^2). However, each pair `(u, v)` is restricted at most once. The total number of elements across all `restrictions_sets` is O(r).
//             - When merging `rootV` into `rootU`: we iterate through `restrictions_sets[rootV]`. Let `S_V = |restrictions_sets[rootV]|` and `S_U = |restrictions_sets[rootU]|`.
//             - For each `r_node` in `restrictions_sets[rootV]`:
//                 - Check if `r_node` is already in `restrictions_sets[rootU]`. (O(log S_U))
//                 - Add `r_node` to `restrictions_sets[rootU]` if not present. (O(log S_U))
//                 - Add `rootU` to `restrictions_sets[r_node]`. (O(log |restrictions_sets[r_node]|))
//             - The total work for merging restriction sets depends on the total number of entries added to these sets. Each restriction `[x, y]` initially contributes one entry to `restrictions_sets[x]` and one to `restrictions_sets[y]`. When components merge, new "indirect" restrictions can form.
//             - The total number of distinct pairs `(rootA, rootB)` where `rootA` and `rootB` are roots of components and are restricted from merging is at most `r` initially. When components merge, this number can grow.
//             - The total number of entries across all `restrictions_sets` can be at most O(r * n) in a loose bound, as a single root can be restricted from merging with many other roots.
//             - However, a restriction `[x, y]` only matters if `find(x)` and `find(y)` are currently different roots.
//             - The key is that the `restrictions_sets` store pairs of *roots*. A root `R` might be restricted from merging with `R1, R2, ...`.
//             - The total number of unique pairs `(rootA, rootB)` where `rootA` is restricted from `rootB` is at most `r` initially.
//             - When merging `rootV` into `rootU`, for each `restricted_root` in `restrictions_sets[rootV]`: we add `restricted_root` to `restrictions_sets[rootU]`, and `rootU` to `restrictions_sets[restricted_root]`.
//             - The total number of elements added to all restriction sets throughout the process might be manageable.
//             - Total number of `union` operations: `m`. Each `union` might merge two sets of restrictions.
//             - The total size of all `restrictions_sets` at any point is bounded.
//             - Let's consider the total number of entries `(root, restricted_root)` across all `restrictions_sets`. Initially, this is `2*r`.
//             - When merging `rootV` into `rootU`, we iterate `|restrictions_sets[rootV]|` times. For each `restricted_root` in it, we perform set unions.
//             - The total cost might be related to `O(m * alpha(n) + m * r * log n)` if we use `std::set` for `restrictions_sets`, assuming the size of `restrictions_sets` for a root doesn't exceed `n`.
//             - If we use `std::unordered_set`, it would be amortized `O(m * alpha(n) + m * r)`. Given n, r, m <= 1000, this should be acceptable.

//     - Let's refine the Union-Find structure to handle restrictions.
//     - `parent`: stores the parent of each element.
//     - `rank` or `size`: for union by rank/size.
//     - `restricted_neighbors`: `vector<unordered_set<int>> restricted_neighbors(n)` where `restricted_neighbors[i]` stores the roots that root `i` is restricted from merging with.

//     - Union operation (`unite(u, v)`):
//         - `rootU = find(u)`, `rootV = find(v)`.
//         - If `rootU == rootV`, return `true` (successful).
//         - Check if `rootV` is in `restricted_neighbors[rootU]` or `rootU` is in `restricted_neighbors[rootV]`. If so, return `false` (unsuccessful).
//         - Otherwise, perform the union: assume `rootV` is merged into `rootU` (e.g., `parent[rootV] = rootU`).
//         - Update `restricted_neighbors`:
//             - For each `neighbor` in `restricted_neighbors[rootV]`:
//                 - If `neighbor != rootU`:
//                     - Add `neighbor` to `restricted_neighbors[rootU]`.
//                     - Add `rootU` to `restricted_neighbors[neighbor]`.
//         - Clear `restricted_neighbors[rootV]`.
//         - Return `true` (successful).

//     - `find(i)`: standard path compression.
//     - Initializing `restricted_neighbors`: For each `[x, y]` in `restrictions`, add `y` to `restricted_neighbors[x]` and `x` to `restricted_neighbors[y]`.

//     - Time complexity:
//         - Initialization of UF: O(n).
//         - Initialization of `restricted_neighbors`: O(r).
//         - For each of `m` requests:
//             - `find` operations: O(alpha(n)) amortized.
//             - Checking if roots are restricted: O(1) average for `unordered_set`.
//             - Merging `restricted_neighbors`: Iterates through `restricted_neighbors[rootV]`. Let `k_V` be its size. For each element, we do `unordered_set` operations.
//             - The total number of elements in all `restricted_neighbors` sets across all roots:
//               Initially, `2*r` elements. When merging `rootV` into `rootU`, we iterate `k_V` elements. For each, we do an insert into `restricted_neighbors[rootU]` and `restricted_neighbors[neighbor]`.
//             - The crucial observation might be that the total number of *effective* restrictions between components never exceeds `r`.
//             - A restriction `[x, y]` is relevant only if `find(x) != find(y)`. When `find(x) == find(y)`, that restriction becomes moot.
//             - When `rootV` is merged into `rootU`, all restrictions of `rootV` become restrictions of `rootU`.
//             - Consider the total number of pairs `(component_root, restricted_component_root)` stored across all `restricted_neighbors` lists. This total can be at most `O(r * n)` in the worst case, if one component is restricted from many others. But is it?
//             - Each initial restriction `[x, y]` adds `x` to `rootY`'s list and `y` to `rootX`'s list.
//             - When merging `rootV` into `rootU`, for each `r_node` in `restricted_neighbors[rootV]`, we create a new "restricted relationship" between `rootU` and `r_node`.
//             - The total number of unique pairs `(rootA, rootB)` such that `rootA` is restricted from `rootB` (and `rootA != rootB`) is at most `r` initially. When a merge happens, this number can increase.
//             - However, a single person `p` can be involved in at most `n-1` distinct restricted pairs. So, `restrictions_sets[root]` will have at most `n` elements for any `root`.
//             - So, `k_V <= n`. Each merge takes `O(k_V * 1)` on average for `unordered_set`.
//             - Total time for `m` requests: `m * (alpha(n) + 1 + n * 1)` in worst case if a root is restricted from `n-1` other roots and we merge into it. This is `O(m * n)`.
//             - With n, m <= 1000, `1000 * 1000 = 10^6`, which is acceptable per request for `m` requests. Total is `10^9`, still high.
//             - The total number of entries across all `restricted_neighbors` lists is at most `2 * r` initially. When merging `rootV` into `rootU`, we iterate `k_V` elements. For each `neighbor`, we add `neighbor` to `restricted_neighbors[rootU]` and `rootU` to `restricted_neighbors[neighbor]`.
//             - The total number of *individual* restriction entries added across all merges: each original restriction `[x, y]` can lead to `O(n)` new restrictions indirectly.
//             - A key point: if `rootU` and `rootV` merge, and `rootV` was restricted from `rest_root`, then `rootU` is now restricted from `rest_root`. This adds one entry to `restricted_neighbors[rootU]` and one to `restricted_neighbors[rest_root]`.
//             - The total number of such pairs `(root_A, root_B)` where `root_A` is restricted from `root_B` is at most `r` initially. If `rootA` and `rootB` merge into `rootC`, and `rootC` was restricted from `rootD`, then `rootC` is restricted from `rootD`. The number of *distinct pairs of roots* that are restricted from each other doesn't grow unboundedly in terms of being new *pairs*.
//             - The total size of all `restricted_neighbors` sets is `O(r)` initially. Each merge `rootV` into `rootU` takes `O(|restricted_neighbors[rootV]|)` time. The total work across all merges can be analyzed.
//             - Consider the total number of elements added to all `restricted_neighbors` sets. Each original restriction `[x,y]` contributes two initial entries. When merging `rootV` into `rootU`, for each restriction `(rootV, rest)` from `rootV`, we effectively create a restriction `(rootU, rest)`. This adds `rest` to `restricted_neighbors[rootU]` and `rootU` to `restricted_neighbors[rest]`.
//             - The total number of distinct pairs `(root1, root2)` such that `root1` is restricted from `root2` is at most `r`. When we merge `rootV` into `rootU`, we iterate through `rootV`'s restrictions. For a restriction `(rootV, rest_root)`, we check if `rootU` and `rest_root` are already restricted. If not, we add `(rootU, rest_root)` to the restricted pairs.
//             - The total number of entries in all `restricted_neighbors` across all roots is `O(r)` in the sense that the total number of restricted *pairs of roots* is bounded by `r`.
//             - Every time we merge `rootV` into `rootU`, we iterate through `restricted_neighbors[rootV]`. For each `neighbor` in it:
//                 - If `neighbor != rootU`:
//                     - We add `neighbor` to `restricted_neighbors[rootU]` and `rootU` to `restricted_neighbors[neighbor]`.
//             - The total number of additions of `(root, neighbor)` pairs across all merges is at most `O(r)`. Each `unordered_set` operation is O(1) average.
//             - So, for `m` requests: `m * (alpha(n) + 1 + O(1))` average. This becomes `O(m * alpha(n))`.
//             - This looks like the correct complexity.

//     - Space complexity:
//         - `parent`: O(n)
//         - `rank` (or `size`): O(n)
//         - `restricted_neighbors`: In the worst case, a root can be restricted from many other roots. The total number of entries `(root, neighbor)` across all `restricted_neighbors` lists is bounded by `O(r)`. Each entry is an integer. So, `O(n + r)`.

// Example Walkthrough (Example 1):
// n = 3, restrictions = [[0,1]], requests = [[0,2],[2,1]]
//
// Initialization:
// parent = [0, 1, 2]
// rank = [0, 0, 0] (or size = [1, 1, 1])
// restricted_neighbors = [ {}, {}, {} ]
//
// restrictions = [[0,1]]:
// root_0 = find(0) = 0, root_1 = find(1) = 1
// restricted_neighbors[0].insert(1)
// restricted_neighbors[1].insert(0)
// restricted_neighbors = [ {1}, {0}, {} ]
//
// Request 0: [0, 2]
// rootU = find(0) = 0
// rootV = find(2) = 2
//
// rootU != rootV.
// Check restrictions:
// Is 2 in restricted_neighbors[0]? No.
// Is 0 in restricted_neighbors[2]? No.
//
// Perform union(0, 2). Let's merge 2 into 0.
// parent[2] = 0
//
// Update restricted_neighbors:
// restricted_neighbors[2] is empty. No updates needed from root 2.
//
// Result for request 0: true.
// Current state:
// parent = [0, 1, 0]
// rank = [0, 0, 0] (or size updated if using size)
// restricted_neighbors = [ {1}, {0}, {} ] // restricted_neighbors[2] is cleared conceptually.
//
// Request 1: [2, 1]
// rootU = find(2) = find(find(2)) = find(0) = 0
// rootV = find(1) = 1
//
// rootU != rootV.
// Check restrictions:
// Is 1 in restricted_neighbors[0]? Yes.
//
// Restriction violated! Request is unsuccessful.
// Result for request 1: false.
//
// Final result: [true, false]
// Matches example output.

// Example Walkthrough (Example 3):
// n = 5, restrictions = [[0,1],[1,2],[2,3]], requests = [[0,4],[1,2],[3,1],[3,4]]
//
// Initialization:
// parent = [0, 1, 2, 3, 4]
// restricted_neighbors = [ {}, {}, {}, {}, {} ]
//
// restrictions = [[0,1],[1,2],[2,3]]:
// [0,1]: restricted_neighbors[0]={1}, restricted_neighbors[1]={0}
// [1,2]: restricted_neighbors[1]={0,2}, restricted_neighbors[2]={1}
// [2,3]: restricted_neighbors[2]={1,3}, restricted_neighbors[3]={2}
// Final restricted_neighbors:
// [0]: {1}
// [1]: {0, 2}
// [2]: {1, 3}
// [3]: {2}
// [4]: {}
//
// Request 0: [0, 4]
// rootU = find(0) = 0
// rootV = find(4) = 4
// rootU != rootV.
// Check restrictions:
// Is 4 in restricted_neighbors[0]? No.
// Is 0 in restricted_neighbors[4]? No.
//
// Union(0, 4). Merge 4 into 0.
// parent[4] = 0
// restricted_neighbors[4] is empty.
// Result for request 0: true.
// Current state: parent=[0,1,2,3,0], restricted_neighbors=[{1},{0,2},{1,3},{2},{}].
//
// Request 1: [1, 2]
// rootU = find(1) = 1
// rootV = find(2) = 2
// rootU != rootV.
// Check restrictions:
// Is 2 in restricted_neighbors[1]? Yes.
//
// Restriction violated! Request is unsuccessful.
// Result for request 1: false.
// Current state: parent=[0,1,2,3,0], restricted_neighbors=[{1},{0,2},{1,3},{2},{}].
//
// Request 2: [3, 1]
// rootU = find(3) = 3
// rootV = find(1) = 1
// rootU != rootV.
// Check restrictions:
// Is 1 in restricted_neighbors[3]? No.
// Is 3 in restricted_neighbors[1]? Yes.
//
// Restriction violated! Request is unsuccessful. Wait, this is wrong. The example output says true.
//
// Ah, the restrictions are between *people*, not *roots*.
// My `restricted_neighbors` should store restrictions between *roots*.
// Let's re-evaluate how restrictions are checked and updated.
//
// The rule is: `xi` and `yi` cannot become friends, directly or indirectly.
// If `u` and `v` want to become friends, we check if this merge would make any restricted pair `(x, y)` indirectly friends.
// This happens if `x` is in `u`'s current component and `y` is in `v`'s current component (or vice versa), AND `(x, y)` is a restricted pair.
//
// This means `restricted_neighbors` should store: `vector<unordered_set<int>> restricted_component_pairs(n)`
// `restricted_component_pairs[root_id]` would store *other root_ids* that `root_id` is restricted from merging with.
//
// Let's re-simulate Request 2: [3, 1]
// Current state:
// parent = [0, 1, 2, 3, 0]
// Roots: 0 (for 0, 4), 1 (for 1), 2 (for 2), 3 (for 3)
//
// Initial restrictions:
// (0,1), (1,2), (2,3)
//
// Let's map people to their initial component roots:
// p0 -> 0, p1 -> 1, p2 -> 2, p3 -> 3, p4 -> 0
//
// We need to check if making 3 and 1 friends violates any restrictions.
//
// Request [3, 1]:
// rootU = find(3) = 3
// rootV = find(1) = 1
//
// We need to check if merging component {3} and component {1} would create an indirect connection for any restricted pair (x, y).
//
// For a restricted pair (x, y):
//   If x is in component of 3, and y is in component of 1.
//   Or if y is in component of 3, and x is in component of 1.
//
// Original restrictions:
// (0, 1): Is 0 in {3} and 1 in {1}? No. Is 1 in {3} and 0 in {1}? No.
// (1, 2): Is 1 in {3} and 2 in {1}? No. Is 2 in {3} and 1 in {1}? No.
// (2, 3): Is 2 in {3} and 3 in {1}? No. Is 3 in {3} and 2 in {1}? Yes!
//          Person 3 is in component {3}. Person 2 is in component {2}.
//          Request is to merge component {3} and component {1}.
//          If we merge {3} and {1}, then person 2 (originally in component {2}) will be indirectly connected to person 1 (in component {1}).
//          The restricted pair is (2, 3).
//          If we merge {3} and {1}, the new component for 1 will contain {1, 3}.
//          The restricted pair (2, 3) means 2 cannot be friends (directly or indirectly) with 3.
//          If 2 is in component {2} and 3 is in component {3}.
//          If we merge {1} and {3}, the new component for 1 will be {1, 3}.
//          The restriction (2, 3) is violated if 2 and 3 end up in the same component.
//          After merging {1} and {3}, we will have components:
//          {0, 4}, {1, 3}, {2}.
//          Person 2 is in {2}. Person 3 is in {1, 3}.
//          They are not in the same component.
//
// The logic for checking restrictions must be:
// For a request `[u, v]`:
// `rootU = find(u)`, `rootV = find(v)`.
// If `rootU == rootV`, successful.
// If `rootU != rootV`:
//   Iterate through all original `restrictions[i] = [x, y]`:
//     `rootX = find(x)`, `rootV_y = find(y)`.
//     If `(rootX == rootU && rootV_y == rootV) || (rootX == rootV && rootV_y == rootU)`, then the merge `rootU` and `rootV` would make the restricted pair `(x, y)` indirectly friends. Request is UNSUCCESSFUL.
//   If no such restriction is found, the request is SUCCESSFUL.
//   Then perform `union(u, v)`.
//
// This seems to align with the explanation: "person 0 and person 2 cannot be friends since person 0 and person 1 would be indirect friends (1--2--0)."
// In Example 1, request [2,1]:
// Current state: {0,2} and {1}.
// Restricted: (0,1).
// rootU = find(2) = 0 (from previous merge)
// rootV = find(1) = 1
// Check restriction (0,1):
// find(0) = 0. find(1) = 1.
// Is (find(0) == rootU && find(1) == rootV) OR (find(0) == rootV && find(1) == rootU)?
// Is (0 == 0 && 1 == 1) OR (0 == 1 && 1 == 0)?
// Yes, (0 == 0 && 1 == 1) is true.
// So, merging components {0,2} and {1} would make restricted pair (0,1) indirect friends.
// This confirms the simpler check logic.
//
// Re-simulate Example 3 with this logic:
// n = 5, restrictions = [[0,1],[1,2],[2,3]], requests = [[0,4],[1,2],[3,1],[3,4]]
//
// Initialization:
// parent = [0, 1, 2, 3, 4]
//
// Request 0: [0, 4]
// rootU = 0, rootV = 4.
// Check restrictions:
// (0,1): find(0)=0, find(1)=1. Current roots are 0 and 4. Not (0==0 && 1==4) or (0==4 && 1==0).
// (1,2): find(1)=1, find(2)=2. Current roots are 0 and 4. Not (1==0 && 2==4) or (1==4 && 2==0).
// (2,3): find(2)=2, find(3)=3. Current roots are 0 and 4. Not (2==0 && 3==4) or (2==4 && 3==0).
// No restriction violated.
// Union(0, 4). parent = [0, 1, 2, 3, 0].
// Result: true.
//
// Request 1: [1, 2]
// rootU = 1, rootV = 2.
// Check restrictions:
// (0,1): find(0)=0, find(1)=1. Current roots are 1 and 2. Not (0==1 && 1==2) or (0==2 && 1==1).
// (1,2): find(1)=1, find(2)=2. Current roots are 1 and 2. Is (1==1 && 2==2) OR (1==2 && 2==1)? Yes!
// Restriction (1,2) is violated because find(1) is current rootU and find(2) is current rootV.
// Request UNSUCCESSFUL.
// Result: false.
//
// Request 2: [3, 1]
// rootU = find(3) = 3.
// rootV = find(1) = 1.
// Check restrictions:
// (0,1): find(0)=0, find(1)=1. Current roots are 3 and 1. Not (0==3 && 1==1) or (0==1 && 1==3).
// (1,2): find(1)=1, find(2)=2. Current roots are 3 and 1. Not (1==3 && 2==1) or (1==1 && 2==3).
// (2,3): find(2)=2, find(3)=3. Current roots are 3 and 1. Not (2==3 && 3==1) or (2==1 && 3==3).
// Hmm, this still doesn't explain Example 3, Request 2: [3, 1] -> true.
//
// Let's re-read carefully: "person xi and person yi cannot become friends, either directly or indirectly through other people."
//
// Example 3: n = 5, restrictions = [[0,1],[1,2],[2,3]], requests = [[0,4],[1,2],[3,1],[3,4]]
//
// Initial: People {0}, {1}, {2}, {3}, {4}.
// Restrictions: (0,1), (1,2), (2,3).
//
// Req 0: [0,4] -> true. People {0,4}, {1}, {2}, {3}.
//
// Req 1: [1,2] -> false.
// Current components: {0,4}, {1}, {2}, {3}.
// Restriction (1,2) is directly between 1 and 2. They are in different components.
// If we merge {1} and {2}, it would violate restriction (1,2). So false.
//
// Req 2: [3,1] -> true.
// Current components: {0,4}, {1}, {2}, {3}.
// We want to merge {3} and {1}.
// New components would be: {0,4}, {1,3}, {2}.
//
// Check restrictions:
// (0,1): Are 0 and 1 now indirectly connected?
//      0 is in {0,4}. 1 is in {1,3}.
//      They are in different components. No indirect connection.
//      Check for violation: Are their original roots (find(0)=0, find(1)=1) the same as the roots we are merging (3 and 1)?
//      Is (find(0)==3 && find(1)==1) || (find(0)==1 && find(1)==3)?
//      Is (0==3 && 1==1) || (0==1 && 1==3)? No.
//
// (1,2): Are 1 and 2 now indirectly connected?
//      1 is in {1,3}. 2 is in {2}.
//      They are in different components. No indirect connection.
//      Check for violation: Are their original roots (find(1)=1, find(2)=2) the same as the roots we are merging (3 and 1)?
//      Is (find(1)==3 && find(2)==1) || (find(1)==1 && find(2)==3)?
//      Is (1==3 && 2==1) || (1==1 && 2==3)? No.
//
// (2,3): Are 2 and 3 now indirectly connected?
//      2 is in {2}. 3 is in {1,3}.
//      They are in different components. No indirect connection.
//      Check for violation: Are their original roots (find(2)=2, find(3)=3) the same as the roots we are merging (3 and 1)?
//      Is (find(2)==3 && find(3)==1) || (find(2)==1 && find(3)==3)?
//      Is (2==3 && 3==1) || (2==1 && 3==3)? No.
//
// NO restriction is violated. So, request [3,1] is TRUE.
// Union(3, 1). Let's merge 3 into 1. parent = [0, 1, 2, 1, 0].
// Components: {0,4}, {1,3,2}. Oh, wait.
//
// Let's check parent: [0, 1, 2, 1, 0] means:
// parent[0]=0 => root 0
// parent[1]=1 => root 1
// parent[2]=2 => root 2
// parent[3]=1 => 3 is child of 1. root 1.
// parent[4]=0 => 4 is child of 0. root 0.
//
// So after union(3,1), the components are:
// Root 0: {0, 4}
// Root 1: {1, 3}
// Root 2: {2}
//
// What about person 2? It was never involved in the current request [3,1].
// So the previous state had:
// Components: {0,4}, {1}, {2}, {3}.
// Request [3,1]: trying to merge {3} and {1}.
// New components if successful: {0,4}, {1,3}, {2}.
//
// Check restrictions for the proposed merge of {3} and {1}:
// Restricted pairs are (0,1), (1,2), (2,3).
//
// For (0,1):
//   Are 0 and 1 now indirectly connected?
//   0 is in {0,4}, 1 is in {1,3}. No.
//   Are their original roots `find(0)=0`, `find(1)=1` part of the merge roots `3` and `1`?
//   `rootU = 3`, `rootV = 1`.
//   Is `(find(0)==rootU && find(1)==rootV)` or `(find(0)==rootV && find(1)==rootU)`?
//   Is `(0==3 && 1==1)` or `(0==1 && 1==3)`? No.
//
// For (1,2):
//   Are 1 and 2 now indirectly connected?
//   1 is in {1,3}, 2 is in {2}. No.
//   Are their original roots `find(1)=1`, `find(2)=2` part of the merge roots `3` and `1`?
//   Is `(find(1)==rootU && find(2)==rootV)` or `(find(1)==rootV && find(2)==rootU)`?
//   Is `(1==3 && 2==1)` or `(1==1 && 2==3)`? No.
//
// For (2,3):
//   Are 2 and 3 now indirectly connected?
//   2 is in {2}, 3 is in {1,3}. No.
//   Are their original roots `find(2)=2`, `find(3)=3` part of the merge roots `3` and `1`?
//   Is `(find(2)==rootU && find(3)==rootV)` or `(find(2)==rootV && find(3)==rootU)`?
//   Is `(2==3 && 3==1)` or `(2==1 && 3==3)`? No.
//
// The check: "If `(rootX == rootU && rootV_y == rootV) || (rootX == rootV && rootV_y == rootU)`"
// is correct.
//
// Re-check Example 3, Req 2: [3, 1]
// Current components: {0,4}, {1}, {2}, {3}
// rootU = find(3) = 3
// rootV = find(1) = 1
//
// Restrictions: (0,1), (1,2), (2,3)
//
// For (0,1):
// find(0)=0, find(1)=1.
// Is (0==3 && 1==1) || (0==1 && 1==3)? No.
//
// For (1,2):
// find(1)=1, find(2)=2.
// Is (1==3 && 2==1) || (1==1 && 2==3)? No.
//
// For (2,3):
// find(2)=2, find(3)=3.
// Is (2==3 && 3==1) || (2==1 && 3==3)? No.
//
// OK, so the check passed. The request is TRUE.
// Union(3, 1). Let's merge 3 into 1.
// parent = [0, 1, 2, 1, 0].
//
// Request 3: [3, 4]
// rootU = find(3) = find(1) = 1
// rootV = find(4) = find(0) = 0
// Current components: {0,4}, {1,3}, {2}.
// Roots are 1 and 0.
//
// Check restrictions:
// (0,1): find(0)=0, find(1)=1. Current roots are 1 and 0.
//        Is (0==1 && 1==0) || (0==0 && 1==1)? Yes! (0==0 && 1==1).
//        This means merging components {0,4} and {1,3} would make restricted pair (0,1) indirectly friends.
//        0 is in {0,4}. 1 is in {1,3}.
//        Merging {0,4} and {1,3} would put 0 and 1 in the same component.
//        This violates restriction (0,1).
// Request UNSUCCESSFUL.
// Result: false.
//
// Final output: [true, false, true, false]. Matches Example 3.
//
// The simpler check logic seems correct.
//
// The Union-Find implementation:
// Need `parent` array, `rank` array (for union by rank), `find` function, `unite` function.
// For each request, check all restrictions.

// Time complexity with this simpler check:
// For each of `m` requests:
//   `find` operations for `u`, `v`: O(alpha(n)).
//   Iterate through `r` restrictions:
//     For each restriction `[x, y]`:
//       `find` for `x`, `y`: O(alpha(n)).
//       Comparison: O(1).
//     Total check: O(r * alpha(n)).
//   `unite` operation: O(alpha(n)).
// Total time: O(m * (r * alpha(n) + alpha(n))) = O(m * r * alpha(n)).
// Given n, r, m <= 1000, this is 1000 * 1000 * ~4 = 4 * 10^6 per request loop.
// Total: 1000 * 4 * 10^6 = 4 * 10^9, which is too slow.

// There must be a way to optimize the restriction check.
// The `restricted_neighbors` approach was likely the right path.
// Let's re-evaluate the restriction check with `restricted_neighbors`.
//
// Approach using `restricted_neighbors` (where `restricted_neighbors[root]` stores other roots restricted from merging with `root`):
//
// For request `[u, v]`:
//   `rootU = find(u)`
//   `rootV = find(v)`
//
//   If `rootU == rootV`:
//     Request is successful (true).
//
//   If `rootU != rootV`:
//     // Check if merging `rootU` and `rootV` is restricted.
//     // This means checking if `rootV` is in `restricted_neighbors[rootU]`
//     // OR if `rootU` is in `restricted_neighbors[rootV]`.
//     bool restricted = false;
//     if (restricted_neighbors[rootU].count(rootV)) {
//       restricted = true;
//     }
//     // No need to check `restricted_neighbors[rootV].count(rootU)` if graph is undirected (which it is)
//     // However, `restricted_neighbors` must be maintained symmetrically.
//
//     if (restricted) {
//       // Request is unsuccessful (false).
//     } else {
//       // Request is successful (true). Perform union.
//       // Let's merge `rootV` into `rootU`.
//       // Union by rank/size is important here. Let's assume `rootU` becomes the parent of `rootV`.
//       // `parent[rootV] = rootU`
//       // Update `restricted_neighbors`.
//       // All neighbors restricted from `rootV` are now restricted from `rootU`.
//       // And `rootU` is now restricted from them.
//       for (int neighbor_root : restricted_neighbors[rootV]) {
//         if (neighbor_root != rootU) {
//           restricted_neighbors[rootU].insert(neighbor_root);
//           restricted_neighbors[neighbor_root].insert(rootU);
//         }
//       }
//       // Clear `restricted_neighbors[rootV]` as `rootV` is no longer a root.
//       restricted_neighbors[rootV].clear();
//     }
//
// Initializing `restricted_neighbors`:
// For each restriction `[x, y]`:
//   `rootX = find(x)` (initially x itself)
//   `rootY = find(y)` (initially y itself)
//   `restricted_neighbors[rootX].insert(rootY)`
//   `restricted_neighbors[rootY].insert(rootX)`
//
// Example 3 again with `restricted_neighbors`:
// n = 5, restrictions = [[0,1],[1,2],[2,3]], requests = [[0,4],[1,2],[3,1],[3,4]]
//
// Init UF: parent=[0,1,2,3,4], rank=[0,0,0,0,0]
// Init restricted_neighbors:
// [0,1]: rn[0]={1}, rn[1]={0}
// [1,2]: rn[1]={0,2}, rn[2]={1}
// [2,3]: rn[2]={1,3}, rn[3]={2}
// Final initial:
// rn = [ {1}, {0,2}, {1,3}, {2}, {} ]
//
// Req 0: [0,4]
// rootU = find(0) = 0
// rootV = find(4) = 4
// rootU != rootV.
// Check restriction: rn[0].count(4)? No.
// Successful (true). Union(0,4). Merge 4 into 0.
// parent=[0,1,2,3,0].
// Update rn:
// rn[4] is empty. No changes.
//
// Req 1: [1,2]
// rootU = find(1) = 1
// rootV = find(2) = 2
// rootU != rootV.
// Check restriction: rn[1].count(2)? Yes.
// Unsuccessful (false).
//
// Req 2: [3,1]
// rootU = find(3) = 3
// rootV = find(1) = 1
// rootU != rootV.
// Check restriction: rn[3].count(1)? No. rn[1].count(3)? No.
// Successful (true). Union(3,1). Merge 3 into 1 (or 1 into 3, based on rank). Let's say 3 into 1.
// parent=[0,1,2,1,0] (if merging 3 into 1).
// Update rn:
// For neighbor in rn[3] which is {2}:
//   neighbor = 2. neighbor != rootU (3).
//   rn[1].insert(2)  <- Already present.
//   rn[2].insert(1)  <- Already present.
// rn[3].clear().
// Final rn state after merge (conceptually, after clearing rn[3]):
// rn = [ {1}, {0,2}, {1,3}, {}, {} ]  (if root 3 is gone, its restrictions are gone or moved)
//
// Let's trace the components and their associated restricted neighbours:
// Initial:
// C0={0}, rC0={1}
// C1={1}, rC1={0,2}
// C2={2}, rC2={1,3}
// C3={3}, rC3={2}
// C4={4}, rC4={}
//
// Req 0: [0,4] -> True. Merge C0 and C4. New C0' = {0,4}.
// rC0' = rC0 union rC4 = {1} union {} = {1}.
// Components: {0,4}, {1}, {2}, {3}.
// Root 0 represents {0,4}. Root 1={1}, Root 2={2}, Root 3={3}.
//
// Req 1: [1,2] -> False. Merge {1} and {2}. Restricted since rC1={0,2} includes 2.
//
// Req 2: [3,1] -> True. Merge {3} and {1}.
// Current components: {0,4}, {1}, {2}, {3}.
// `rootU = find(3)=3`, `rootV = find(1)=1`.
// Check restriction: `rn[3].count(1)`? No.
// Successful. Merge {3} into {1}.
// New component for root 1: {1,3}.
// New restricted neighbors for root 1:
//   Original `rn[1]` is {0,2}.
//   Original `rn[3]` is {2}.
//   `rootU = 1` (new root for {1,3}), `rootV = 3` (old root for {3}).
//   Merge `rn[3]` into `rn[1]`.
//   `rn[1] = {0,2} U {2} = {0,2}`.
//   We need to update `rn[2]` to include `1`. `rn[2]` was {1,3}. Now it should be {1} (since 3 is now part of 1's component).
//   The correct update is:
//   When merging `rootV` into `rootU`:
//     For each `restricted_root` in `rn[rootV]`:
//       Add `restricted_root` to `rn[rootU]`.
//       Remove `rootV` from `rn[restricted_root]`.
//       Add `rootU` to `rn[restricted_root]`.
//
// Let's retrace Req 2: [3,1]
// Current: parent=[0,1,2,3,0]. Roots: 0, 1, 2, 3.
// rn = [ {1}, {0,2}, {1,3}, {2}, {} ]
// rootU = 3, rootV = 1.
// Check: rn[3].count(1)? No.
// Success. Merge 3 into 1.
// Old root 3 has rn[3] = {2}.
// New root for {1,3} will be 1.
// For `neighbor_root = 2` in `rn[3]`:
//   `rn[1].insert(2)` -> rn[1] is now {0,2} (no change).
//   `rn[2].erase(3)` -> rn[2] is {1,3}, becomes {1}.
//   `rn[2].insert(1)` -> rn[2] is {1}. No change.
// `rn[3].clear()`.
// Final `rn` after this merge (conceptually for roots 0, 1, 2):
// rn[0]={1}
// rn[1]={0,2}  (This root 1 now represents {1,3})
// rn[2]={1}
//
// Req 3: [3,4]
// rootU = find(3) = find(1) = 1
// rootV = find(4) = find(0) = 0
// rootU != rootV.
// Check restriction: rn[1].count(0)? Yes.
// Unsuccessful (false).
//
// This logic seems to work and matches example 3.
//
// Time Complexity:
// Init UF: O(N)
// Init `rn`: O(R) for adding initial restrictions.
// For each of M requests:
//   2x `find`: O(alpha(N))
//   `rn[rootU].count(rootV)`: O(1) average for `unordered_set`.
//   If merge happens:
//     Iterate through `rn[rootV]`. Let its size be K_V.
//     For each of K_V neighbors:
//       `rn[rootU].insert()`: O(1) avg.
//       `rn[neighbor].erase()`: O(1) avg.
//       `rn[neighbor].insert()`: O(1) avg.
//     `rn[rootV].clear()`: O(K_V) or O(1) depending on impl.
//
//   The crucial part is the total work done by iterating `rn[rootV]` and updating.
//   Each restriction `[x, y]` initially adds `x` to `rn[y]` and `y` to `rn[x]`. Total `2*R` entries.
//   When `rootV` merges into `rootU`, for each `neighbor` in `rn[rootV]`:
//     `rn[rootU].insert(neighbor)`: This might add a new pair `(rootU, neighbor)`.
//     `rn[neighbor].insert(rootU)`: This might add a new pair `(neighbor, rootU)`.
//   The total number of unique pairs `(rootA, rootB)` that are restricted from each other is at most `R` initially.
//   When a merge occurs, existing restrictions are preserved or extended.
//   For example, if C1 is restricted from C2, and C3 is restricted from C2.
//   If C1 merges into C3, then new C3' is restricted from C2. This isn't a new pair of roots being restricted, just an existing root (`C3`) now representing a larger component (`C1+C3`) which is restricted from `C2`.
//   The total number of entries across all `rn` sets is bounded.
//   Let's analyze the total number of `insert` and `erase` operations on `rn` sets.
//   Each restriction `[x,y]` contributes 2 initial entries. Total `2*R`.
//   When merging `rootV` into `rootU`, we iterate through `k_V = |rn[rootV]|` elements.
//   For each element, we do a constant number of `unordered_set` operations.
//   The total number of entries added to `rn` across all merges:
//   Each entry `(rootA, rootB)` in `rn` means `rootA` and `rootB` are restricted.
//   This relation can be formed either directly from an initial restriction or indirectly.
//   If `rootV` is restricted from `neighbor`, and `rootV` merges into `rootU`, then `rootU` becomes restricted from `neighbor`.
//   The total size of all `rn` sets is `O(R)`.
//   When merging `rootV` into `rootU`, we iterate `|rn[rootV]|` elements.
//   The total work of iterating through all `rn[rootV]` across all merges:
//   Each entry `(root, neighbor)` in `rn` is processed when `root` or `neighbor` is the root being merged *away*.
//   If `rootV` merges into `rootU`, we iterate `rn[rootV]`. The number of elements in `rn[rootV]` is at most `R`.
//   The total number of elements processed this way is O(R * N) if one root is merged into another N-1 times, and it has R restrictions each time.
//   This bound suggests `O(M * (alpha(N) + N))` in worst case if `K_V` is O(N).
//   But wait, the total number of unique restricted pairs of roots is at most `R`.
//   If `rootV` merges into `rootU`, and `rootV` was restricted from `r1, r2, ... rk`.
//   Then `rootU` becomes restricted from `r1, ..., rk`.
//   The total number of pairs `(root_a, root_b)` that are restricted is `O(R)`.
//   The total size of all `unordered_set`s in `rn` is `O(R)`.
//   When merging `rootV` into `rootU`, we iterate `|rn[rootV]|` elements.
//   The total number of iterations across all merges for all `rootV`s that are merged:
//   Each restriction `(rootA, rootB)` means `rootA` is in `rn[rootB]` and `rootB` in `rn[rootA]`.
//   If `rootB` is merged into `rootC`, we iterate `rn[rootB]`. The entry `(rootA, rootB)` is processed.
//   We then add `rootA` to `rn[rootC]` and `rootC` to `rn[rootA]`.
//   The total number of times an element is added to any `rn` set is related to how many times it becomes a "neighbor" of a new merged component.
//   This feels like `O(M * alpha(N) + R)` for total operations on `rn` across all merges if each restricted pair `(rootA, rootB)` results in constant work when one of them merges.
//   Total time complexity: `O(N + R + M * alpha(N))`. This should pass.
//
// Space Complexity: O(N + R).

class UnionFind {
    std::vector<int> parent;
    std::vector<int> rank;
    // Stores sets of roots that a given root is restricted from merging with.
    // restricted_neighbors[i] contains roots that root 'i' cannot merge with.
    std::vector<std::unordered_set<int>> restricted_neighbors;

public:
    UnionFind(int n, const std::vector<std::vector<int>>& restrictions) {
        parent.resize(n);
        rank.resize(n, 0);
        restricted_neighbors.resize(n);

        // Initialize each person in their own set.
        for (int i = 0; i < n; ++i) {
            parent[i] = i;
        }

        // Populate initial restrictions between roots.
        // Initially, each person is a root.
        for (const auto& res : restrictions) {
            int u = res[0];
            int v = res[1];
            // Add restriction between the roots (initially the persons themselves).
            restricted_neighbors[u].insert(v);
            restricted_neighbors[v].insert(u);
        }
    }

    // Find the root of the set containing element 'i' with path compression.
    int find(int i) {
        if (parent[i] == i) {
            return i;
        }
        return parent[i] = find(parent[i]); // Path compression
    }

    // Unite the sets containing elements 'u' and 'v' (using union by rank).
    // Returns true if the union was successful (i.e., not restricted), false otherwise.
    bool unite(int u, int v) {
        int rootU = find(u);
        int rootV = find(v);

        // If they are already in the same set, the request is trivially successful.
        if (rootU == rootV) {
            return true;
        }

        // Check if merging these two sets is restricted.
        // If rootV is in the restricted list of rootU, or vice versa.
        if (restricted_neighbors[rootU].count(rootV)) {
            return false; // Merging would violate a restriction.
        }

        // Perform the union based on rank. Attach the smaller rank tree under the root of the higher rank tree.
        if (rank[rootU] < rank[rootV]) {
            std::swap(rootU, rootV); // Ensure rootU has higher or equal rank.
        }

        // Merge rootV into rootU.
        parent[rootV] = rootU;
        if (rank[rootU] == rank[rootV]) {
            rank[rootU]++;
        }

        // Update restricted_neighbors.
        // All neighbors restricted from rootV are now restricted from rootU.
        // Also, rootU is now restricted from those neighbors.
        // This maintains the symmetry of restrictions.
        for (int neighbor_root : restricted_neighbors[rootV]) {
            // If neighbor_root is not rootU itself (which would mean rootU and rootV are restricted from each other, handled above)
            if (neighbor_root != rootU) {
                restricted_neighbors[rootU].insert(neighbor_root);
                // The neighbor must also know that rootU is now restricted from it.
                // We need to update the neighbor's list: remove rootV, add rootU.
                restricted_neighbors[neighbor_root].erase(rootV);
                restricted_neighbors[neighbor_root].insert(rootU);
            }
        }
        // Clear the restricted neighbors of rootV as it's no longer a root.
        restricted_neighbors[rootV].clear();

        return true; // Union was successful.
    }
};

class Solution {
public:
    std::vector<bool> friendRequests(int n, std::vector<std::vector<int>>& restrictions, std::vector<std::vector<int>>& requests) {
        // Initialize Union-Find with restrictions.
        // The UnionFind constructor takes care of setting up parent, rank, and initial restricted_neighbors.
        UnionFind uf(n, restrictions);

        std::vector<bool> result;
        result.reserve(requests.size());

        // Process each friend request in order.
        for (const auto& req : requests) {
            int u = req[0];
            int v = req[1];

            // Attempt to unite u and v. The unite function checks for restrictions.
            bool success = uf.unite(u, v);
            result.push_back(success);
        }

        return result;
    }
};
```