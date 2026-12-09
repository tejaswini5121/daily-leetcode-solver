#include <iostream>
#include <string>
#include <vector>
#include <unordered_set>

/*
 * Problem Summary: Determine if string `sub` can be made a substring of `s` 
 * using allowed character replacements specified in `mappings`.
 * 
 * Link: https://leetcode.com/problems/match-substring-after-replacement/
 * 
 * Approach:
 * 1. Store the allowed mappings in a hash set of pairs or a 2D boolean array 
 *    where `can_replace[u][v]` is true if character `u` can be replaced by character `v`.
 *    A character can always be replaced by itself.
 * 2. Iterate through all possible starting positions in string `s` where a substring 
 *    of length `sub.length()` can fit.
 * 3. For each starting position, check if each character of `sub` can match the 
 *    corresponding character in `s` either directly or via the allowed replacements.
 * 4. If any such window matches completely, return true. If no window matches, return false.
 * 
 * Time Complexity: O(|s| * |sub| + |mappings|)
 * Space Complexity: O(U^2) where U is the size of the character alphabet (around 128 or 256), 
 *                   which is O(1) constant space.
 */

class Solution {
public:
    bool matchReplacement(std::string s, std::string sub, std::vector<std::vector<char>>& mappings) {
        // A 2D boolean array to store if char `u` can be replaced by char `v`.
        // Alphabet size covers standard ASCII characters.
        bool can_replace[128][128] = {false};

        // Every character can be replaced by itself (no change needed)
        for (int i = 0; i < 128; ++i) {
            can_replace[i][i] = true;
        }

        // Populate the mapping rules
        for (const auto& mapping : mappings) {
            char old_c = mapping[0];
            char new_c = mapping[1];
            can_replace[(unsigned char)old_c][(unsigned char)new_c] = true;
        }

        int n = s.length();
        int m = sub.length();

        // Check all possible starting indices in s for the substring sub
        for (int i = 0; i <= n - m; ++i) {
            bool matched = true;
            for (int j = 0; j < m; ++j) {
                char s_char = s[i + j];
                char sub_char = sub[j];
                
                // Check if sub_char can be replaced by s_char
                if (!can_replace[(unsigned char)sub_char][(unsigned char)s_char]) {
                    matched = false;
                    break;
                }
            }
            if (matched) {
                return true;
            }
        }

        return false;
    }
};

int main() {
    Solution solver;
    std::string s = "fool3e7bar";
    std::string sub = "leet";
    std::vector<std::vector<char>> mappings = {{'e','3'}, {'t','7'}, {'t','8'}};
    
    bool result = solver.matchReplacement(s, sub, mappings);
    std::cout << "Result: " << (result ? "true" : "false") << std::endl;
    return 0;
}