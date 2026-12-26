// Toggle Light Bulbs
// LeetCode Easy - https://leetcode.com/problems/toggle-light-bulbs/
//
// Approach:
// We can simulate the process of toggling the light bulbs. Since there are only 100 bulbs,
// we can use an array or a Set to keep track of the state of each bulb.
// A Set is efficient here because we only care about which bulbs are currently ON.
// When we encounter a bulb number, we check if it's in the Set.
// If it is, it means the bulb is ON, so we remove it from the Set (turning it OFF).
// If it's not in the Set, it means the bulb is OFF, so we add it to the Set (turning it ON).
// Finally, we convert the Set to an array and sort it in ascending order.
//
// Time Complexity: O(N log N), where N is the length of the bulbs array.
//   - Iterating through the bulbs array takes O(N).
//   - Set operations (add, delete, has) take O(1) on average.
//   - Converting the Set to an array takes O(K), where K is the number of bulbs ON (at most 100).
//   - Sorting the final list takes O(K log K). Since K <= 100, this is effectively constant time.
//   - The dominant factor is often the iteration, but the sorting of the final result can be O(N log N) if we consider N can be up to 100 and K can be up to N.
//     However, if we consider the constraints where K <= 100, sorting is O(1).
//     A more precise analysis is O(N + K log K), where K is the number of bulbs that end up ON. Given K <= 100, this is O(N).
//     However, the problem asks for the *list of integers denoting the light bulbs that are on in the end, sorted in ascending order*.
//     The maximum value of a bulb is 100. So, the number of bulbs that are ON (K) is at most 100.
//     Therefore, sorting the final list takes at most O(100 log 100) which is constant time.
//     The overall time complexity is dominated by iterating through the input array, making it O(N).
//
// Space Complexity: O(K), where K is the number of bulbs that are ON at the end.
//   - In the worst case, all bulbs up to 100 could be ON, so the space complexity is O(100), which is constant space.
const toggleLightBulbs = (bulbs) => {
    // Use a Set to store the numbers of the light bulbs that are currently ON.
    // Sets provide efficient O(1) average time complexity for add, delete, and has operations.
    const bulbsOn = new Set();

    // Iterate through each bulb number provided in the input array.
    for (const bulbNumber of bulbs) {
        // Check if the current bulbNumber is already in the set of bulbs that are ON.
        if (bulbsOn.has(bulbNumber)) {
            // If it's in the set, it means the bulb is currently ON.
            // We need to toggle it OFF, so we remove it from the set.
            bulbsOn.delete(bulbNumber);
        } else {
            // If it's not in the set, it means the bulb is currently OFF.
            // We need to toggle it ON, so we add it to the set.
            bulbsOn.add(bulbNumber);
        }
    }

    // Convert the Set of ON bulbs into an array.
    const result = Array.from(bulbsOn);

    // Sort the array of ON bulbs in ascending order as required by the problem statement.
    // The sort function in JavaScript uses a comparison function.
    // For ascending order, we return a - b.
    result.sort((a, b) => a - b);

    // Return the sorted list of light bulbs that are on.
    return result;
};
```