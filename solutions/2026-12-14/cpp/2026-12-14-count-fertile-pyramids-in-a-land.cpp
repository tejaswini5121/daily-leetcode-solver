```cpp
// Summary: Counts pyramidal and inverse pyramidal plots of fertile cells in a grid.
// Problem Link: https://leetcode.com/problems/count-fertile-pyramids-in-a-land/
// Approach:
// We can solve this problem using dynamic programming.
// For pyramidal plots:
// Let dp_up[r][c] be the height of the upward-pointing pyramid with apex at (r, c).
// If grid[r][c] is 0, dp_up[r][c] = 0.
// If grid[r][c] is 1, dp_up[r][c] = 1 + min(dp_up[r-1][c-1], dp_up[r-1][c], dp_up[r-1][c+1]) (handling boundary conditions).
// The number of pyramidal plots with apex (r, c) and height h is h-1 (since height must be > 1).
// For inverse pyramidal plots:
// Let dp_down[r][c] be the height of the downward-pointing pyramid with apex at (r, c).
// If grid[r][c] is 0, dp_down[r][c] = 0.
// If grid[r][c] is 1, dp_down[r][c] = 1 + min(dp_down[r+1][c-1], dp_down[r+1][c], dp_down[r+1][c+1]) (handling boundary conditions).
// The number of inverse pyramidal plots with apex (r, c) and height h is h-1.
// We iterate through the grid, compute these DP values, and sum up the counts.
// Time Complexity: O(m * n), where m is the number of rows and n is the number of columns. We iterate through the grid twice.
// Space Complexity: O(m * n) for storing the DP tables.
#include <vector>
#include <algorithm>

class Solution {
public:
    int countPyramids(std::vector<std::vector<int>>& grid) {
        int m = grid.size();
        int n = grid[0].size();
        
        // dp_up[r][c]: stores the height of the upward-pointing pyramid with apex at (r, c).
        std::vector<std::vector<int>> dp_up(m, std::vector<int>(n, 0));
        // dp_down[r][c]: stores the height of the downward-pointing pyramid with apex at (r, c).
        std::vector<std::vector<int>> dp_down(m, std::vector<int>(n, 0));
        
        long long total_pyramids = 0;
        
        // Calculate dp_up and count upward-pointing pyramids.
        // Iterate from top to bottom.
        for (int r = 0; r < m; ++r) {
            for (int c = 0; c < n; ++c) {
                if (grid[r][c] == 1) {
                    // If it's the first row or first/last column, the pyramid height is at least 1.
                    if (r == 0 || c == 0 || c == n - 1) {
                        dp_up[r][c] = 1;
                    } else {
                        // The height of an upward pyramid at (r, c) is 1 (for the cell itself)
                        // plus the minimum height of pyramids at its top-left, top, and top-right neighbors.
                        // This is because the base of the pyramid at (r, c) is determined by the row above it,
                        // and it needs to be a contiguous fertile region that supports the current cell.
                        dp_up[r][c] = 1 + std::min({dp_up[r-1][c-1], dp_up[r-1][c], dp_up[r-1][c+1]});
                    }
                    // A pyramid of height h contributes h-1 pyramids (since height must be > 1).
                    // For example, a pyramid of height 3 supports 2 pyramids (height 2 and height 3).
                    // The apex is the top cell. So, if dp_up[r][c] is h, it means we can form
                    // pyramids of heights 2, 3, ..., h ending at this row with this apex.
                    // Each such pyramid of height k contributes one plot. So we add dp_up[r][c] - 1.
                    total_pyramids += (dp_up[r][c] > 1 ? dp_up[r][c] - 1 : 0);
                }
            }
        }
        
        // Calculate dp_down and count downward-pointing pyramids.
        // Iterate from bottom to top.
        for (int r = m - 1; r >= 0; --r) {
            for (int c = 0; c < n; ++c) {
                if (grid[r][c] == 1) {
                    // If it's the last row or first/last column, the pyramid height is at least 1.
                    if (r == m - 1 || c == 0 || c == n - 1) {
                        dp_down[r][c] = 1;
                    } else {
                        // The height of a downward pyramid at (r, c) is 1 (for the cell itself)
                        // plus the minimum height of pyramids at its bottom-left, bottom, and bottom-right neighbors.
                        dp_down[r][c] = 1 + std::min({dp_down[r+1][c-1], dp_down[r+1][c], dp_down[r+1][c+1]});
                    }
                    // A pyramid of height h contributes h-1 pyramids.
                    // The apex is the bottom cell. So, if dp_down[r][c] is h, it means we can form
                    // pyramids of heights 2, 3, ..., h starting at this row with this apex.
                    // Each such pyramid of height k contributes one plot. So we add dp_down[r][c] - 1.
                    total_pyramids += (dp_down[r][c] > 1 ? dp_down[r][c] - 1 : 0);
                }
            }
        }
        
        return total_pyramids;
    }
};
```