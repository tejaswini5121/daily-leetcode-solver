#include <vector>
#include <algorithm>
#include <iostream>

/*
 * Problem Summary: Find the maximum product of any three elements from an array after replacing exactly one element with any integer in [-105, 105].
 * Link: https://leetcode.com/problems/maximum-product-of-three-elements-after-one-replacement/
 *
 * Approach:
 * To maximize the product of three elements after replacing one element, we can consider two main scenarios:
 * 1. We keep two elements as they are, and replace the third element with the optimal boundary value (-105 or 105).
 *    To get the maximum product when multiplying two existing elements by a large replacement value (105 or -105),
 *    we should pick two elements whose absolute product is as large as possible. This means either:
 *    - The two largest positive numbers.
 *    - The two smallest negative numbers (since negative * negative = positive, which then multiplies with 105).
 *    - One very large positive and one very small negative (which multiplies with -105).
 * 2. We keep all three elements as they are without replacing any (or replacing an irrelevant one with a value that doesn't change the product choice, which is equivalent to standard max product of 3 elements).
 * 
 * More specifically, by sorting the array, the most promising candidates for the two untouched elements are:
 * - The two largest numbers (nums[n-1], nums[n-2])
 * - The two smallest numbers (nums[0], nums[1])
 * - The largest and the smallest (nums[0], nums[n-1])
 * 
 * For each pair of elements we might keep, we can choose the replacement element to be either 105 or -105 to maximize the product.
 * Additionally, we should check standard products of 3 elements from the sorted array.
 *
 * Time Complexity: O(N log N) due to sorting the array.
 * Space Complexity: O(1) auxiliary space (or O(N) depending on sorting implementation).
 */

class Solution {
public:
    long long maxProduct(std::vector<int>& nums) {
        int n = nums.size();
        // Sort the array to easily access the smallest and largest elements.
        std::sort(nums.begin(), nums.end());
        
        long long max_prod = -1e18; // Initialize with a very small number
        
        // Potential values we can replace an element with
        long long replacements[] = {-105, 105};
        
        // Strategy 1: Pick any two elements from the array, and replace the third with -105 or 105.
        // To maximize the product, the two chosen elements should ideally be extreme values (smallest or largest).
        // Let's check pairs formed by the extremes:
        // Indices to consider: 0, 1, n-2, n-1
        std::vector<int> key_indices;
        for (int i = 0; i < std::min(n, 3); ++i) key_indices.push_back(i);
        for (int i = std::max(0, n - 3); i < n; ++i) key_indices.push_back(i);
        
        // Remove duplicates if any
        std::sort(key_indices.begin(), key_indices.end());
        key_indices.erase(std::unique(key_indices.begin(), key_indices.end()), key_indices.end());
        
        // Try all pairs of distinct indices from key_indices, and try both replacements for the third element
        int sz = key_indices.size();
        for (int i = 0; i < sz; ++i) {
            for (int j = i + 1; j < sz; ++j) {
                long long val1 = nums[key_indices[i]];
                long long val2 = nums[key_indices[j]];
                for (long long rep : replacements) {
                    max_prod = std::max(max_prod, val1 * val2 * rep);
                }
            }
        }
        
        // Strategy 2: We can also form products of 3 original elements without utilizing the full power of replacement,
        // or just standard max product of 3 elements from the original array.
        // Standard products of 3 elements from sorted array:
        // - Three largest
        max_prod = std::max(max_prod, (long long)nums[n-1] * nums[n-2] * nums[n-3]);
        // - Two smallest and one largest (if negatives exist)
        max_prod = std::max(max_prod, (long long)nums[0] * nums[1] * nums[n-1]);
        
        // Also, what if we replace an element to make one of the factors 105 or -105, combined with ANY single element?
        // Actually, checking all pairs from the extreme ends covers the best choices for multiplying with 105 / -105.
        
        return max_prod;
    }
};

int main() {
    Solution sol;
    std::vector<int> nums1 = {-5, 7, 0};
    std::cout << "Test 1 Output: " << sol.maxProduct(nums1) << " (Expected: 3500000)" << std::endl;

    std::vector<int> nums2 = {-4, -2, -1, -3};
    std::cout << "Test 2 Output: " << sol.maxProduct(nums2) << " (Expected: 1200000)" << std::endl;

    std::vector<int> nums3 = {0, 10, 0};
    std::cout << "Test 3 Output: " << sol.maxProduct(nums3) << " (Expected: 0)" << std::endl;

    return 0;
}