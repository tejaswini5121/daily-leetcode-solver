// Problem: First Bad Version
// Link: https://leetcode.com/problems/first-bad-version/
//
// Approach:
// This problem can be efficiently solved using binary search.
// We are looking for the "first" bad version, which means that all versions
// before it are good, and all versions from it onwards are bad. This
// monotonic property (good -> bad) is a perfect indicator for binary search.
// We initialize a search range with `low = 1` and `high = n`.
// In each step, we calculate the `mid` point.
// If `isBadVersion(mid)` is true, it means `mid` could be the first bad version,
// or the first bad version is to its left. So, we set `high = mid - 1` and
// store `mid` as a potential answer.
// If `isBadVersion(mid)` is false, it means `mid` is a good version, so the
// first bad version must be to its right. We set `low = mid + 1`.
// We continue this process until `low` crosses `high`. The last stored
// potential answer will be the first bad version.
//
// Time Complexity: O(log n)
// The binary search algorithm halves the search space in each iteration,
// resulting in a logarithmic time complexity with respect to `n`, the total
// number of versions.
//
// Space Complexity: O(1)
// The algorithm uses a constant amount of extra space for variables like `low`,
// `high`, and `mid`, regardless of the input size.
//
// Note: The `isBadVersion(version)` API is provided by the LeetCode environment
// and is not implemented here. For local testing, you would need to mock this API.

// Dummy API implementation for local testing purposes.
// In a real LeetCode environment, this would be provided.
// public class VersionControl {
//     private int firstBad;
//
//     public VersionControl(int badVersion) {
//         this.firstBad = badVersion;
//     }
//
//     boolean isBadVersion(int version) {
//         return version >= this.firstBad;
//     }
// }

public class Solution extends VersionControl {
    // This constructor is necessary to pass the 'bad' value to the dummy VersionControl class.
    // In LeetCode, this part will be handled by the environment.
    public Solution(int n, int bad) {
        // Initialize the dummy VersionControl with the actual bad version.
        // This line is for local testing and won't be in the LeetCode submission.
        super(bad);
    }

    /**
     * Finds the first bad version among 'n' versions.
     *
     * @param n The total number of versions.
     * @return The version number of the first bad version.
     */
    public int firstBadVersion(int n) {
        // Initialize the lower bound of the search space to 1.
        int low = 1;
        // Initialize the upper bound of the search space to 'n'.
        int high = n;
        // Variable to store the potential first bad version.
        // It's initialized to 'n' as a safe upper bound.
        int firstBad = n;

        // Perform binary search until the search space is exhausted (low > high).
        while (low <= high) {
            // Calculate the middle version. Using `low + (high - low) / 2`
            // prevents potential integer overflow compared to `(low + high) / 2`.
            int mid = low + (high - low) / 2;

            // Check if the middle version is bad.
            if (isBadVersion(mid)) {
                // If 'mid' is bad, it means 'mid' could be the first bad version,
                // or the first bad version is to its left.
                // So, we record 'mid' as a potential answer.
                firstBad = mid;
                // And we narrow down the search space to the left half,
                // excluding 'mid' itself since we are looking for the *first* bad version.
                high = mid - 1;
            } else {
                // If 'mid' is not bad, it means the first bad version must be
                // to the right of 'mid'.
                // So, we narrow down the search space to the right half.
                low = mid + 1;
            }
        }

        // After the loop terminates, 'firstBad' will hold the smallest version
        // number that was found to be bad, which is the first bad version.
        return firstBad;
    }

    // Dummy VersionControl class for local testing.
    // In LeetCode, this class is provided by the platform.
    private static class VersionControl {
        private int firstBadVersion;

        public VersionControl(int bad) {
            this.firstBadVersion = bad;
        }

        // This method simulates the API call.
        boolean isBadVersion(int version) {
            return version >= this.firstBadVersion;
        }
    }

    // Main method for local testing.
    public static void main(String[] args) {
        // Example 1: n = 5, bad = 4
        int n1 = 5;
        int bad1 = 4;
        Solution sol1 = new Solution(n1, bad1);
        System.out.println("Example 1:");
        System.out.println("Input: n = " + n1 + ", bad = " + bad1);
        System.out.println("Output: " + sol1.firstBadVersion(n1)); // Expected: 4

        // Example 2: n = 1, bad = 1
        int n2 = 1;
        int bad2 = 1;
        Solution sol2 = new Solution(n2, bad2);
        System.out.println("\nExample 2:");
        System.out.println("Input: n = " + n2 + ", bad = " + bad2);
        System.out.println("Output: " + sol2.firstBadVersion(n2)); // Expected: 1

        // Additional Test Case: n = 10, bad = 7
        int n3 = 10;
        int bad3 = 7;
        Solution sol3 = new Solution(n3, bad3);
        System.out.println("\nAdditional Test Case:");
        System.out.println("Input: n = " + n3 + ", bad = " + bad3);
        System.out.println("Output: " + sol3.firstBadVersion(n3)); // Expected: 7

        // Additional Test Case: n = 2, bad = 1
        int n4 = 2;
        int bad4 = 1;
        Solution sol4 = new Solution(n4, bad4);
        System.out.println("\nAdditional Test Case:");
        System.out.println("Input: n = " + n4 + ", bad = " + bad4);
        System.out.println("Output: " + sol4.firstBadVersion(n4)); // Expected: 1

        // Additional Test Case: n = 2, bad = 2
        int n5 = 2;
        int bad5 = 2;
        Solution sol5 = new Solution(n5, bad5);
        System.out.println("\nAdditional Test Case:");
        System.out.println("Input: n = " + n5 + ", bad = " + bad5);
        System.out.println("Output: " + sol5.firstBadVersion(n5)); // Expected: 2
    }
}
