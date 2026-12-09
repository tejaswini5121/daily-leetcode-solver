# Problem: Match Substring After Replacement
# Link: https://leetcode.com/problems/match-substring-after-replacement/
#
# Approach Explanation:
# 1. We want to check if `sub` can become a substring of `s` after applying allowed character replacements from `mappings`.
# 2. First, we precompute a mapping structure. Since each character in `sub` can be replaced to several other characters,
#    we can use a hash set or a 2D boolean array to represent valid replacements. `can_replace[c1][c2]` will be True 
#    if `c1` can be replaced by `c2` (or if `c1 == c2`).
# 3. The length of `sub` must be less than or equal to the length of `s`. We can slide a window of length `sub.length` over `s`.
# 4. For each starting position in `s`, we check if every character in the window can match the corresponding character in `sub`
#    using our precomputed replacement rules.
# 5. If any window matches, we return True. If no window matches after checking all possible starting positions, we return False.
#
# Time Complexity:
# - Precomputing mappings: O(M), where M is the number of mappings.
# - Sliding window: There are at most O(N - K + 1) starting positions, where N is length of `s` and K is length of `sub`.
# - Checking each window takes O(K) time.
# - Total Time Complexity: O(N * K + M), which easily passes given N, K <= 5000 and M <= 1000.
#
# Space Complexity:
# - O(U^2) where U is the size of the character set (alphanumerics), which is constant (~62 characters).
# - Total Space Complexity: O(1) auxiliary space (ignoring input/output storage).

class Solution:
    def matchReplacement(self, s: str, sub: str, mappings: list[list[str]]) -> bool:
        from collections import defaultdict

        # Initialize a mapping structure to store allowed replacements.
        # allowed[u] will contain the set of characters that 'u' can be replaced with.
        allowed = defaultdict(set)
        for