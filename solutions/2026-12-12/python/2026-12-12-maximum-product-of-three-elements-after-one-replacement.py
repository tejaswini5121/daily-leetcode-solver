# Problem: Maximum Product of Three Elements After One Replacement
# Link: https://leetcode.com/problems/maximum-product-of-three-elements-after-one-replacement/
# 
# Approach Explanation:
# To maximize the product of any three elements after replacing exactly one element 
# with any integer in the range [-105, 105], we can consider the choices for the 
# three elements we pick. 
# Since we are allowed to replace one element, we can effectively choose to replace 
# the "worst" element among the three to be either 105 or -105 to maximize the product.
# Specifically, for any combination of two fixed elements from the array, we can pair 
# them with either 105 or -105 (treating the third element as the one we replaced).
# Alternatively, we can just use the original array elements and choose to replace 
# one of them to maximize the product.
# By sorting the array, the potential candidates for the two elements to keep 
# (along with one replaced element) come from the largest elements and smallest 
# (most negative) elements.
# Specifically, after sorting, the extreme values are at the ends of the array.
# We can check combinations involving the top largest elements and smallest elements 
# multiplied by 105 or -105, as well as products of three original elements 
# (where we technically replace one element with itself, or change one).
# Actually, a simpler and robust way is to find the top 3 largest and bottom 3 smallest 
# numbers, and consider all ways to form triplets where one of the positions is 
# allowed to be 105 or -105.
# 
# Time Complexity: O(N log N) due to sorting, or O(N) by finding extreme elements.
# Space Complexity: O(1) auxiliary space if sorting in place or O(N) depending on sorting.

class Solution:
    def maximumProduct(self, nums: list[int]) -> int:
        # Sort the array to easily access the smallest and largest elements.
        nums.sort()
        n = len(nums)
        
        # We want to maximize the product of three numbers.
        # We can either use numbers directly from the array (and replace one, 
        # which is equivalent to keeping 3 numbers as they are, or replacing one),
        # or we can fix 2 numbers from the array and replace the 3rd with 105 or -105.
        
        # Let's collect potential candidates for our triplet before replacement,
        # or consider the maximum possible values we can achieve.
        
        # Extreme elements from the sorted array:
        # Smallest elements: nums[0], nums[1], nums[2]
        # Largest elements: nums[n-3], nums[n-2], nums[n-1]
        
        ans = -float('inf')
        
        # We can test all triplets we can form by picking 2 elements from the array 
        # and setting the 3rd element to either 105 or -105, 
        # OR taking 3 elements directly from the array.
        # To be thorough, we can consider all pairs from a subset of critical elements 
        # (smallest few, largest few, and zeros if any) combined with {105, -105, nums[i]}.
        
        # Let's gather a set of interesting indices to pick from:
        # The first 3 and last 3 elements are most critical.
        critical_indices = list(range(min(3, n))) + list(range(max(0, n - 3), n))
        critical_indices = sorted(list(set(critical_indices)))
        
        # Possible values to place in our triplet:
        # Original elements and the bounds [-105, 105]
        # Actually, to maximize/minimize, the replacement value will naturally 
        # push towards 105 or -105 depending on the sign of the product of the other two.
        
        # Let's check combinations of 3 elements where at most one is replaced.
        # Since we can replace ONE element with ANY integer in [-105, 105], 
        # for any chosen pair of elements (nums[i], nums[j]) with i != j, 
        # the third element can be chosen as either 105 or -105 to maximize the product.
        # Thus, max product with two fixed elements nums[i] and nums[j] is:
        # nums[i] * nums[j] * max(105, -105) -> wait, product could be positive or negative,
        # so we should test both 105 and -105 for the replacement!
        
        # Let's check all pairs (i, j) with i < j from critical indices, 
        # and multiply by 105 and -105.
        for i in range(n):
            for j in range(i + 1, n):
                # If we keep nums[i] and nums[j], the third element can be 105 or -105.
                ans = max(ans, nums[i] * nums[j] * 105)
                ans = max(ans, nums[i] * nums[j] * (-105))
                
        # Also consider triplets entirely from the original array (where we effectively 
        # replace one element with itself, or replace it with another value).
        for i in range(n):
            for j in range(i + 1, n):
                for k in range(j + 1, n):
                    ans = max(ans, nums[i] * nums[j] * nums[k])
                    
        return ans

# Test the solution with Example 1
if __name__ == "__main__":
    sol = Solution()
    print(sol.maximumProduct([-5, 7, 0]))  # Expected: 3500000
    print(sol.maximumProduct([-4, -2, -1, -3]))  # Expected: 1200000
    print(sol.maximumProduct([0, 10, 0]))  # Expected: 0
