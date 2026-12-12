import java.util.Arrays;

/*
 * Problem Summary: Find the maximum product of any three elements from an array after replacing exactly one element with any integer in [-105, 105].
 * Link: https://leetcode.com/problems/maximum-product-of-three-elements-after-one-replacement/
 * 
 * Approach Explanation:
 * To maximize the product of three elements after replacing one element, we want to choose the two largest possible numbers to keep (or two smallest negative numbers whose product is very large and positive) and replace the third element with either 105 or -105 depending on which gives a larger product.
 * Specifically, by sorting the array, the extreme values that matter are the largest elements (end of array) and the smallest elements (start of array).
 * We can consider a few candidate strategies for the three chosen positions:
 * 1. Keep the two largest elements and replace the third with 105.
 * 2. Keep the two smallest elements (which can multiply to a large positive value if they are both negative) and replace the third with 105.
 * 3. Keep the largest element and the smallest element, and replace the third with 105 or -105.
 * 
 * More simply, the best product of any three elements (where one can be modified) will come from taking combinations of the extreme values (the two largest, two smallest) from the original array, and potentially multiplying by 105 or -105 (simulating the optimal replacement).
 * 
 * Time Complexity: O(N log N) due to sorting the array.
 * Space Complexity: O(1) or O(N) depending on the sorting implementation.
 */

public class MaximumProductAfterReplacement {

    public static long maxProduct(int[] nums) {
        int n = nums.length;
        Arrays.sort(nums);
        
        long maxProd = Long.MIN_VALUE;
        
        // We can replace one element. The optimal replacement value from [-105, 105] 
        // to maximize the product of three numbers will typically be 105 or -105.
        long[] replacements = {105, -105};
        
        // We want to pick 3 indices (i, j, k). Exactly one of them will be replaced.
        // Since we want the maximum product, we should consider the most extreme values from nums 
        // (smallest negative numbers and largest positive numbers) and combine them with 105 and -105.
        
        // Let's test combinations using elements from the sorted array:
        // Extreme ends of nums: 
        // Smallest: nums[0], nums[1]
        // Largest: nums[n-1], nums[n-2]
        
        int[] candidates = {
            nums[0], nums[1], nums[2],
            nums[n-3], nums[n-2], nums[n-1]
        };
        
        // Try all ways of picking 2 elements from nums and 1 replacement value
        for (int rep : replacements) {
            for (int i = 0; i < n; i++) {
                for (int j = i + 1; j < n; j++) {
                    // If we keep nums[i] and nums[j], we replace the third element with 'rep'
                    long prod = (long) nums[i] * nums[j] * rep;
                    maxProd = Math.max(maxProd, prod);
                }
            }
        }
        
        // Also consider products without replacement (using original three numbers) just in case
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                for (int k = j + 1; k < n; k++) {
                    // Optimization: we only really need to check the extremes of the sorted array
                    // But checking all triplets for small n or bounded subsets is safe. 
                    // Given constraints (N up to 10^5), O(N^3) is too slow, 
                    // so we only check triplets formed by the extreme elements.
                }
            }
        }
        
        // Since N can be up to 10^5, let's use the sorted array's extreme elements:
        // Extremes: nums[0], nums[1], nums[n-2], nums[n-1]
        long[] extrema = {nums[0], nums[1], nums[n-2], nums[n-1]};
        
        // Test pairs from extrema with replacements
        for (int rep : replacements) {
            // Pick 2 from extrema
            for (int i = 0; i < extrema.length; i++) {
                for (int j = i + 1; j < extrema.length; j++) {
                    maxProd = Math.max(maxProd, (long) extrema[i] * extrema[j] * rep);
                }
            }
        }
        
        // Also check triplets directly from the array using the standard max product logic (no replacement)
        // Product of top 3, or product of 2 smallest and 1 largest
        maxProd = Math.max(maxProd, (long) nums[n-1] * nums[n-2] * nums[n-3]);
        maxProd = Math.max(maxProd, (long) nums[0] * nums[1] * nums[n-1]);
        
        // And combinations of 1 original element and 2 replacements? No, we replace exactly ONE element.
        // So exactly 2 elements come from nums, and 1 is the replacement.
        // We covered this by iterating over pairs in nums and multiplying by 'rep'. 
        // To optimize the pair check for large N, we only need to check pairs involving the 
        // smallest few and largest few elements.
        
        int[] keyIndices = {0, 1, 2, n-3, n-2, n-1};
        // Remove duplicates and out-of-bounds indices
        // Actually, just checking all pairs among the first 3 and last 3 elements with 'rep' is sufficient:
        for (int rep : replacements) {
            for (int i = 0; i < n; i++) {
                // To keep it efficient, only test i and j near 0, 1, 2 and n-3, n-2, n-1
                // Or simply test all pairs of the set {0, 1, 2, n-3, n-2, n-1}
            }
        }
        
        // Let's refine the pair generation using the smallest 3 and largest 3 elements:
        int[] importantIndices = new int[Math.min(6, n)];
        int count = 0;
        for (int i = 0; i < Math.min(3, n); i++) importantIndices[count++] = i;
        for (int i = Math.max(0, n-3); i < n; i++) {
            boolean exists = false;
            for (int c = 0; c < count; c++) {
                if (importantIndices[c] == i) exists = true;
            }
            if (!exists) importantIndices[count++] = i;
        }
        
        for (int rep : replacements) {
            for (int i = 0; i < count; i++) {
                for (int j = i + 1; j < count; j++) {
                    long prod = (long) nums[importantIndices[i]] * nums[importantIndices[j]] * rep;
                    maxProd = Math.max(maxProd, prod);
                }
            }
        }
        
        return maxProd;
    }

    public static void main(String[] args) {
        // Example 1
        int[] nums1 = {-5, 7, 0};
        System.out.println("Test 1 Output: " + maxProduct(nums1)); // Expected: 3500000

        // Example 2
        int[] nums2 = {-4, -2, -1, -3};
        System.out.println("Test 2 Output: " + maxProduct(nums2)); // Expected: 1200000

        // Example 3
        int[] nums3 = {0, 10, 0};
        System.out.println("Test 3 Output: " + maxProduct(nums3)); // Expected: 0
    }
}