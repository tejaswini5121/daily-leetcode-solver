```java
/**
 * Problem: Minimum Average Difference
 * Given a 0-indexed integer array nums, calculate the average difference for each index.
 * The average difference of index i is the absolute difference between the average of the first i+1 elements
 * and the average of the remaining elements. Return the index with the minimum average difference.
 *
 * Link: https://leetcode.com/problems/minimum-average-difference/
 *
 * Approach:
 * We can use prefix sums to efficiently calculate the sum of the first i+1 elements and the sum of the remaining elements.
 * 1. Calculate the total sum of the array.
 * 2. Iterate through the array from index 0 to n-1.
 * 3. For each index i, maintain a running sum of the first i+1 elements (left_sum).
 * 4. The sum of the remaining elements (right_sum) can be calculated as total_sum - left_sum.
 * 5. Calculate the average of the first i+1 elements: left_avg = left_sum / (i + 1).
 * 6. Calculate the average of the remaining elements: right_avg = right_sum / (n - 1 - i). If n-1-i is 0, then right_avg is 0.
 * 7. Calculate the absolute difference: abs(left_avg - right_avg).
 * 8. Keep track of the minimum average difference found so far and the index at which it occurred.
 * 9. If multiple indices have the same minimum average difference, return the smallest index.
 *
 * Time Complexity: O(n), where n is the length of the array. We iterate through the array twice: once to calculate the total sum
 *                  and once to calculate the average differences.
 * Space Complexity: O(1), as we only use a few variables to store sums and the minimum difference.
 */
class Solution {
    public int minimumAverageDifference(int[] nums) {
        int n = nums.length;
        // Use long to prevent potential integer overflow when calculating sums.
        long totalSum = 0;
        for (int num : nums) {
            totalSum += num;
        }

        long minAvgDiff = Long.MAX_VALUE; // Initialize with the largest possible value.
        int minIndex = -1; // Initialize the index for the minimum average difference.
        long leftSum = 0; // Stores the sum of elements from the beginning up to the current index.

        // Iterate through the array to calculate the average difference for each index.
        for (int i = 0; i < n; i++) {
            leftSum += nums[i]; // Add the current element to the left sum.

            // Calculate the average of the first i+1 elements.
            // Integer division automatically handles rounding down.
            long leftAvg = leftSum / (i + 1);

            // Calculate the sum of the remaining elements.
            long rightSum = totalSum - leftSum;

            // Calculate the average of the remaining elements.
            // If there are no remaining elements (i.e., i is the last index), the right average is 0.
            long rightAvg = (n - 1 - i == 0) ? 0 : rightSum / (n - 1 - i);

            // Calculate the absolute difference between the left and right averages.
            long currentAvgDiff = Math.abs(leftAvg - rightAvg);

            // Check if the current average difference is smaller than the minimum found so far.
            // If it's smaller, update the minimum average difference and the index.
            // If it's equal, we don't update because we want the smallest index in case of a tie.
            if (currentAvgDiff < minAvgDiff) {
                minAvgDiff = currentAvgDiff;
                minIndex = i;
            }
        }

        // Return the index with the minimum average difference.
        return minIndex;
    }
}
```