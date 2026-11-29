/**
 * @param {number} n
 * @param {number[][]} restrictions
 * @param {number[][]} requests
 * @return {boolean[]}
 */

/*
Problem Summary: Determine if friend requests are successful given initial restrictions and forming friendships sequentially.
Link: https://leetcode.com/problems/process-restricted-friend-requests/

Approach:
The problem can be modeled using a Disjoint Set Union (DSU) data structure.
Each person is initially in their own set. When a friend request [u, v] is processed:
1. We find the representative (root) of the sets containing u and v.
2. If u and v are already in the same set, they are already friends (directly or indirectly), and the request is successful.
3. If u and v are in different sets, we need to check if uniting them would violate any restrictions.
   To do this, we iterate through all restrictions [x, y]. For each restriction, we check if x and y belong to the *same* set as either u or v *after* they are united. If uniting u and v would place x and y in the same set (meaning they would become indirectly friends when they shouldn't be), then the request is unsuccessful.
   If no restriction is violated, the request is successful, and we unite the sets of u and v.

The DSU structure will have two main operations:
- `find(i)`: Returns the representative of the set containing element `i`.
- `union(i, j)`: Merges the sets containing elements `i` and `j`.

To check for restrictions efficiently, when considering uniting `u` and `v`, we check if uniting `u` and `v` would cause any restricted pair `[x, y]` to be in the same component. This means checking if `find(x)` is the same as `find(u)` AND `find(y)` is the same as `find(v)` (or vice-versa). If this condition holds for any restriction, the union is invalid.

Time Complexity:
Let N be the number of people, R be the number of restrictions, and Q be the number of requests.
- DSU Initialization: O(N)
- `find` operation: Amortized O(alpha(N)), where alpha is the inverse Ackermann function, which is practically constant.
- `union` operation: Amortized O(alpha(N)).
- For each request:
    - Finding roots: O(alpha(N))
    - Checking restrictions: For each request, we iterate through all R restrictions. For each restriction, we perform two `find` operations. This takes O(R * alpha(N)).
    - If successful, union operation: O(alpha(N)).
Total Time Complexity: O(N + Q * R * alpha(N)). Since alpha(N) is almost constant, we can approximate it as O(N + Q * R).

Space Complexity:
- DSU `parent` array: O(N)
- DSU `rank` or `size` array (for optimization): O(N)
- `result` array: O(Q)
Total Space Complexity: O(N + Q).
*/
class DSU {
    constructor(n) {
        // Initialize parent array where each element is its own parent
        this.parent = Array.from({ length: n }, (_, i) => i);
        // Optional: Use rank or size for union by rank/size optimization
        // this.rank = Array(n).fill(0);
    }

    // Find the representative (root) of the set containing element i
    // with path compression optimization
    find(i) {
        if (this.parent[i] === i) {
            return i;
        }
        this.parent[i] = this.find(this.parent[i]); // Path compression
        return this.parent[i];
    }

    // Unite the sets containing elements i and j
    // Returns true if the union was successful (no cycles or conflicts if used in a graph context),
    // but for this problem, we simply perform the union and rely on pre-checks.
    union(i, j) {
        const rootI = this.find(i);
        const rootJ = this.find(j);

        if (rootI !== rootJ) {
            // Union by rank/size optimization can be added here
            // For simplicity, we just attach one root to another
            this.parent[rootI] = rootJ;
            return true; // Indicates they were in different sets
        }
        return false; // Indicates they were already in the same set
    }
}

/**
 * Processes friend requests based on given restrictions.
 * @param {number} n The number of people.
 * @param {number[][]} restrictions The list of restricted pairs.
 * @param {number[][]} requests The list of friend requests.
 * @return {boolean[]} A boolean array indicating the success of each request.
 */
var friendRequests = function(n, restrictions, requests) {
    const dsu = new DSU(n);
    const result = [];

    // Process each request in order
    for (const [u, v] of requests) {
        const rootU = dsu.find(u);
        const rootV = dsu.find(v);

        // If u and v are already friends (in the same set), the request is successful
        if (rootU === rootV) {
            result.push(true);
            continue;
        }

        // Check if uniting u and v would violate any restrictions
        let canBeFriends = true;
        for (const [x, y] of restrictions) {
            const rootX = dsu.find(x);
            const rootY = dsu.find(y);

            // If x and y are in different sets currently,
            // check if uniting u and v would make them in the same set.
            // This happens if rootX is the same as rootU AND rootY is the same as rootV,
            // OR if rootX is the same as rootV AND rootY is the same as rootU.
            // In either case, it means x and y would be connected through u-v.
            if ((rootX === rootU && rootY === rootV) || (rootX === rootV && rootY === rootU)) {
                canBeFriends = false;
                break; // Violation found, no need to check further restrictions
            }
        }

        // If no restriction was violated, accept the request and unite the sets
        if (canBeFriends) {
            dsu.union(u, v);
            result.push(true);
        } else {
            result.push(false);
        }
    }

    return result;
};
```