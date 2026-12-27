```cpp
// Problem: Traffic Signal Color
// Summary: Determine the color of a traffic signal based on its remaining timer.
// Link: https://leetcode.com/problems/traffic-signal-color/
// Approach:
// This problem can be solved by directly checking the given conditions for the 'timer' value.
// We use a series of if-else if statements to evaluate the 'timer' against the specified thresholds
// for "Green", "Orange", and "Red" signals. If none of these conditions are met, we return "Invalid".
//
// Time Complexity: O(1)
// The solution involves a constant number of comparisons, regardless of the input 'timer' value.
//
// Space Complexity: O(1)
// The solution uses a constant amount of extra space to store variables and the return string.
#include <string>
#include <iostream>

class Solution {
public:
    // Function to determine the traffic signal color based on the remaining timer.
    std::string trafficSignalColor(int timer) {
        // Check if the timer is exactly 0, which corresponds to a "Green" signal.
        if (timer == 0) {
            return "Green";
        }
        // Check if the timer is exactly 30, which corresponds to an "Orange" signal.
        else if (timer == 30) {
            return "Orange";
        }
        // Check if the timer is greater than 30 and less than or equal to 90,
        // which corresponds to a "Red" signal.
        else if (timer > 30 && timer <= 90) {
            return "Red";
        }
        // If none of the above conditions are met, the signal state is "Invalid".
        else {
            return "Invalid";
        }
    }
};

/*
// Example Usage:
int main() {
    Solution sol;
    int timer1 = 60;
    std::cout << "Timer: " << timer1 << ", Signal: " << sol.trafficSignalColor(timer1) << std::endl; // Expected: Red

    int timer2 = 5;
    std::cout << "Timer: " << timer2 << ", Signal: " << sol.trafficSignalColor(timer2) << std::endl; // Expected: Invalid

    int timer3 = 0;
    std::cout << "Timer: " << timer3 << ", Signal: " << sol.trafficSignalColor(timer3) << std::endl; // Expected: Green

    int timer4 = 30;
    std::cout << "Timer: " << timer4 << ", Signal: " << sol.trafficSignalColor(timer4) << std::endl; // Expected: Orange

    int timer5 = 90;
    std::cout << "Timer: " << timer5 << ", Signal: " << sol.trafficSignalColor(timer5) << std::endl; // Expected: Red
    
    int timer6 = 91;
    std::cout << "Timer: " << timer6 << ", Signal: " << sol.trafficSignalColor(timer6) << std::endl; // Expected: Invalid

    int timer7 = 31;
    std::cout << "Timer: " << timer7 << ", Signal: " << sol.trafficSignalColor(timer7) << std::endl; // Expected: Red

    return 0;
}
*/
```