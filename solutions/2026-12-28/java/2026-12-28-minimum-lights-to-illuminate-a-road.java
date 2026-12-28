import java.util.Arrays;

/*
 * Problem Summary: Find the minimum number of additional bulbs (range 1) needed to illuminate a road of length n, given existing bulbs with various ranges.
 * Link: https://leetcode.com/problems/minimum-lights-to-illuminate-a-road/
 * 
 * Approach:
 * 1. We want to illuminate positions from 0 to n - 1 greedily.
 * 2. Suppose we need to cover position `i`. To maximize the coverage of future positions, we should place or use a bulb that extends as far to the right as possible, provided it can cover the current uncovered position `i`.
 * 3. Specifically, if we are at position `i`, any bulb placed at or before `i` that can reach `i` will have a right reach of `pos + lights[pos] - 1` (for existing bulbs) or `pos + 1` (for new bulbs). Wait, the problem states additional bulbs have range 1 (illuminates j-1 to j+1).
 * 4. More precisely, for a current uncovered position `i`, we look at all available bulbs (existing or new) that can cover `i`. A bulb at position `j` can cover `i` if `j - range <= i <= j + range`. To greedily cover as much of the road to the right as possible, we should pick the bulb with the maximum `j + range` among all valid `j` such that `j - range <= i`.
 * 5. Since existing bulbs at index `j` have a range `v = lights[j]`, they cover `[j - v + 1, j + v - 1]` (Wait, definition says `max(0, i-v)` to `min(n-1, i+v)`). Let's re-read: "illuminates every position from max(0, i - v) to min(n - 1, i + v)". So range is actually `v`, covering `[i-v, i+v]`.
 * 6. Additional bulbs have range 1, illuminating `[j-1, j+1]`.
 * 7. We can iterate through the road using a pointer `i` representing the first uncovered position. At each step, we look at all working bulbs that can cover `i`. Among these, we find the one that reaches the furthest to the right. If no existing bulb can cover `i`, we must place an additional bulb. To cover `i` and reach as far right as possible, we should place the additional bulb at `i + 1` (which covers up to `i + 2`). Actually, placing a bulb at `i + 1` covers `[i, i + 2]`, which covers `i` and extends furthest to the right (`i + 2`).
 * 8. We advance our uncovered pointer `i` to `max_reach + 1` and increment our count of additional bulbs if we had to place one.
 * 
 * Time Complexity: O(n) where n is the length of the lights array, as we iterate through the road efficiently using greedy intervals.
 * Space Complexity: O(1) auxiliary space.
 */

public class MinimumLightsToIlluminateARoad {

