// Problem: Kth Distinct String in an Array
// Link: https://leetcode.com/problems/kth-distinct-string-in-an-array/
// Approach: Use a hash map (unordered_map in C++) to store the frequency of each string.
// Iterate through the array once to populate the frequency map.
// Then, iterate through the array again. For each string, check its frequency in the map.
// If the frequency is 1, it's a distinct string. Decrement k.
// If k becomes 0, we have found the kth distinct string, so return it.
// If we iterate through the entire array and don't find the kth distinct string, return an empty string.
// Time Complexity: O(N), where N is the number of strings in the array. This is because we iterate through the array twice.
// Space Complexity: O(M), where M is the number of unique strings in the array. This is for storing the frequencies in the hash map. In the worst case, all strings are unique.

#include <iostream>
#include <vector>
#include <string>
#include <unordered_map>

class Solution {
public:
    std::string kthDistinct(std::vector<std::string>& arr, int k) {
        // Use an unordered_map to store the frequency of each string.
        // Key: string, Value: count of occurrences.
        std::unordered_map<std::string, int> freqMap;

        // First pass: Populate the frequency map.
        // Iterate through each string in the input array.
        for (const std::string& str : arr) {
            // Increment the count for the current string in the map.
            // If the string is not yet in the map, it will be added with a count of 1.
            freqMap[str]++;
        }

        // Second pass: Find the kth distinct string.
        // Iterate through the array again to maintain the original order.
        for (const std::string& str : arr) {
            // Check if the current string's frequency is exactly 1.
            if (freqMap[str] == 1) {
                // If it's a distinct string, decrement k.
                k--;
                // If k becomes 0, this is the kth distinct string we are looking for.
                if (k == 0) {
                    // Return this distinct string.
                    return str;
                }
            }
        }

        // If we finish iterating through the array and haven't found the kth distinct string
        // (i.e., k did not reach 0), it means there are fewer than k distinct strings.
        // In this case, return an empty string as per the problem statement.
        return "";
    }
};
