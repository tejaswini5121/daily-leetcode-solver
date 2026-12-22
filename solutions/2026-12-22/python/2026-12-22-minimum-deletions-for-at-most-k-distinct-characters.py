```python
# Problem Summary: Minimize deletions in a string to have at most k distinct characters.
# Problem Link: https://leetcode.com/problems/minimum-deletions-for-at-most-k-distinct-characters/
# Approach:
# 1. Count the frequency of each character in the input string using a hash map (dictionary in Python).
# 2. Get the frequencies of all distinct characters.
# 3. To minimize deletions, we want to keep the characters with the highest frequencies.
# 4. Sort the frequencies in ascending order.
# 5. If the number of distinct characters is already less than or equal to k, no deletions are needed.
# 6. Otherwise, to reduce the number of distinct characters to k, we need to remove (number of distinct characters - k) characters.
# 7. To minimize deletions, we should remove the characters with the smallest frequencies.
# 8. Sum up the frequencies of the characters we decide to remove (the smallest ones).
#
# Time Complexity: O(N + U log U), where N is the length of the string and U is the number of unique characters (at most 26).
#                  - Counting frequencies: O(N)
#                  - Sorting frequencies: O(U log U)
#                  - Summing deletions: O(U)
#                  Since U is at most 26, it's effectively O(N).
# Space Complexity: O(U), where U is the number of unique characters (at most 26), for storing the frequency map.
#                   Effectively O(1) as U is constant.

from collections import Counter

class Solution:
    def minDeletions(self, s: str, k: int) -> int:
        # 1. Count the frequency of each character in the input string.
        char_counts = Counter(s)

        # 2. Get the frequencies of all distinct characters.
        frequencies = list(char_counts.values())

        # 3. Sort the frequencies in ascending order. This helps us identify the least frequent characters to remove.
        frequencies.sort()

        # 4. Initialize the total number of deletions.
        deletions = 0

        # 5. We need to reduce the number of distinct characters to at most k.
        #    If the current number of distinct characters (len(frequencies)) is already <= k, we don't need to delete anything to satisfy the distinct character count.
        #    If len(frequencies) > k, we need to remove (len(frequencies) - k) distinct characters.
        #    To minimize deletions, we remove the characters with the smallest frequencies.
        #    The loop iterates from the beginning of the sorted frequencies list, effectively picking the least frequent characters.
        #    The loop condition `i < len(frequencies) - k` ensures we stop after removing enough characters to bring the count down to k.
        num_distinct_chars_to_remove = len(frequencies) - k
        for i in range(num_distinct_chars_to_remove):
            # Add the frequency of the least frequent character to the total deletions.
            deletions += frequencies[i]

        # 6. Return the total minimum number of deletions required.
        return deletions

```