#include <iostream>
#include <string>

/*
 * Problem: First Matching Character From Both Ends
 * Link: https://leetcode.com/problems/first-matching-character-from-both-ends/
 * 
 * Approach Explanation:
 * We need to find the smallest index `i` such that the character at index `i` 
 * equals the character at index `n - i - 1`. Since we want the *smallest* index, 
 * we can simply iterate `i` from 0 up to `n - 1` and check the condition. 
 * The first index that satisfies the condition is returned. 
 * If the loop finishes without finding any, we return -1.
 * 
 * Time Complexity: O(n) where n is the length of the string, as we iterate through 
 * the string at most once.
 * Space Complexity: O(1) as we only use a constant amount of extra space.
 */

class Solution {
public:
    int firstMatchingIndex(std::string s) {
        int n = s.length();
        
        // Iterate through each index from left to right to find the first match
        for (int i = 0; i < n; ++i) {
            // Check if the character at index i matches the corresponding character from the end
            if (s[i] == s[n - i - 1]) {
                return i; // Return the first matching index
            }
        }
        
        // If no matching index is found, return -1
        return -1;
    }
};

int main() {
    Solution solution;
    
    // Test Example 1
    std::string s1 = "abcacbd";
    std::cout << "Input: " << s1 << "\n";
    std::cout << "Output: " << solution.firstMatchingIndex(s1) << " (Expected: 1)\n\n";
    
    // Test Example 2
    std::string s2 = "abc";
    std::cout << "Input: " << s2 << "\n";
    std::cout << "Output: " << solution.firstMatchingIndex(s2) << " (Expected: 1)\n\n";
    
    // Test Example 3
    std::string s3 = "abcdab";
    std::cout << "Input: " << s3 << "\n";
    std::cout << "Output: " << solution.firstMatchingIndex(s3) << " (Expected: -1)\n";
    
    return 0;
}