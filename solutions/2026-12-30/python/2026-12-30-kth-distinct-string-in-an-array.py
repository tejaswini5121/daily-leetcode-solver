```python
# Find the kth distinct string in an array.
# Link: https://leetcode.com/problems/kth-distinct-string-in-an-array/
#
# Approach:
# We can use a hash map (dictionary in Python) to store the frequency of each string
# in the input array. After counting the frequencies, we iterate through the input array
# again. For each string, we check its count in the hash map. If the count is 1, it means
# the string is distinct. We decrement k. If k becomes 0, we have found the kth distinct
# string and can return it. If we iterate through the entire array and do not find the
# kth distinct string (i.e., k is still greater than 0), it means there are fewer than
# k distinct strings, so we return an empty string.
#
# Time Complexity: O(N), where N is the number of strings in the array.
#   - The first pass to count frequencies takes O(N) time.
#   - The second pass to find the kth distinct string also takes O(N) time.
#   - String operations (hashing and comparison) are generally considered constant time
#     given the constraint on string length (<= 5).
#
# Space Complexity: O(M), where M is the number of unique strings in the array.
#   - The hash map stores the counts of unique strings. In the worst case, all strings
#     are unique, so M can be up to N.

from collections import Counter

class Solution:
    def kthDistinct(self, arr: list[str], k: int) -> str:
        # Use Counter to efficiently count the frequency of each string in the array.
        # This creates a dictionary-like object where keys are strings and values are their counts.
        counts = Counter(arr)

        # Iterate through the original array 'arr' to maintain the order of strings.
        for s in arr:
            # Check if the current string 's' appears exactly once (is distinct).
            if counts[s] == 1:
                # If it's a distinct string, decrement k.
                k -= 1
                # If k becomes 0, we have found the kth distinct string.
                if k == 0:
                    # Return this string.
                    return s

        # If the loop finishes and k is still not 0, it means there are fewer than
        # k distinct strings in the array.
        # Return an empty string as per the problem statement.
        return ""

# Example Usage (for testing purposes, not part of the LeetCode submission)
# sol = Solution()
# print(sol.kthDistinct(["d","b","c","b","c","a"], 2))  # Output: "a"
# print(sol.kthDistinct(["aaa","aa","a"], 1))          # Output: "aaa"
# print(sol.kthDistinct(["a","b","a"], 3))              # Output: ""
```