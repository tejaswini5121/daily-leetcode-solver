/**
 * @param {number[]} nums
 * @return {number}
 *
 * Problem: Minimum Average Difference
 * Link: https://leetcode.com/problems/minimum-average-difference/
 *
 * Approach:
 * This problem can be efficiently solved using prefix sums. We need to calculate the average of the first i+1 elements and the average of the remaining n-i-1 elements for each index i.
 * To quickly get the sum of the first i+1 elements, we can precompute a prefix sum array. Let prefixSum[k] be the sum of nums[0] to nums[k-1].
 * The sum of the first i+1 elements (from index 0 to i) will be prefixSum[i+1].
 * The sum of the remaining n-i-1 elements (from index i+1 to n-1) can be calculated as totalSum - sum of first i+1 elements, which is totalSum - prefixSum[i+1].
 *
 * We iterate through each index `i` from 0 to n-1. For each `i`:
 * 1. Calculate the sum of the first `i+1` elements.
 * 2. Calculate the sum of the remaining `n - i - 1` elements.
 * 3. Calculate the average of the first `i+1` elements (rounded down). If `i+1` is 0, the average is 0.
 * 4. Calculate the average of the remaining `n - i - 1` elements (rounded down). If `n - i - 1` is 0, the average is 0.
 * 5. Calculate the absolute difference between these two averages.
 * 6. Keep track of the minimum average difference found so far and the index at which it occurred. If multiple indices have the same minimum difference, return the smallest index.
 *
 * Time Complexity:
 * O(n) - We iterate through the array once to calculate prefix sums and then iterate through the array again to calculate average differences.
 *
 * Space Complexity:
 * O(n) - For storing the prefix sum array. If we can modify the input array or use a single variable for the running sum, we can reduce this to O(1) auxiliary space. In this implementation, we use O(n) for clarity with prefix sums.
 */
function minimumAverageDifference(nums) {
    const n = nums.length;
    // Calculate prefix sums. prefixSum[k] stores the sum of nums[0] to nums[k-1].
    // So, prefixSum[0] = 0
    // prefixSum[1] = nums[0]
    // prefixSum[i+1] = nums[0] + ... + nums[i]
    const prefixSum = new Array(n + 1).fill(0);
    for (let i = 0; i < n; i++) {
        prefixSum[i + 1] = prefixSum[i] + nums[i];
    }

    // Get the total sum of all elements in nums.
    const totalSum = prefixSum[n];

    let minAvgDiff = Infinity; // Initialize minimum average difference to a very large value
    let minAvgDiffIndex = -1; // Initialize the index with the minimum average difference

    // Iterate through each index from 0 to n-1
    for (let i = 0; i < n; i++) {
        // Calculate the sum of the first i + 1 elements
        const firstPartSum = prefixSum[i + 1];
        // Calculate the number of elements in the first part
        const firstPartCount = i + 1;
        // Calculate the average of the first part, rounded down. If count is 0, average is 0.
        const firstPartAvg = firstPartCount === 0 ? 0 : Math.floor(firstPartSum / firstPartCount);

        // Calculate the sum of the remaining n - i - 1 elements
        // This is totalSum minus the sum of the first i + 1 elements
        const secondPartSum = totalSum - firstPartSum;
        // Calculate the number of elements in the second part
        const secondPartCount = n - 1 - i;
        // Calculate the average of the second part, rounded down. If count is 0, average is 0.
        const secondPartAvg = secondPartCount === 0 ? 0 : Math.floor(secondPartSum / secondPartCount);

        // Calculate the absolute difference between the two averages
        const currentAvgDiff = Math.abs(firstPartAvg - secondPartAvg);

        // Check if the current average difference is less than the minimum found so far
        // If it's smaller, update minAvgDiff and minAvgDiffIndex
        // If it's equal, we prefer the smaller index, so we don't update if minAvgDiffIndex is already set to a smaller value.
        if (currentAvgDiff < minAvgDiff) {
            minAvgDiff = currentAvgDiff;
            minAvgDiffIndex = i;
        }
    }

    // Return the index with the minimum average difference.
    return minAvgDiffIndex;
}
```