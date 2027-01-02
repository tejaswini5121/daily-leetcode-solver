// Problem: Second Largest Digit in a String
// Link: https://leetcode.com/problems/second-largest-digit-in-a-string/
// Approach: Iterate through the string, and for each character, check if it's a digit.
// If it's a digit, convert it to an integer and store it in a set to keep track of unique digits.
// After iterating through the entire string, if the set contains at least two elements,
// sort the elements in descending order and return the second element.
// Otherwise, return -1.
// Time Complexity: O(N) where N is the length of the string. We iterate through the string once.
// The insertion into the set takes O(log K) on average, where K is the number of unique digits (at most 10).
// Sorting the set takes O(K log K) which is constant time as K <= 10.
// Space Complexity: O(K) where K is the number of unique digits. In the worst case, we store up to 10 unique digits in the set. This is O(1) constant space.

#include <iostream>
#include <string>
#include <set>
#include <vector>
#include <algorithm>

class Solution {
public:
    int secondLargest(std::string s) {
        // Use a set to store unique digits encountered in the string.
        // A set automatically handles uniqueness and keeps elements sorted.
        std::set<int> uniqueDigits;

        // Iterate through each character in the input string 's'.
        for (char c : s) {
            // Check if the current character 'c' is a digit.
            if (std::isdigit(c)) {
                // If it's a digit, convert it to an integer.
                // Subtracting '0' from a character digit gives its integer value.
                int digit = c - '0';
                // Insert the digit into the set.
                // If the digit is already present, std::set will not insert a duplicate.
                uniqueDigits.insert(digit);
            }
        }

        // After processing the entire string, check the size of the set.
        // If the set contains fewer than 2 unique digits, there's no second largest digit.
        if (uniqueDigits.size() < 2) {
            // Return -1 as per the problem statement.
            return -1;
        } else {
            // If there are 2 or more unique digits, we need to find the second largest.
            // std::set stores elements in ascending order.
            // To get the second largest, we can convert the set to a vector,
            // sort it in descending order, and take the second element.

            // Create a vector from the elements of the set.
            std::vector<int> sortedDigits(uniqueDigits.begin(), uniqueDigits.end());

            // Sort the vector in descending order.
            // std::greater<int>() is a comparator for descending sort.
            std::sort(sortedDigits.begin(), sortedDigits.end(), std::greater<int>());

            // The second largest digit will be at index 1 (0-indexed).
            return sortedDigits[1];
        }
    }
};

/*
// Example Usage (for testing purposes, not part of the LeetCode submission structure)
int main() {
    Solution sol;
    std::cout << "Example 1 Input: \"dfa12321afd\"" << std::endl;
    std::cout << "Example 1 Output: " << sol.secondLargest("dfa12321afd") << std::endl; // Expected: 2

    std::cout << "Example 2 Input: \"abc1111\"" << std::endl;
    std::cout << "Example 2 Output: " << sol.secondLargest("abc1111") << std::endl; // Expected: -1

    std::cout << "Example 3 Input: \"a0a0\"" << std::endl;
    std::cout << "Example 3 Output: " << sol.secondLargest("a0a0") << std::endl; // Expected: -1 (only one unique digit 0)

    std::cout << "Example 4 Input: \"aaa9\"" << std::endl;
    std::cout << "Example 4 Output: " << sol.secondLargest("aaa9") << std::endl; // Expected: -1 (only one unique digit 9)

    std::cout << "Example 5 Input: \"abc123xyz\"" << std::endl;
    std::cout << "Example 5 Output: " << sol.secondLargest("abc123xyz") << std::endl; // Expected: 2

    return 0;
}
*/