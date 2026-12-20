/**
 * @param {number[]} nums
 * @return {number}
 */
var subArrayRanges = function(nums) {
    // Problem: Sum of Subarray Ranges
    // Link: https://leetcode.com/problems/sum-of-subarray-ranges/
    // Approach:
    // The problem asks for the sum of ranges of all subarrays. The range of a subarray is
    // the difference between its maximum and minimum element.
    // A naive approach would be to iterate through all possible subarrays, find the min and max
    // for each, and sum their differences. This would be O(n^3) or O(n^2) if min/max is found efficiently per subarray.
    //
    // To achieve O(n) time complexity, we can use the concept of monotonic stacks.
    // For each element `nums[i]`, we need to determine how many subarrays it acts as the *minimum* and
    // how many subarrays it acts as the *maximum*.
    //
    // For an element `nums[i]` to be the minimum in a subarray `nums[l...r]` (where l <= i <= r),
    // all elements from `nums[l]` to `nums[r]` must be greater than or equal to `nums[i]`.
    // This means `nums[i]` is the minimum in any subarray that starts at an index `l` such that
    // `previous_smaller[i] < l <= i` and ends at an index `r` such that `i <= r < next_smaller[i]`.
    // `previous_smaller[i]` is the index of the first element to the left of `i` that is strictly smaller than `nums[i]`.
    // `next_smaller[i]` is the index of the first element to the right of `i` that is strictly smaller than `nums[i]`.
    // If no such element exists, we use -1 for `previous_smaller` and `n` for `next_smaller`.
    // The number of such subarrays where `nums[i]` is the minimum is `(i - previous_smaller[i]) * (next_smaller[i] - i)`.
    // The contribution of `nums[i]` as a minimum to the total sum of ranges is `nums[i] * (i - previous_smaller[i]) * (next_smaller[i] - i)`.
    //
    // Similarly, for an element `nums[i]` to be the maximum in a subarray `nums[l...r]`,
    // all elements from `nums[l]` to `nums[r]` must be less than or equal to `nums[i]`.
    // This means `nums[i]` is the maximum in any subarray that starts at an index `l` such that
    // `previous_greater[i] < l <= i` and ends at an index `r` such that `i <= r < next_greater[i]`.
    // `previous_greater[i]` is the index of the first element to the left of `i` that is strictly greater than `nums[i]`.
    // `next_greater[i]` is the index of the first element to the right of `i` that is strictly greater than `nums[i]`.
    // If no such element exists, we use -1 for `previous_greater` and `n` for `next_greater`.
    // The number of such subarrays where `nums[i]` is the maximum is `(i - previous_greater[i]) * (next_greater[i] - i)`.
    // The contribution of `nums[i]` as a maximum to the total sum of ranges is `nums[i] * (i - previous_greater[i]) * (next_greater[i] - i)`.
    //
    // The total sum of subarray ranges will be:
    // Sum(nums[i] * (i - previous_smaller[i]) * (next_smaller[i] - i)) - Sum(nums[i] * (i - previous_greater[i]) * (next_greater[i] - i))
    //
    // We can compute `previous_smaller`, `next_smaller`, `previous_greater`, and `next_greater` arrays in O(n) time using monotonic stacks.
    //
    // Algorithm:
    // 1. Initialize `sumOfMaxes = 0` and `sumOfMins = 0`.
    // 2. Compute `previous_smaller` and `next_smaller` arrays using a monotonic increasing stack.
    //    - For `previous_smaller`: Iterate from left to right. For each `nums[i]`, pop elements from the stack that are >= `nums[i]`. The top of the stack after popping is `previous_smaller[i]`. Push `i` onto the stack.
    //    - For `next_smaller`: Iterate from right to left. For each `nums[i]`, pop elements from the stack that are >= `nums[i]`. The top of the stack after popping is `next_smaller[i]`. Push `i` onto the stack.
    // 3. Compute `previous_greater` and `next_greater` arrays using a monotonic decreasing stack.
    //    - For `previous_greater`: Iterate from left to right. For each `nums[i]`, pop elements from the stack that are <= `nums[i]`. The top of the stack after popping is `previous_greater[i]`. Push `i` onto the stack.
    //    - For `next_greater`: Iterate from right to left. For each `nums[i]`, pop elements from the stack that are <= `nums[i]`. The top of the stack after popping is `next_greater[i]`. Push `i` onto the stack.
    // 4. Iterate from `i = 0` to `n-1`:
    //    - Calculate the number of subarrays where `nums[i]` is the minimum: `countMin = (i - previous_smaller[i]) * (next_smaller[i] - i)`.
    //    - Add `nums[i] * countMin` to `sumOfMins`.
    //    - Calculate the number of subarrays where `nums[i]` is the maximum: `countMax = (i - previous_greater[i]) * (next_greater[i] - i)`.
    //    - Add `nums[i] * countMax` to `sumOfMaxes`.
    // 5. Return `sumOfMaxes - sumOfMins`.
    //
    // Time Complexity Analysis:
    // Each of the four helper arrays (`previous_smaller`, `next_smaller`, `previous_greater`, `next_greater`)
    // is computed using a single pass with a monotonic stack. Each element is pushed onto and popped
    // from the stack at most once. This takes O(n) time.
    // The final summation loop also takes O(n) time.
    // Therefore, the overall time complexity is O(n).
    //
    // Space Complexity Analysis:
    // We use four auxiliary arrays of size n to store the `previous_smaller`, `next_smaller`,
    // `previous_greater`, and `next_greater` indices.
    // The stacks used during the monotonic stack computations also store at most n elements.
    // Therefore, the overall space complexity is O(n).

    const n = nums.length;
    let sumOfMaxes = 0;
    let sumOfMins = 0;

    // Helper function to compute previous and next smaller/greater elements
    // This function will be called four times with different comparison operators
    const computeBoundaries = (isMax) => {
        const prev = new Array(n).fill(-1);
        const next = new Array(n).fill(n);
        const stack = []; // Stores indices

        // Compute previous smaller/greater
        for (let i = 0; i < n; i++) {
            // For "smaller", we want to pop if stack.top() >= current.
            // For "greater", we want to pop if stack.top() <= current.
            while (stack.length > 0) {
                const topIndex = stack[stack.length - 1];
                const conditionMet = isMax ? (nums[topIndex] <= nums[i]) : (nums[topIndex] >= nums[i]);
                if (conditionMet) {
                    stack.pop();
                } else {
                    break;
                }
            }
            if (stack.length > 0) {
                prev[i] = stack[stack.length - 1];
            }
            stack.push(i);
        }

        // Clear stack for next computation
        stack.length = 0;

        // Compute next smaller/greater
        for (let i = n - 1; i >= 0; i--) {
            // For "smaller", we want to pop if stack.top() >= current.
            // For "greater", we want to pop if stack.top() <= current.
            while (stack.length > 0) {
                const topIndex = stack[stack.length - 1];
                const conditionMet = isMax ? (nums[topIndex] <= nums[i]) : (nums[topIndex] >= nums[i]);
                if (conditionMet) {
                    stack.pop();
                } else {
                    break;
                }
            }
            if (stack.length > 0) {
                next[i] = stack[stack.length - 1];
            }
            stack.push(i);
        }
        return [prev, next];
    };

    // Calculate previous and next smaller elements
    // isMax = false means we are finding "smaller" elements
    const [prevSmaller, nextSmaller] = computeBoundaries(false);

    // Calculate previous and next greater elements
    // isMax = true means we are finding "greater" elements
    const [prevGreater, nextGreater] = computeBoundaries(true);

    // Sum up the contributions of each element as a maximum and minimum
    for (let i = 0; i < n; i++) {
        // Contribution as maximum: nums[i] * (number of subarrays where nums[i] is max)
        // Number of subarrays where nums[i] is max = (i - prevGreater[i]) * (nextGreater[i] - i)
        const countMax = (i - prevGreater[i]) * (nextGreater[i] - i);
        sumOfMaxes += nums[i] * countMax;

        // Contribution as minimum: nums[i] * (number of subarrays where nums[i] is min)
        // Number of subarrays where nums[i] is min = (i - prevSmaller[i]) * (nextSmaller[i] - i)
        const countMin = (i - prevSmaller[i]) * (nextSmaller[i] - i);
        sumOfMins += nums[i] * countMin;
    }

    // The total sum of subarray ranges is the sum of maximums minus the sum of minimums.
    return sumOfMaxes - sumOfMins;
};
```