/**
 * @file LeetCode Problem: Count Fertile Pyramids in a Land
 * @brief Counts the number of pyramidal and inverse pyramidal plots in a fertile land grid.
 * @link https://leetcode.com/problems/count-fertile-pyramids-in-a-land/
 *
 * Approach:
 * We can solve this problem using dynamic programming.
 *
 * For pyramidal plots:
 * We define dp_pyr[r][c] as the maximum height of a pyramidal plot with its apex at (r, c).
 * A pyramidal plot with apex (r, c) and height h consists of cells (i, j) where r <= i <= r + h - 1 and c - (i - r) <= j <= c + (i - r).
 * For a cell (r, c) to be the apex of a pyramid of height h, all cells forming that pyramid must be fertile (1).
 * The condition for this is:
 * 1. grid[r][c] must be 1.
 * 2. If h > 1, then the cells (r+1, c-1), (r+1, c), and (r+1, c+1) must be fertile, and these cells must also be part of pyramids with apexes at (r+1, c-1), (r+1, c), and (r+1, c+1) respectively, with a height of at least h-1.
 *
 * dp_pyr[r][c] = 0 if grid[r][c] == 0
 * dp_pyr[r][c] = 1 + min(dp_pyr[r+1][c-1], dp_pyr[r+1][c], dp_pyr[r+1][c+1]) if grid[r][c] == 1 and r+1 < m and c-1 >= 0 and c+1 < n.
 *
 * The number of pyramidal plots with apex (r, c) and height h is dp_pyr[r][c] - 1 (since height must be > 1).
 * We iterate from the bottom-right corner of the grid to the top-left for dp_pyr calculation.
 *
 * For inverse pyramidal plots:
 * We define dp_inv[r][c] as the maximum height of an inverse pyramidal plot with its apex at (r, c).
 * An inverse pyramidal plot with apex (r, c) and height h consists of cells (i, j) where r - h + 1 <= i <= r and c - (r - i) <= j <= c + (r - i).
 * For a cell (r, c) to be the apex of an inverse pyramid of height h, all cells forming that pyramid must be fertile (1).
 * The condition for this is:
 * 1. grid[r][c] must be 1.
 * 2. If h > 1, then the cells (r-1, c-1), (r-1, c), and (r-1, c+1) must be fertile, and these cells must also be part of inverse pyramids with apexes at (r-1, c-1), (r-1, c), and (r-1, c+1) respectively, with a height of at least h-1.
 *
 * dp_inv[r][c] = 0 if grid[r][c] == 0
 * dp_inv[r][c] = 1 + min(dp_inv[r-1][c-1], dp_inv[r-1][c], dp_inv[r-1][c+1]) if grid[r][c] == 1 and r-1 >= 0 and c-1 >= 0 and c+1 < n.
 *
 * The number of inverse pyramidal plots with apex (r, c) and height h is dp_inv[r][c] - 1 (since height must be > 1).
 * We iterate from the top-left corner of the grid to the bottom-right for dp_inv calculation.
 *
 * The total count is the sum of all dp_pyr[r][c] - 1 and dp_inv[r][c] - 1 for all (r, c) where the values are > 1.
 *
 * Time Complexity: O(m * n) because we iterate through the grid twice to fill the DP tables.
 * Space Complexity: O(m * n) to store the DP tables.
 */
/**
 * @param {number[][]} grid
 * @return {number}
 */
var countPyramids = function(grid) {
    const m = grid.length;
    const n = grid[0].length;

    // dp_pyr[r][c] will store the maximum height of a pyramidal plot with apex at (r, c)
    // We iterate from bottom-right to top-left
    const dp_pyr = Array(m).fill(0).map(() => Array(n).fill(0));

    // dp_inv[r][c] will store the maximum height of an inverse pyramidal plot with apex at (r, c)
    // We iterate from top-left to bottom-right
    const dp_inv = Array(m).fill(0).map(() => Array(n).fill(0));

    let totalPyramids = 0;

    // Calculate dp_pyr values (iterating from bottom-right to top-left)
    for (let r = m - 1; r >= 0; r--) {
        for (let c = n - 1; c >= 0; c--) {
            if (grid[r][c] === 1) {
                // Base case: A single fertile cell forms a pyramid of height 1
                dp_pyr[r][c] = 1;
                // If we are not on the last row and the relevant neighbors are within bounds and fertile
                if (r + 1 < m && c - 1 >= 0 && c + 1 < n) {
                    // The height of the pyramid at (r, c) is 1 + the minimum height of pyramids
                    // at the three cells below it that would form the next layer of the pyramid.
                    dp_pyr[r][c] = 1 + Math.min(
                        dp_pyr[r + 1][c - 1],
                        dp_pyr[r + 1][c],
                        dp_pyr[r + 1][c + 1]
                    );
                }
            }
            // A pyramid must have height > 1. If dp_pyr[r][c] is h, it means there are h-1 pyramids
            // with height > 1 that have (r, c) as their apex.
            // Example: height 2 means 1 pyramid of height > 1. height 3 means 2 pyramids of height > 1.
            if (dp_pyr[r][c] > 1) {
                totalPyramids += (dp_pyr[r][c] - 1);
            }
        }
    }

    // Calculate dp_inv values (iterating from top-left to bottom-right)
    for (let r = 0; r < m; r++) {
        for (let c = 0; c < n; c++) {
            if (grid[r][c] === 1) {
                // Base case: A single fertile cell forms an inverse pyramid of height 1
                dp_inv[r][c] = 1;
                // If we are not on the first row and the relevant neighbors are within bounds and fertile
                if (r - 1 >= 0 && c - 1 >= 0 && c + 1 < n) {
                    // The height of the inverse pyramid at (r, c) is 1 + the minimum height of inverse pyramids
                    // at the three cells above it that would form the next layer of the inverse pyramid.
                    dp_inv[r][c] = 1 + Math.min(
                        dp_inv[r - 1][c - 1],
                        dp_inv[r - 1][c],
                        dp_inv[r - 1][c + 1]
                    );
                }
            }
            // An inverse pyramid must have height > 1. If dp_inv[r][c] is h, it means there are h-1 inverse pyramids
            // with height > 1 that have (r, c) as their apex.
            if (dp_inv[r][c] > 1) {
                totalPyramids += (dp_inv[r][c] - 1);
            }
        }
    }

    return totalPyramids;
};