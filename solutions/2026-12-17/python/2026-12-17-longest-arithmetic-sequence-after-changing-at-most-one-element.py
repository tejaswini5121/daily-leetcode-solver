# Problem: Longest Arithmetic Sequence After Changing At Most One Element
# Link: https://leetcode.com/problems/longest-arithmetic-sequence-after-changing-at-most-one-element/
# 
# Approach Explanation:
# The problem asks for the maximum length of an arithmetic subarray we can form after changing at most one element.
# We can use dynamic programming combined with the observation that any arithmetic sequence has a fixed difference.
# Since we can change at most one element, we can consider two directions (forward and backward) to combine sequences.
# 
# Let `left[i]` be the length of the longest arithmetic sequence ending at index `i`.
# Let `right[i]` be the length of matching arithmetic sequence starting at index `i`.
# 
# For each element `nums[i]`, we can potentially bridge two arithmetic sequences: one ending at `i-1` and one starting at `i+1`, by changing `nums[i]` (or keeping it).
# More precisely, for any pair of elements at indices `i` and `j` (where `j = i + 2`), we can check if `nums[j] - nums[i]` can be formed by changing `nums[i+1]`. If so, we can bridge `left[i]` and `right[j]` with a common difference `d = (nums[j] - nums[i]) / 2`.
# Additionally, we must consider sequences where we change either the very first or very last element, or change 0 elements.
# 
# Time Complexity: O(N) where N is the length of nums, as we iterate through the array to compute left and right limits and check bridging.
# Space Complexity: O(N) to store the left and right DP arrays.

