// Problem: Minimum Average Difference
// Link: https://leetcode.com/problems/minimum-average-difference/
// Approach:
// We need to calculate the average difference for each index i.
// The average difference at index i is the absolute difference between the
// average of the first i+1 elements and the average of the remaining n-i-1 elements.
// To efficiently calculate the sum of the first i+1 elements and the sum of the
// remaining elements, we can use prefix sums.
// Let prefixSum[k] be the sum of elements from nums[0] to nums[k-1].
// The sum of the first i+1 elements (nums[0]...nums[i]) will be prefixSum[i+1].
// The sum of the remaining n-i-1 elements (nums[i+1]...nums[n-1]) will be
// totalSum - prefixSum[i+1].
// We iterate through each index i from 0 to n-1.
// For each index, we calculate:
// 1. The sum of the first (i+1) elements: `leftSum = prefixSum[i+1]`
// 2. The count of the first (i+1) elements: `leftCount = i + 1`
// 3. The average of the first (i+1) elements: `leftAvg = leftSum / leftCount` (integer division)
// 4. The sum of the remaining (n-i-1) elements: `rightSum = totalSum - leftSum`
// 5. The count of the remaining (n-i-1) elements: `rightCount = n - leftCount`
// 6. The average of the remaining (n-i-1) elements: `rightAvg = rightSum / rightCount` (integer division).
//    If `rightCount` is 0 (i.e., i = n-1), then `rightAvg` is 0.
// 7. The absolute difference: `abs(leftAvg - rightAvg)`
// We keep track of the minimum average difference found so far and the index
// that produced it. If multiple indices have the same minimum difference,
// we return the smallest index.
//
// Time Complexity: O(n)
// We iterate through the array once to calculate the prefix sums and then
// iterate through the array again to calculate the average differences.
//
// Space Complexity: O(n) for the prefix sum array.
// If we are allowed to modify the input array or use O(1) extra space
// by calculating prefix sums on the fly, it could be O(1). However,
// standard practice for prefix sums involves an auxiliary array.
// A more optimized O(1) space approach is possible by maintaining the
// running sum of the left part and subtracting from the total sum for the right part.
// Let's use the O(1) space optimization.

#include <vector>
#include <numeric>
#include <cmath>
#include <limits>

class Solution {
public:
    int minimumAverageDifference(std::vector<int>& nums) {
        int n = nums.size();
        // Use long long for sums to prevent overflow, as nums[i] can be up to 10^5 and n up to 10^5.
        long long totalSum = 0;
        for (int num : nums) {
            totalSum += num;
        }

        long long minAvgDiff = std::numeric_limits<long long>::max();
        int minAvgDiffIndex = -1;

        long long leftSum = 0; // Sum of the first i+1 elements

        // Iterate through each index i from 0 to n-1
        for (int i = 0; i < n; ++i) {
            leftSum += nums[i]; // Add the current element to the left sum

            // Calculate the average of the first i+1 elements
            long long leftAvg = leftSum / (i + 1);

            // Calculate the sum of the remaining n-(i+1) elements
            long long rightSum = totalSum - leftSum;
            // Calculate the count of the remaining elements
            int rightCount = n - (i + 1);

            long long rightAvg = 0; // Default average for 0 elements is 0
            if (rightCount > 0) {
                rightAvg = rightSum / rightCount;
            }

            // Calculate the absolute difference between the two averages
            long long currentAvgDiff = std::abs(leftAvg - rightAvg);

            // Update the minimum average difference and its index if a smaller difference is found
            // or if the difference is the same but the current index is smaller.
            if (currentAvgDiff < minAvgDiff) {
                minAvgDiff = currentAvgDiff;
                minAvgDiffIndex = i;
            }
        }

        return minAvgDiffIndex;
    }
};
