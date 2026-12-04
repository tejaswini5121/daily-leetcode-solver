```python
# Find the smallest index i where s[i] equals s[n-i-1].
# If no such index exists, return -1.
#
# Link: https://leetcode.com/problems/first-matching-character-from-both-ends/
#
# Approach:
# We can use a two-pointer approach. One pointer 'i' starts from the beginning of the string (index 0)
# and the other pointer 'j' starts from the end of the string (index n-1).
# We iterate as long as 'i' is less than or equal to 'j'. In each iteration, we compare the characters
# at s[i] and s[j]. If they are equal, we have found the first matching character from both ends,
# and we return the index 'i'. If they are not equal, we move 'i' one step forward and 'j' one step backward.
# If the loop finishes without finding any matching characters, it means no such index exists,
# and we return -1.
#
# Time Complexity: O(n), where n is the length of the string. In the worst case, we iterate through
# approximately half of the string.
# Space Complexity: O(1), as we are only using a few variables for pointers.

def first_matching_character(s: str) -> int:
    """
    Finds the smallest index i such that s[i] == s[n - i - 1].

    Args:
        s: The input string.

    Returns:
        The smallest index i if a match is found, otherwise -1.
    """
    n = len(s)
    left = 0  # Pointer starting from the beginning of the string
    right = n - 1  # Pointer starting from the end of the string

    # Iterate while the left pointer is less than or equal to the right pointer.
    # This ensures we cover all possible pairs and handle the middle element for odd length strings.
    while left <= right:
        # Check if the characters at the current left and right pointers are equal.
        if s[left] == s[right]:
            # If they are equal, we have found the smallest index that satisfies the condition.
            return left
        else:
            # If they are not equal, move the left pointer one step to the right.
            left += 1
            # Move the right pointer one step to the left.
            right -= 1

    # If the loop completes without finding any matching characters, return -1.
    return -1

```