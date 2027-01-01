```python
# Problem: First Bad Version
# Summary: Find the first 'bad' version in a sequence of versions, where all versions after a bad one are also bad.
# Link: https://leetcode.com/problems/first-bad-version/
# Approach: Binary Search. We can use binary search to efficiently find the first bad version.
# The search space is from version 1 to n. We check the middle version.
# If the middle version is bad, it means the first bad version could be this one or an earlier one, so we search in the left half (including the middle).
# If the middle version is not bad, it means the first bad version must be in the right half, so we search in the right half.
# We continue this process until our search space narrows down to a single version, which will be the first bad version.
# Time Complexity: O(log n). Binary search halves the search space in each step, resulting in logarithmic time complexity.
# Space Complexity: O(1). The algorithm uses a constant amount of extra space for variables.

# Dummy API for testing purposes. In LeetCode, this is provided.
# Replace this with the actual API if running on LeetCode.
_BAD_VERSION = 0  # This will be set by the test case

def isBadVersion(version: int) -> bool:
    """
    Checks if a given version is a bad version.
    This is a dummy implementation for local testing.
    """
    global _BAD_VERSION
    return version >= _BAD_VERSION

class Solution:
    def firstBadVersion(self, n: int) -> int:
        """
        Finds the first bad version within the range [1, n].

        Args:
            n: The total number of versions.

        Returns:
            The version number of the first bad version.
        """
        # Initialize the search space for binary search.
        # 'left' points to the start of the search space (version 1).
        # 'right' points to the end of the search space (version n).
        left, right = 1, n

        # The loop continues as long as the search space has more than one element.
        # When left == right, we have found our candidate for the first bad version.
        while left < right:
            # Calculate the middle version.
            # Using left + (right - left) // 2 prevents potential integer overflow
            # compared to (left + right) // 2, especially when n is very large.
            mid = left + (right - left) // 2

            # Check if the middle version is bad using the provided API.
            if isBadVersion(mid):
                # If 'mid' is a bad version, it means the first bad version could be 'mid'
                # or any version before it. So, we narrow down our search to the left half,
                # including 'mid' itself as a potential first bad version.
                right = mid
            else:
                # If 'mid' is not a bad version, it means all versions up to 'mid' are good.
                # Therefore, the first bad version must be in the right half, after 'mid'.
                # We update 'left' to 'mid + 1' to exclude 'mid' and all previous versions.
                left = mid + 1

        # When the loop terminates, 'left' and 'right' will be equal and point to
        # the first bad version. This is because 'left' is always advanced past good versions,
        # and 'right' is always set to a bad version or the current 'mid' if it's bad,
        # effectively converging on the smallest version that is bad.
        return left

# Example Usage and Testing:
if __name__ == "__main__":
    # Test case 1
    n1 = 5
    bad1 = 4
    _BAD_VERSION = bad1  # Set the dummy API's bad version
    sol = Solution()
    result1 = sol.firstBadVersion(n1)
    print(f"Input: n = {n1}, bad = {bad1}")
    print(f"Output: {result1}")
    assert result1 == bad1, f"Test Case 1 Failed: Expected {bad1}, Got {result1}"

    # Test case 2
    n2 = 1
    bad2 = 1
    _BAD_VERSION = bad2
    result2 = sol.firstBadVersion(n2)
    print(f"Input: n = {n2}, bad = {bad2}")
    print(f"Output: {result2}")
    assert result2 == bad2, f"Test Case 2 Failed: Expected {bad2}, Got {result2}"

    # Additional Test Case
    n3 = 10
    bad3 = 7
    _BAD_VERSION = bad3
    result3 = sol.firstBadVersion(n3)
    print(f"Input: n = {n3}, bad = {bad3}")
    print(f"Output: {result3}")
    assert result3 == bad3, f"Test Case 3 Failed: Expected {bad3}, Got {result3}"

    # Test Case where the first version is bad
    n4 = 3
    bad4 = 1
    _BAD_VERSION = bad4
    result4 = sol.firstBadVersion(n4)
    print(f"Input: n = {n4}, bad = {bad4}")
    print(f"Output: {result4}")
    assert result4 == bad4, f"Test Case 4 Failed: Expected {bad4}, Got {result4}"

    # Test Case where the last version is bad
    n5 = 4
    bad5 = 4
    _BAD_VERSION = bad5
    result5 = sol.firstBadVersion(n5)
    print(f"Input: n = {n5}, bad = {bad5}")
    print(f"Output: {result5}")
    assert result5 == bad5, f"Test Case 5 Failed: Expected {bad5}, Got {result5}"
```