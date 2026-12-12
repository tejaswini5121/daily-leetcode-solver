/*
 * Problem Summary: Find the maximum product of any three elements in an array after replacing exactly one element with any integer in [-105, 105].
 * Link: https://leetcode.com/problems/maximum-product-of-three-elements-after-one-replacement/
 * Approach: 
 *   To maximize the product of three elements, we can either:
 *   1. Keep three numbers as they are and pick the optimal replacement for the remaining elements, OR
 *   2. Use the maximum possible replacement value (105) and pair it with the two best existing numbers (either two very large positives or two very large negatives/smallest elements), OR
 *   3. Sort the array to easily identify the largest and smallest elements.
 *   Specifically, by sorting the array, the extreme values (smallest negatives and largest positives) help us determine the best combinations.
 *   We can consider:
 *   - Using the two largest numbers and replacing one element with 105.
 *   - Using the two smallest numbers (which can form a large positive product when multiplied) and replacing one element with 105.
 *   - Combinations of existing elements without replacement (using max of 3 largest or 2 smallest and 1 largest).
 *   Actually, with the ability to replace one element with ANY integer up to 105, we want to maximize the product of the remaining two chosen elements by multiplying them by 105, or maximize the product of three elements by replacing one to achieve a desired sign/magnitude.
 *   Let's sort the array. The potential products of 3 elements after replacing 1 element can be formed by:
 *   - Fixing two elements $a$ and $b$ from the array and replacing the third with 105 (or -105 to make product positive if needed, but 105 is the max positive, and -105 is the min negative). Wait, we can replace with *any* value in $[-105, 105]$. To maximize the product of three elements, if two elements have a positive product, we multiply by 105. If their product is negative, we multiply by 105 as well? No, if product is negative, multiplying by a negative replacement (like -105) makes it positive! Specifically, we can choose any replacement $X \in [-105, 105]$.
 *   Thus, for any two chosen elements $a$ and $b$, the maximum product we can get by choosing a third element $X \in [-105, 105]$ is $|a \times b| \times 105$.
 *   Wait, is that always true? We can choose $X = 105$ if $a \times b \ge 0$ (to maximize the product), or $X = -105$ if $a \times b \le 0$ (wait, if $a \times b < 0$, multiplying by a negative number like -105 gives a positive product: $(a \times b) \times (-105) = |a \times b| \times 105$).
 *   So for *any* two elements $a$ and $b$ in the array, we can always achieve a product of $|a \times b| \times 105$ by choosing the replacement appropriately!
 *   Wait, can we also just take the product of three existing elements without replacement? Yes, the problem says "replace exactly one element", so we MUST replace one element. We cannot keep all three original elements untouched.
 *   Ah, "replace exactly one element ... determine the maximum possible product of any three elements at distinct indices from the modified array."
 *   This means we select 3 indices, say i, j, k. We replace the element at one of these indices (or even an element outside? No, "any three elements ... from the modified array". One of these three elements must be the one that was replaced).
 *   So we choose two elements $a, b$ from the original array (at distinct indices), and we replace a third element (which can be chosen as 105 or -105, or we can just view it as choosing $a$ and $b$ from the array, and the third element is our replacement $X \in [-105, 105]$).
 *   Therefore, the maximum product of two array elements multiplied by 105 (or -105) will give us the best possible product, by choosing $a$ and $b$ such that $|a \times b|$ is maximized.
 *   The maximum product of two elements from an array can be found by looking at the two largest numbers and the two smallest numbers (since negative * negative = positive).
 *   So we find:
 *   - Max two numbers: `nums[n-1] * nums[n-2]`
 *   - Min two numbers: `nums[0] * nums[1]`
 *   The maximum absolute product of two elements is $\max(\text{nums}[n-1] \times \text{nums}[n-2], \text{nums}[0] \times \text{nums}[1])$.
 *   Then we multiply this maximum product of two elements by 105 (since we can always choose the replacement $X = 105$ if the product is positive, or $X = -105$ if the product is negative to make it positive, wait! If $a \times b < 0$, we can choose $X = -105$ to get $(a \times b) \times (-105) = |a \times b| \times 105$, which is positive!).
 *   Wait, what if all elements are negative? Say