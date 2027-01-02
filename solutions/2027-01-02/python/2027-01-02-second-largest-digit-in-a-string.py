```python
# Find the second largest digit in a string.
# LeetCode: https://leetcode.com/problems/second-largest-digit-in-a-string/
#
# Approach:
# 1. Iterate through the input string `s`.
# 2. For each character, check if it's a digit.
# 3. If it's a digit, convert it to an integer and add it to a set to store unique digits.
# 4. After iterating through the string, convert the set of unique digits into a sorted list.
# 5. If the sorted list has fewer than 2 elements, it means there's no second largest digit, so return -1.
# 6. Otherwise, the second largest digit will be the second-to-last element in the sorted list (index -2).
#
# Time Complexity: O(N), where N is the length of the string `s`.
#                  We iterate through the string once. Converting the set to a list and sorting it takes
#                  at most O(D log D) time where D is the number of unique digits (at most 10).
#                  Since D is a constant (0-9), this sorting is effectively O(1).
# Space Complexity: O(D), where D is the number of unique digits. In the worst case, we store at most 10 unique digits in the set.
#                   This is O(1) space as the number of unique digits is bounded by 10.

class Solution:
    def secondLargest(self, s: str) -> int:
        # Use a set to store unique digits encountered in the string.
        unique_digits = set()

        # Iterate through each character in the input string.
        for char in s:
            # Check if the current character is a digit.
            if char.isdigit():
                # Convert the digit character to an integer and add it to the set.
                unique_digits.add(int(char))

        # Convert the set of unique digits to a list and sort it in ascending order.
        sorted_digits = sorted(list(unique_digits))

        # Check if there are at least two unique digits.
        if len(sorted_digits) < 2:
            # If there are fewer than two unique digits, no second largest digit exists.
            return -1
        else:
            # The second largest digit is the second-to-last element in the sorted list.
            return sorted_digits[-2]

```