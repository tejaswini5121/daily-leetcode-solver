// Problem: Kth Distinct String in an Array
// Link: https://leetcode.com/problems/kth-distinct-string-in-an-array/
// Approach:
// We can use a HashMap to store the frequency of each string in the array.
// Then, we iterate through the array again. For each string, we check its count in the HashMap.
// If the count is 1, it's a distinct string. We decrement k.
// When k becomes 0, the current string is the kth distinct string, and we return it.
// If we finish iterating through the array and k is still not 0, it means there are fewer than k distinct strings, so we return an empty string.
// Time Complexity: O(N), where N is the number of strings in the array. We iterate through the array twice. HashMap operations (put, get) take O(1) on average.
// Space Complexity: O(M), where M is the number of unique strings in the array. This is for storing the frequencies in the HashMap. In the worst case, all strings are unique.
class Solution {
    public String kthDistinct(String[] arr, int k) {
        // Use a HashMap to store the frequency of each string.
        Map<String, Integer> frequencyMap = new HashMap<>();

        // First pass: populate the frequency map.
        for (String s : arr) {
            frequencyMap.put(s, frequencyMap.getOrDefault(s, 0) + 1);
        }

        // Second pass: iterate through the array to find the kth distinct string.
        for (String s : arr) {
            // Check if the current string's frequency is 1 (meaning it's distinct).
            if (frequencyMap.get(s) == 1) {
                // If it's a distinct string, decrement k.
                k--;
                // If k becomes 0, this is the kth distinct string.
                if (k == 0) {
                    return s; // Return the kth distinct string.
                }
            }
        }

        // If we finish iterating and k is not 0, it means there are fewer than k distinct strings.
        return ""; // Return an empty string as per problem requirements.
    }
}
