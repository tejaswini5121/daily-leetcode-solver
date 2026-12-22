// Problem: Minimum Deletions for At Most K Distinct Characters
// Link: https://leetcode.com/problems/minimum-deletions-for-at-most-k-distinct-characters/
//
// Approach:
// The problem asks for the minimum number of deletions to have at most k distinct characters.
// This means we need to keep characters such that the count of unique characters is <= k.
// To minimize deletions, we should aim to keep the characters that appear most frequently.
//
// 1. Count Character Frequencies: First, we count the frequency of each character in the input string `s`.
//    A hash map (or an array of size 26 for lowercase English letters) can be used for this.
//
// 2. Store Frequencies in a List: We extract the frequencies of all distinct characters into a list.
//
// 3. Sort Frequencies: To minimize deletions, we want to remove characters with the lowest frequencies first
//    if we have more than k distinct characters. So, we sort the list of frequencies in ascending order.
//
// 4. Calculate Deletions: If the number of distinct characters (i.e., the size of the frequency list)
//    is already less than or equal to k, no deletions are needed, and the answer is 0.
//    If the number of distinct characters is greater than k, we need to remove `num_distinct_chars - k` characters.
//    To minimize deletions, we should remove characters that have the smallest frequencies.
//    Therefore, we iterate through the sorted frequency list and sum up the frequencies of the first
//    `num_distinct_chars - k` characters. This sum represents the minimum number of deletions required.
//
// Time Complexity:
// - Counting frequencies: O(N), where N is the length of the string `s`.
// - Storing frequencies: O(D), where D is the number of distinct characters (at most 26).
// - Sorting frequencies: O(D log D). Since D is at most 26, this is effectively O(1).
// - Calculating deletions: O(D).
// Therefore, the overall time complexity is dominated by counting frequencies, which is O(N).
//
// Space Complexity:
// - Frequency map/array: O(D) or O(1) since D is at most 26.
// - List of frequencies: O(D) or O(1).
// Therefore, the overall space complexity is O(1).

#include <iostream>
#include <string>
#include <vector>
#include <unordered_map>
#include <algorithm>
#include <numeric>

class Solution {
public:
    int minDeletions(std::string s, int k) {
        // 1. Count Character Frequencies
        std::unordered_map<char, int> freqMap;
        for (char c : s) {
            freqMap[c]++;
        }

        // 2. Store Frequencies in a List
        std::vector<int> frequencies;
        for (auto const& [key, val] : freqMap) {
            frequencies.push_back(val);
        }

        // 3. Sort Frequencies
        std::sort(frequencies.begin(), frequencies.end());

        // 4. Calculate Deletions
        int deletions = 0;
        int distinctChars = frequencies.size();

        // If we already have k or fewer distinct characters, no deletions are needed.
        if (distinctChars <= k) {
            return 0;
        }

        // If we have more than k distinct characters, we need to remove
        // (distinctChars - k) types of characters. To minimize deletions,
        // we remove the characters with the smallest frequencies.
        int charsToRemove = distinctChars - k;
        for (int i = 0; i < charsToRemove; ++i) {
            deletions += frequencies[i]; // Summing up the frequencies of the least frequent characters
        }

        return deletions;
    }
};

// int main() {
//     Solution sol;
//
//     // Example 1
//     std::string s1 = "abc";
//     int k1 = 2;
//     std::cout << "Input: s = \"" << s1 << "\", k = " << k1 << std::endl;
//     std::cout << "Output: " << sol.minDeletions(s1, k1) << std::endl; // Expected: 1
//
//     // Example 2
//     std::string s2 = "aabb";
//     int k2 = 2;
//     std::cout << "Input: s = \"" << s2 << "\", k = " << k2 << std::endl;
//     std::cout << "Output: " << sol.minDeletions(s2, k2) << std::endl; // Expected: 0
//
//     // Example 3
//     std::string s3 = "yyyzz";
//     int k3 = 1;
//     std::cout << "Input: s = \"" << s3 << "\", k = " << k3 << std::endl;
//     std::cout << "Output: " << sol.minDeletions(s3, k3) << std::endl; // Expected: 2
//
//     // Additional Test Case
//     std::string s4 = "aaabbbcccddd";
//     int k4 = 2;
//     std::cout << "Input: s = \"" << s4 << "\", k = " << k4 << std::endl;
//     std::cout << "Output: " << sol.minDeletions(s4, k4) << std::endl; // Expected: 6 (remove 3 'c's and 3 'd's, or vice versa)
//
//     std::string s5 = "ceabaacb";
//     int k5 = 2;
//     std::cout << "Input: s = \"" << s5 << "\", k = " << k5 << std::endl;
//     std::cout << "Output: " << sol.minDeletions(s5, k5) << std::endl; // Expected: 2 (a:4, c:2, b:2, e:1. Keep 'a' and 'b'/'c'. Remove 'e' and one of 'b'/'c' i.e. 1+2 = 3 or 1+2=3. Wait, keep a and c. remove e,b (1+2=3). Keep a and b. remove e,c (1+2=3). Keep b and c. remove e,a (1+4=5). Smallest freq: e (1), b(2), c(2), a(4). To keep 2 distinct: Remove e(1) and b(2) or c(2). Total 3. Example: Keep a and c. a:4, c:2. Total 6 chars. Delete e:1, b:2. Total 3 deletions. Hmm, the example says 1 deletion for abc k=2. My logic is to remove all occurrences of some characters. If I remove all 'c' from "abc", I get "ab", which has 2 distinct chars. 1 deletion. If I remove all 'b', I get "ac", 2 distinct. 1 deletion. If I remove all 'a', I get "bc", 2 distinct. 1 deletion.
//     // The logic is sound. For s5="ceabaacb", freq: a:4, c:2, b:2, e:1. Sorted freqs: [1, 2, 2, 4]. Distinct chars = 4. k=2. Need to remove 4-2=2 types of characters. Remove the 2 smallest: 1 (e) + 2 (b or c) = 3 deletions.
//     // Let's re-check example 1: s="abc", k=2. Freqs: a:1, b:1, c:1. Sorted freqs: [1, 1, 1]. Distinct = 3. k=2. Remove 3-2=1 type of character. Smallest freq is 1. So delete 1 character. Output 1. Correct.
//     // Example 3: s="yyyzz", k=1. Freqs: y:3, z:2. Sorted freqs: [2, 3]. Distinct = 2. k=1. Remove 2-1=1 type of character. Smallest freq is 2. Delete 2 characters. Output 2. Correct.
//     // For s5="ceabaacb", k=2. Freqs: a:4, c:2, b:2, e:1. Sorted freqs: [1, 2, 2, 4]. Distinct=4. k=2. Remove 4-2=2 characters. Sum of smallest 2 freqs = 1 (e) + 2 (b or c) = 3. So the output for s5 should be 3.
//
//     return 0;
// }
```