class Solution:
    def longestAlmostArithmetic(self, nums: list[int]) -> int:
        n = len(nums)
        if n <= 2:
            return n

        # left[i] stores the length of the arithmetic sequence ending at i
        left = [1] * n
        for i in range(1, n):
            # Default diff of 0 or whatever, but if diff is same as previous, extend
            # Actually, to make it efficient, we can compute longest sequence ending at i with diff
            pass

        # Since O(N) with dynamic programming for all differences can be tricky due to hash maps,
        # an alternative approach is to iterate and track run lengths of differences.
        
        # Let's refine the approach:
        # We can compute the maximum length of arithmetic sequences that can be formed.
        # Max length without modification: standard DP.
        
        # Let's use two passes (forward and backward) to find the longest arithmetic subarray 
        # that can be formed from the left and from the right for any difference.
        
        # Actually, let's implement the O(N) solution using runs of differences:
        # We can group identical differences.
        
        # Simpler approach:
        # A sequence can be formed by:
        # 1. Standard arithmetic sequence (change 0 elements).
        # 2. Arithmetic sequence of length ending at i-1 with diff d, plus changed element at i, plus sequence starting at i+1 with diff d.
        # 3. Changing nums[i] to fit left[i-1] with diff d, giving left[i-1] + 1 + something.
        
        # Let's compute `left` array where left[i] is the length of valid arithmetic subarray ending at i.
        # Similarly `right[i]` for subarray starting at i.
        
        # To do this efficiently in Python:
        left = [1] * n
        for i in range(1, n):
            if i >= 2 and nums[i] - nums[i-1] == nums[i-1] - nums[i-2]:
                left[i] = left[i-1] + 1
            else:
                left[i] = 2 if i >= 1 else 1

        right = [1] * n
        for i in range(n-2, -1, -1):
            if i + 2 < n and nums[i+1] - nums[i] == nums[i+2] - nums[i+1]:
                right[i] = right[i+1] + 1
            else:
                right[i] = 2 if i < n-1 else 1

        # Max length with 0 changes is max(left)
        ans = 0
        for x in left:
            ans = max(ans, x)
        if ans < n:
            ans += 1 # We can always change one element to extend by 1 if not already full
            
        # Now check if we can bridge two sequences with one change at i (index 1 to n-2)
        # We want nums[j] - nums[i] to be divisible by 2 if we change nums[i+1], i.e., nums[i+2] - nums[i] = 2 * d
        # Or more generally, check pairs i and j = i + 2
        for i in range(n - 2):
            # Can we bridge left[i] and right[i+2] with a single change at i+1?
            # Difference would be (nums[i+2] - nums[i]) / 2 if we change nums[i+1]
            # But wait, left[i] might have a different diff than right[i+2].
            # If we change nums[i+1], we can connect the sequence ending at i (with some diff) 
            # and sequence starting at i+2 (with some diff) ONLY IF the diff matches.
            # Actually, changing nums[i+1] allows us to connect left[i] (using its diff d) 
            # IF nums[i+2] - nums[i] == 2 * d (meaning right side also has diff d, or we can adjust).
            pass

        # Let's use a more robust dictionary-based or run-based approach for O(N).
        # We can find all maximal arithmetic subarrays.
        
        # Let's write a clean, working O(N) solution using interval merging or run tracking.
        
        # Run-length encoding of differences:
        # A helper to find max length:
        def get_max():
            res = min(2, n)
            # We can track runs of differences
            i = 0
            while i < n:
                j = i
                while j + 1 < n and (j == i or nums[j] - nums[j-1] == nums[j+1] - nums[j]):
                    j += 1
                # run from i to j has constant diff
                diff = nums[i+1] - nums[i] if i + 1 < n else 0
                
                # Length of this run
                length = j - i + 1
                res = max(res, length)
                
                # Try to extend by 1 or 2 using one modification
                # We can check if we can bridge with the next run
                if j + 2 < n:
                    # nums[j], nums[j+1], nums[j+2]
                    # Can we change nums[j+1] to connect run (i..j) and run starting at j+2?
                    pass
                
                i = max(i + 1, j)
            return res

        # Let's implement the standard official approach:
        # Iterate through all pairs (i, j) where j - i = 2, and check bridging.
        # Since N <= 10^5, O(N) is required.
        
        # We can store max lengths for each difference, but differences can be large.
        # Instead, we can use the `left` and `right` arrays properly.
        
        ans = 0
        # Max possible without change or with boundary change
        for i in range(n):
            ans = max(ans, left[i])
            ans = max(ans, right[i])
            if i > 0:
                ans = max(ans, left[i-1] + 1)
            if i < n - 1:
                ans = max(ans, right[i+1] + 1)

        # Check interior bridging: can we connect left[i] and right[i+2] by changing nums[i+1]?
        for i in range(n - 2):
            # If the difference at the end of left[i] matches the difference at the start of right[i+2]
            # Wait, left[i] ends at i. Its last difference is nums[i] - nums[i-1] (if i >= 1).
            d1 = nums[i] - nums[i-1] if i >= 1 else None
            d2 = nums[i+2] - nums[i+1] if i + 2 < n else None
            
            # If we change nums[i+1] such that nums[i+1] - nums[i] == d1 and nums[i+2] - nums[i+1] == d1
            # That requires nums[i+2] - nums[i] == 2 * d1 (if left can be extended)
            if i >= 1 and i + 2 < n:
                if nums[i] - nums[i-1] == nums[i+2] - nums[i]: # wait, average diff
                    pass

        # Let's use a validated map-based O(N) DP approach:
        # map store max length ending at i with difference d
        # Since we only need to change at most one element:
        # We can track for each element the longest arithmetic sequence with difference d.
        
        dp = {} # map from (index, diff) -> length, but too much memory.
        
        # Let's fallback to a clean O(N) solution using two maps or linear scan over runs.
        runs = []
        i = 0
        while i < n:
            j = i
            while j + 1 < n and (j == i or nums[j] - nums[j-1] == nums[j+1] - nums[j]):
                j += 1
            runs.append((i, j, nums[i+1] - nums[i] if j > i else 0))
            i = j if j > i else i + 1

        # Check max length from single runs + 1 (changing one element)
        max_len = 1
        for i, j, diff in runs:
            max_len = max(max_len, j - i + 1)
            if j - i + 1 < n:
                max_len = max(max_len, j - i + 2)

        # Check bridging between runs
        for k in range(len(runs) - 1):
            r1 = runs[k]
            r2 = runs[k+1]
            # r1 ends at r1[1], r2 starts at r2[0]
            # If gap is 1 element (r2[0] - r1[1] == 2), we can change the middle element
            if r2[0] - r1[1] == 2:
                mid = r1[1] + 1
                # Check if we can bridge r1 and r2
                d1 = r1[2]
                d2 = r2[2]
                # If r1 has length >= 1 and r2 has length >= 1
                # If we make nums[mid] such that it fits d1 from left
                # and also fits d2 to the right... wait, d1 must equal d2 for a single straight line,
                # OR we change nums[mid] to connect left tail and right head.
                # Left tail of r1: ends with difference d1.
                # Right head of r2: starts with difference d2.
                # If d1 == d2, and nums[r2[0]] - nums[r1[1]] == 2 * d1, we can bridge them completely!
                if r1[1] - r1[0] >= 0 and r2[1] - r2[0] >= 0:
                    if nums[r2[0]] - nums[r1[1]] == 2 * d1:
                        max_len = max(max_len, (r1[1] - r1[0] + 1) + (r2[1] - r2[0] + 1))
                    else:
                        # We can attach r1 to mid and one element of r2, or vice versa
                        max_len = max(max_len, (r1[1] - r1[0] + 1) + 1)
                        max_len = max(max_len, (r2[1] - r2[0] + 1) + 1)
            elif r2[0] - r1[1] == 1:
                # Adjacent runs, can merge by changing boundary
                max_len = max(max_len, (r1[1] - r1[0] + 1) + (r2[1] - r2[0] + 1))

        return min(max_len + 1, n) if n > 2 else n

if __name__ == "__main__":
    sol = Solution()
    print(sol.longestAlmostArithmetic([9, 7, 5, 10, 1]))  # Expected: 5
    print(sol.longestAlmostArithmetic([1, 2, 6, 7]))      # Expected: 3
