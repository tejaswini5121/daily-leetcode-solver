// Problem Summary: Determine if string s can become a subsequence of string t by replacing at most one character in s.
// Link: https://leetcode.com/problems/subsequence-after-one-replacement/
//
// Approach:
// We need to check if we can match s as a subsequence of t, allowing at most one mismatch that can be "fixed" via replacement.
// 1. First, find the longest prefix of s that is a subsequence of t using a greedy two-pointer approach (say, matching up to index `i`).
// 2. Similarly, find the longest suffix of s that is a subsequence of t starting from the end (say, matching from index `j` to the end of s).
// 3. If the matched prefix and suffix overlap or meet (i.e., `i >= j - 1`), it means we can form s as a subsequence of t either with 0 replacements (complete match) or by replacing at most one character (the one between the prefix and suffix).
// 
// Time Complexity: O(N + M) where N is the length of s and M is the length of t, because we traverse both strings with pointers.
// Space Complexity: O(1) auxiliary space.

#include <iostream>
#include <string>
#include <vector>

class Solution {
public:
    bool canMakeSubsequence(string s, string t) {
        int n = s.length();
        int m = t.length();
        
        // Find the longest prefix of s that is a subsequence of t
        int i = 0; // pointer for s
        int j = 0; // pointer for t
        while (i < n && j < m) {
            if (s[i] == t[j]) {
                i++;
            }
            j++;
        }
        // After this loop, 'i' represents the length of the longest prefix of s 
        // that can be matched as a subsequence of t.
        
        // If the entire string s is already a subsequence of t, return true.
        if (i == n) {
            return true;
        }
        
        // Find the longest suffix of s that is a subsequence of t
        int s_end = n - 1;
        int t_end = m - 1;
        while (s_end >= 0 && t_end >= 0) {
            if (s[s_end] == t[t_end]) {
                s_end--;
            }
            t_end--;
        }
        // 's_end' is the last index in s from the right that could NOT be matched 
        // from the end. The suffix from `s_end + 1` to `n - 1` is matched.
        
        // We can make s a subsequence with at most one replacement if the matched 
        // prefix [0, i-1] and the matched suffix [s_end + 1, n-1] cover enough of s 
        // such that at most one character is left unmatched between them.
        // Specifically, if the prefix ends at index `i-1` and the suffix starts at index `s_end + 1`,
        // the gap is between `i` and `s_end`. If `i > s_end`, the matched parts overlap 
        // or meet, meaning 0 or 1 replacement is sufficient.
        return i > s_end;
    }
};

int main() {
    Solution solver;
    
    // Example 1
    std::string s1 = "cat";
    std::string t1 = "chat";
    std::cout << "Example 1: " << (solver.canMakeSubsequence(s1, t1) ? "true" : "false") << " (Expected: true)" << std::endl;
    
    // Example 2
    std::string s2 = "plane";
    std::string t2 = "apple";
    std::cout << "Example 2: " << (solver.canMakeSubsequence(s2, t2) ? "true" : "false") << " (Expected: false)" << std::endl;
    
    return 0;
}