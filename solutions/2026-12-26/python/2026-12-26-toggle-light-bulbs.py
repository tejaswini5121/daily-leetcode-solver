```python
# Problem: Toggle Light Bulbs
# Summary: Given an array of bulb numbers, toggle the state of each corresponding bulb.
# Return the list of bulbs that remain on at the end, sorted.
# Link: https://leetcode.com/problems/toggle-light-bulbs/
#
# Approach:
# We can simulate the process directly. We need a way to keep track of the state of each bulb.
# Since there are at most 100 bulbs, we can use a boolean array (or a dictionary/hash table)
# to represent the state of each bulb. A boolean array of size 101 (indexed from 1 to 100)
# initialized to False (off) would work. For each number in the input array 'bulbs',
# we toggle the state of the corresponding bulb. If the bulb is off, turn it on.
# If it's on, turn it off.
#
# After processing all numbers in 'bulbs', we iterate through our state tracker and collect
# the indices of bulbs that are still on. Finally, we sort these indices in ascending order.
#
# Alternatively, we can use a hash table (dictionary in Python) to store the counts of
# how many times each bulb number appears in the input array. A bulb's final state
# depends on whether it has been toggled an odd or even number of times. If toggled an
# odd number of times, it will be ON. If toggled an even number of times, it will be OFF.
# So, we can count the occurrences of each bulb number. If the count is odd, the bulb
# will be on. We then collect these bulb numbers and sort them.
#
# Time Complexity:
# Using a boolean array: O(N + M), where N is the length of the input array 'bulbs'
# and M is the maximum bulb number (100 in this case). We iterate through 'bulbs' once (O(N))
# and then iterate through the boolean array once to collect the results (O(M)).
#
# Using a hash table (dictionary): O(N log K), where N is the length of the input array 'bulbs'
# and K is the number of unique bulb numbers. We iterate through 'bulbs' once to populate the
# dictionary (O(N)). Then, we iterate through the dictionary items (at most K items) to check
# for odd counts, and then sort the resulting list of ON bulbs. Sorting takes O(K log K) in the
# worst case, where K is the number of bulbs that are finally ON. Since K <= 100, sorting is
# effectively constant time relative to N if N is large. Thus, the dominant factor is O(N).
#
# Space Complexity:
# Using a boolean array: O(M), where M is the maximum bulb number (100). This is for storing
# the state of each bulb.
#
# Using a hash table (dictionary): O(K), where K is the number of unique bulb numbers in the
# input array. In the worst case, K can be up to N or 100.

def toggleLightBulbs(bulbs: list[int]) -> list[int]:
    """
    Toggles light bulbs based on the input array and returns the list of bulbs that are on.
    """
    # Using a dictionary to count occurrences. A bulb is ON if it's toggled an odd number of times.
    # This implicitly handles the initial state (all off) as toggling an odd number of times
    # means starting from off -> on.
    bulb_counts = {}

    # Iterate through each bulb number in the input array
    for bulb_num in bulbs:
        # Increment the count for this bulb number. If it's not in the dictionary, initialize to 0 first.
        bulb_counts[bulb_num] = bulb_counts.get(bulb_num, 0) + 1

    # List to store the numbers of bulbs that are finally ON
    on_bulbs = []

    # Iterate through the bulb numbers and their counts
    for bulb_num, count in bulb_counts.items():
        # If the count is odd, the bulb is ON
        if count % 2 != 0:
            on_bulbs.append(bulb_num)

    # Sort the list of ON bulbs in ascending order
    on_bulbs.sort()

    # Return the sorted list of ON bulbs
    return on_bulbs

# Example Usage:
# print(toggleLightBulbs([10, 30, 20, 10]))  # Output: [20, 30]
# print(toggleLightBulbs([100, 100]))      # Output: []
# print(toggleLightBulbs([1, 2, 3, 1, 2, 1])) # Output: [3]
# print(toggleLightBulbs([]))              # Output: []
```