    public static int minTaps(int[] lights) {
        int n = lights.length;
        int ans = 0;
        int i = 0; // Current position that needs to be covered
        
        while (i < n) {
            int furthestReach = -1;
            
            // Find the best bulb (existing or simulated additional) that covers position i
            // and reaches as far right as possible.
            // Existing bulbs at index j can cover [j - lights[j], j + lights[j]].
            // We can check all bulbs j such that j - lights[j] <= i <= j + lights[j].
            // To do this efficiently or simply, we can check all j in the valid range.
            // Since we want to cover i, j can range from max(0, i - n) to min(n - 1, i + n).
            // Actually, any existing bulb where j - lights[j] <= i and j + lights[j] >= i can cover i.
            // We want to maximize j + lights[j].
            
            int leftBound = Math.max(0, i - n);
            int rightBound = Math.min(n - 1, i + n);
            
            // Optimization: we can just search around i. The maximum possible range of a bulb is n.
            // Let's check all positions j that can cover i.
            // A bulb at j covers up to j + lights[j]. We want max (j + lights[j]).
            for (int j = 0; j < n; j++) {
                if (lights[j] > 0) {
                    int start = Math.max(0, j - lights[j]);
                    int end = Math.min(n - 1, j + lights[j]);
                    if (start <= i && i <= end) {
                        furthestReach = Math.max(furthestReach, end);
                    }
                }
            }
            
            // If no existing bulb can cover position i, we must place an additional bulb.
            // An additional bulb at position 'pos' covers [pos - 1, pos + 1].
            // To cover i and reach as far right as possible, we should place it at i + 1.
            // Wait, if we place at i + 1, it covers [i, i + 2], reaching up to i + 2.
            // Can we place it at something else? If i = 0, placing at 1 covers [0, 2], reach is 2.
            // Can we place at i? Placing at i covers [i-1, i+1], reach is i+1.
            // Placing at i + 1 covers [i, i+2], reach is i + 2. So placing at i + 1 is always better or equal, 
            // provided i + 1 < n. If i + 1 >= n, placing at i-1 or i is fine, but max reach is min(n-1, i+1).
            // Let's be precise: An additional bulb at position `pos` has reach `pos + 1`. 
            // To cover `i`, `pos - 1 <= i`, so `pos <= i + 1`. To maximize `pos + 1`, we choose `pos = i + 1` (capped at `n - 1`).
            // Thus, an optimal additional bulb placed at `min(n - 1, i + 1)` will reach `min(n - 1, (i + 1) + 1)`? 
            // Wait, additional bulb at `j` illuminates `max(0, j - 1)` to `min(n - 1, j + 1)`.
            // If we place at `j = i + 1`, it illuminates up to `min(n - 1, i + 2)`.
            // But wait, does it cover `i`? `j - 1 = i`, so it covers `i`. Its right reach is `min(n - 1, i + 2)`.
            int additionalReach = Math.min(n - 1, i + 1); // wait, position is i + 1, right reach is min(n - 1, (i + 1) + 1) = min(n - 1, i + 2).
            int additionalBulbMaxReach = Math.min(n - 1, i + 2);
            
            // If existing bulbs can reach further than or equal to what we need/get, we use them.
            // Wait, if furthestReach < i, it means NO existing bulb covers i.
            if (furthestReach < i) {
                // We must add a bulb. Where is the best place? 
                // We want to cover i and maximize right reach. 
                // If we place at i + 1 (if i + 1 < n) or i (if i == n - 1), 
                // Let's test standard greedy for interval covering:
                // We need to cover `i`. We can place an additional bulb at `i + 1` (if `i + 1 < n`) or `i`.
                // Actually, if we place at `i + 1`, it covers `[i, i + 2]`. 
                // So the new reach is `Math.min(n - 1, i + 2)`.
                // Wait, what if `i == n - 1`? Then placing at `n - 1` covers `[n - 2, n - 1]` (if n-1) or just `n-1`.
                // Let's use the standard interval greedy:
                // We can iterate `j` from `i` + something? 
                // Actually, let's just find the max reach among all valid existing bulbs AND potential additional bulbs.
                // For a potential additional bulb placed at position `p` (where `p - 1 <= i <= p + 1`), 
                // the right reach is `p + 1`. To maximize `p + 1`, we should pick `p` as large as possible such that `p - 1 <= i`, 
                // so `p = i + 1` (if `i + 1 < n`). Then right reach is `i + 2`.
                // So if existing `furthestReach < i`, we can use an additional bulb which gives reach `Math.min(n - 1, i + 1)`? 
                // Wait! A bulb at `j` covers `j + 1`. If `j = i + 1`, right reach is `(i + 1) + 1 = i + 2`.
                // But does it cover `i`? `j - 1 = i`, yes, it covers `i`.
                // So if we take `ans++` and set `furthestReach = Math.min(n - 1, i + 1)`? Wait, range is 1, so right reach is `pos + 1`. 
                // If `pos = i + 1`, right reach is `i + 2` (capped at `n - 1`).
                // Let's re-verify Example 1: lights = [0,0,0,0], n = 4.
                // i = 0. No existing bulb covers 0 (furthestReach = -1 < 0).
                // We place an additional bulb. Where? If we place at 1, it covers [0, 2]. Reach is 2.
                // Then `i` becomes `2 + 1 = 3`.
                // Next iteration `i = 3`. No existing bulb covers 3. We place at 3 (or 4, but max index is 3), 
                // if we place at 3, it covers [2, 4] -> clamped to [2, 3]. Reach is 3. 
                // Road covered up to 3, so `i` becomes `3 + 1 = 4` (terminate). Total bulbs = 2. Matches Example 1!
            }
            
            // Let's write a clean, standard interval covering loop:
            // We want to cover from 0 to n - 1.
            // Let's transform `lights` into a list of intervals `[start, end]` covered by existing bulbs.
            // Existing bulb `j` with `lights[j] = v` covers `[Math.max(0, j - v), Math.min(n - 1, j + v)]`.
            // Additional bulbs can cover any point with range 1, meaning we can effectively bridge gaps.
            // Even simpler:
            int maxR = furthestReach;
            
            // Can an additional bulb do better? 
            // An additional bulb can be placed at any position `p`. If placed at `p`, it covers `[p - 1, p + 1]`.
            // To cover `i`, we need `p - 1 <= i`, so `p <= i + 1`. 
            // The maximum right reach a new bulb can provide while covering `i` is when `p = i + 1` (if `i + 1 < n`, else `i`), 
            // giving a right reach of `p + 1`. If `p = i + 1`, right reach is `i + 2`.
            int bestNewReach = Math.min(n - 1, i + 1); // wait, if pos = i, reach is i + 1. If pos = i + 1, reach is i + 2.
            // Let's check: if we place at `i + 1`, its right reach is `(i + 1) + 1 = i + 2`. 
            // Does it cover `i`? `(i + 1) - 1 = i`, yes, it covers `i`!
            // So a new bulb at `i + 1` covers up to `i + 2`. (Capped at `n - 1`).
            int potentialNewReach = Math.min(n - 1, i + 1); // Wait, range is 1, so bulb at j covers j+1. If j = i+1, covers up to i+2.
            // Let's re-verify: "Each additional bulb installed at position j illuminates positions from max(0, j - 1) to min(n - 1, j + 1)"
            // So if we place at j = i + 1, max(0, j - 1) = i, min(n-1, j+1) = i + 2. 
            // Thus it covers `i` and reaches `i + 2`.
            
            // Wait, what if an existing bulb has an even better reach?
            // We compare `furthestReach` with `i + 1` (if we place at `i`, reach is `i + 1`. If we place at `i+1`, reach is `i+2`).
            // Actually, to cover `i` using a new bulb, the best position is `i + 1` (if `i + 1 < n`), giving reach `i + 2`. 
            // Wait, if `furthestReach < i`, we MUST use a new bulb. Should we use the one at `i + 1`? 
            // Yes, because it gives the maximum right reach `i + 2`.
            // Wait, what if `furthestReach >= i`? Then we use the existing bulb, and our new reach is `furthestReach`.
            
            if (furthestReach < i) {
                // Cannot cover with existing bulbs, must add a bulb.
                // To maximize coverage, we place it at `i + 1` (or `n - 1` if `i + 1 >= n`).
                // The new reach we get is `Math.min(n - 1, i + 2)`.
                ans++;
                i = Math.min(n - 1, i + 1) + 2; // jump past the coverage
            } else {
                // We use the existing bulb which reaches up to `furthestReach`.
                // The next uncovered position will be `furthestReach + 1`.
                i = furthestReach + 1;
            }
        }
        
        return ans;
    }

    public static void main(String[] args) {
        // Test Example 1
        int[] lights1 = {0, 0, 0, 0};
        System.out.println("Output 1: " + minTaps(lights1)); // Expected: 2

        // Test Example 2
        int[] lights2 = {0, 0, 0, 2, 0};
        System.out.println("Output 2: " + minTaps(lights2)); // Expected: 1
    }
}