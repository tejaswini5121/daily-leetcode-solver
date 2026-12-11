# Problem: Subsequence After One Replacement
# Link: https://leetcode.com/problems/subsequence-after-one-replacement/
#
# Approach Explanation:
# We want to determine if we can make string `s` a subsequence of `t` by changing at most one character in `s`.
# 1. First, we can find the maximum prefix of `s` that is already a subsequence of `t` using a two-pointer greedy approach. Let this match up to index `i`.
# 2. Similarly, we can find the maximum suffix of `s` that is a subsequence of `t` by matching from the end of `s` and `t`. Let this match from index `j` to the end of `s`.
# 3. If the unmatched middle part of `s` (from index `i+1` to `j-1`) has a length of 1 or 0, we can use our single allowed replacement on that single character (or no replacement if length is 0) to bridge the prefix and suffix matches.
# 4. Alternatively, if `s` can already be formed as a subsequence of `t` without any replacements (i.e., `i == len(s) - 1`), then the answer is also true.
# 5. More simply, we can just check if we can match `s` in `t` allowing at most one mismatch. We can precalculate for each position in `s` the earliest index in `t` it can match, and use DP or two pointers to find the answer efficiently.
# 
# Time Complexity: O(N + M) where N = len(s) and M = len(t), using a two-pointer greedy approach.
# Space Complexity: O(1) auxiliary space beyond the input storage.

class Solution:
    def canMakeSubsequenceAfterReplacement(self, s: str, t: str) -> bool:
        n, m = len(s), len(t)
        
        # Find the longest prefix of s that is a subsequence of t
        i = 0
        j = 0
        while i < n and j < m:
            if s[i] == t[j]:
                i += 1
            j += 1
        
        # If s is already a subsequence of t
        if i == n:
            return True
            
        # i is now the index of the first character in s that could NOT be matched.
        # We are allowed to replace s[i] with any character.
        # To make s[i] match, we just need to consume one character from t at or after our current position in t.
        # Wait, the problem says we can choose AT MOST ONE index in s and replace it.
        # If we replace s[i], we consume t[j] (since we stopped when s[i] didn't match t[j], 
        # actually the greedy matcher stopped advancing i when it couldn't find a match, 
        # but j might have reached m or stopped).
        
        # Let's refine the two-pointer approach:
        # Find the longest prefix of s matched in t. Let the match end at t_index `p`.
        # Find the longest suffix of s matched in t from the right. Let it start at t_index `q` (where `q > p`).
        # If the gap between the matched prefix and suffix in s is <= 1, we can bridge it with our single replacement.
        
        # Forward pass: match as much of s as possible from the left in t
        match_left = 0
        t_idx = 0
        for s_idx in range(n):
            while t_idx < m and t[t_idx] != s[s_idx]:
                t_idx += 1
            if t_idx < m:
                match_left = s_idx + 1
                t_idx += 1
            else:
                break
                
        if match_left == n:
            return True
            
        # Backward pass: match as much of s as possible from the right in t
        match_right = n - 1
        t_idx = m - 1
        for s_idx in range(n - 1, -1, -1):
            while t_idx >= 0 and t[t_idx] != s[s_idx]:
                t_idx -= 1
            if t_idx >= 0:
                match_right = s_idx - 1
                t_idx -= 1
            else:
                break
                
        # If the unmatched gap between match_left and match_right has length <= 1,
        # we can replace that single character in s.
        # Unmatched range in s is from index `match_left` to `match_right`.
        if match_right - match_left <= 1:
            return True
            
        return False

# Test the solution
if __name__ == "__main__":
    sol = Solution()
    print(sol.canMakeSubsequenceAfterReplacement("cat", "chat"))  # Expected: True
    print(sol.canMakeSubsequenceAfterReplacement("plane", "apple")) # Expected: False