// Problem: First Bad Version
// Summary: Find the first bad version of a product given n versions and an API to check if a version is bad.
// Link: https://leetcode.com/problems/first-bad-version/
// Approach: This problem can be efficiently solved using binary search. Since all versions after a bad version are also bad, we have a sorted property that binary search can exploit. We'll maintain a search space [left, right] and repeatedly check the middle element.
// If the middle version is bad, it might be the first bad version, so we try to find an earlier one by searching in the left half [left, mid].
// If the middle version is not bad, then the first bad version must be in the right half [mid + 1, right].
// We continue this process until left and right pointers converge, at which point 'left' will point to the first bad version.
// Time Complexity: O(log n) - Each step of the binary search halves the search space, leading to logarithmic time complexity.
// Space Complexity: O(1) - The algorithm uses a constant amount of extra space for variables like 'left', 'right', and 'mid'.

// Forward declaration of isBadVersion API.
// This is a mock implementation for testing purposes.
// In a real LeetCode environment, this would be provided by the platform.
bool isBadVersion(int version);

class Solution {
public:
    int firstBadVersion(int n) {
        // Initialize the search space. 'left' points to the first possible version,
        // and 'right' points to the last possible version.
        long long left = 1;
        long long right = n;
        int firstBad = n; // Initialize with the worst-case scenario (last version is bad)

        // Perform binary search while the search space is valid.
        while (left <= right) {
            // Calculate the middle version to check. Using (left + right) / 2 can cause overflow
            // if left and right are very large. A safer way is left + (right - left) / 2.
            long long mid = left + (right - left) / 2;

            // Check if the middle version is bad.
            if (isBadVersion(mid)) {
                // If 'mid' is a bad version, it could be the first bad one.
                // We record it and try to find an even earlier bad version by searching
                // in the left half of the current search space.
                firstBad = mid;
                right = mid - 1;
            } else {
                // If 'mid' is not a bad version, then the first bad version
                // must be in the right half of the current search space.
                left = mid + 1;
            }
        }

        // When the loop terminates, 'firstBad' will hold the first bad version found.
        // Alternatively, 'left' will also point to the first bad version.
        return firstBad;
    }
};

// Mock implementation of isBadVersion for local testing.
// Replace 'BAD_VERSION' with the actual first bad version for testing.
// For example, if n=5, bad=4, set BAD_VERSION = 4.
// You can change this value to test different scenarios.
const int BAD_VERSION = 4; // Example: Set the first bad version

bool isBadVersion(int version) {
    return version >= BAD_VERSION;
}

/*
// Example of how to run this locally:
#include <iostream>

int main() {
    Solution sol;
    int n = 5; // Example input for n
    // The BAD_VERSION constant above determines the actual bad version for this test.
    int result = sol.firstBadVersion(n);
    std::cout << "The first bad version is: " << result << std::endl; // Expected: 4 if BAD_VERSION is 4

    n = 1;
    // BAD_VERSION should be 1 for this case if you want to test n=1, bad=1
    // For example, you can uncomment the line below and comment out the BAD_VERSION = 4 line:
    // const int BAD_VERSION = 1;
    result = sol.firstBadVersion(n);
    std::cout << "The first bad version is: " << result << std::endl; // Expected: 1 if BAD_VERSION is 1

    return 0;
}
*/
