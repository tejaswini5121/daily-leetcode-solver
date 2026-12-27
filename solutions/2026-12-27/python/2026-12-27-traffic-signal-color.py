```python
# Problem Summary:
# Determine the color of a traffic signal based on the remaining time.
# Link: https://leetcode.com/problems/traffic-signal-color/
#
# Approach:
# This problem involves simple conditional logic. We will check the 'timer'
# value against the specified conditions:
# 1. If timer is 0, return "Green".
# 2. If timer is 30, return "Orange".
# 3. If timer is greater than 30 and less than or equal to 90, return "Red".
# 4. If none of the above conditions are met, return "Invalid".
#
# Time Complexity: O(1)
# The solution involves a fixed number of comparisons, making the time complexity constant.
#
# Space Complexity: O(1)
# The solution uses a fixed amount of memory regardless of the input size,
# resulting in constant space complexity.

def traffic_signal_color(timer: int) -> str:
    """
    Determines the color of the traffic signal based on the remaining time.

    Args:
        timer: An integer representing the remaining time in seconds.

    Returns:
        A string representing the current state of the signal ("Green", "Orange", "Red", or "Invalid").
    """
    # Check if the timer is 0, indicating a "Green" light.
    if timer == 0:
        return "Green"
    # Check if the timer is 30, indicating an "Orange" light.
    elif timer == 30:
        return "Orange"
    # Check if the timer is between 30 (exclusive) and 90 (inclusive), indicating a "Red" light.
    elif 30 < timer <= 90:
        return "Red"
    # If none of the specific conditions are met, the signal state is "Invalid".
    else:
        return "Invalid"

# Example Usage:
# print(traffic_signal_color(60)) # Expected Output: "Red"
# print(traffic_signal_color(5))  # Expected Output: "Invalid"
# print(traffic_signal_color(0))  # Expected Output: "Green"
# print(traffic_signal_color(30)) # Expected Output: "Orange"
# print(traffic_signal_color(90)) # Expected Output: "Red"
# print(traffic_signal_color(91)) # Expected Output: "Invalid"
```