/**
 * @file LeetCode Problem: First Bad Version
 * @summary Finds the first bad version of a product given an API.
 * @link https://leetcode.com/problems/first-bad-version/
 *
 * Approach:
 * This problem can be efficiently solved using binary search. Since all versions after a bad version are also bad,
 * we have a sorted property: versions before the first bad version are good, and versions from the first bad version
 * onwards are bad. We can use binary search to find the boundary between good and bad versions.
 *
 * We initialize `low` to 1 (the first version) and `high` to `n` (the last version).
 * In each iteration, we calculate the `mid` version.
 * - If `isBadVersion(mid)` is true, it means `mid` could be the first bad version, or the first bad version is even earlier.
 *   So, we store `mid` as a potential answer and search in the left half by setting `high = mid - 1`.
 * - If `isBadVersion(mid)` is false, it means `mid` is a good version, and the first bad version must be in the right half.
 *   So, we search in the right half by setting `low = mid + 1`.
 *
 * The loop continues until `low` exceeds `high`. The stored `ans` will be the first bad version.
 *
 * Time Complexity: O(log n)
 * The binary search approach halves the search space in each step, resulting in logarithmic time complexity.
 *
 * Space Complexity: O(1)
 * The algorithm uses a constant amount of extra space for variables like `low`, `high`, and `mid`.
 */

// Dummy function to simulate the API call. In a real LeetCode environment,
// this function would be provided.
// For testing purposes, you can define a `FIRST_BAD_VERSION` globally or pass it.
let FIRST_BAD_VERSION = 4; // Example value
var isBadVersion = function(version) {
    return version >= FIRST_BAD_VERSION;
};


/**
 * @param {function} isBadVersion()
 * @return {function}
 */
var solution = function(isBadVersion) {
    /**
     * @param {number} n Total versions.
     * @return {number} The first bad version.
     */
    return function(n) {
        // Initialize binary search pointers
        let low = 1; // Start from the first version
        let high = n; // End at the last version
        let firstBad = n; // Initialize with a value that will be updated

        // Perform binary search
        while (low <= high) {
            // Calculate the middle version. Using `low + Math.floor((high - low) / 2)`
            // prevents potential integer overflow issues that `(low + high) / 2` might have
            // for very large values of `low` and `high`.
            let mid = low + Math.floor((high - low) / 2);

            // Check if the middle version is bad
            if (isBadVersion(mid)) {
                // If mid is bad, it could be the first bad version, or the first bad version is even earlier.
                // Store mid as a potential answer and try to find an earlier bad version in the left half.
                firstBad = mid;
                high = mid - 1;
            } else {
                // If mid is good, the first bad version must be in the right half.
                low = mid + 1;
            }
        }

        // `firstBad` will hold the smallest version number that returned true for `isBadVersion`.
        return firstBad;
    };
};

// Example Usage (for local testing)

// // Set the first bad version for the dummy API
// FIRST_BAD_VERSION = 4;
// let n1 = 5;
// let findFirstBadVersion1 = solution(isBadVersion);
// console.log(`Input: n = ${n1}, bad = ${FIRST_BAD_VERSION}`);
// console.log(`Output: ${findFirst অস্তিত্বBadVersion1(n1)}`); // Expected: 4

// FIRST_BAD_VERSION = 1;
// let n2 = 1;
// let findFirstBadVersion2 = solution(isBadVersion);
// console.log(`Input: n = ${n2}, bad = ${FIRST_BAD_VERSION}`);
// console.log(`Output: ${findFirstBadVersion2(n2)}`); // Expected: 1

// FIRST_BAD_VERSION = 1702766719;
// let n3 = 2126753390;
// let findFirstBadVersion3 = solution(isBadVersion);
// console.log(`Input: n = ${n3}, bad = ${FIRST_BAD_VERSION}`);
// console.log(`Output: ${findFirstBadVersion3(n3)}`); // Expected: 1702766719
```