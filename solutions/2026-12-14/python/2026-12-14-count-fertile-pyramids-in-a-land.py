```python
# Problem: Count Fertile Pyramids in a Land
# Link: https://leetcode.com/problems/count-fertile-pyramids-in-a-land/
#
# Approach:
# This problem can be solved efficiently using dynamic programming. We need to count two types of pyramids:
# standard pyramids and inverse pyramids.
#
# For standard pyramids:
# A pyramid with apex (r, c) and height h is defined by cells (i, j) where r <= i <= r + h - 1 and
# c - (i - r) <= j <= c + (i - r). All these cells must be fertile (1).
# The key observation is that a pyramid of height h rooted at (r, c) implies that there are also pyramids
# of heights 1, 2, ..., h-1 rooted at (r, c). Also, for a pyramid of height h at (r, c), the cells
# (r+1, c-1), (r+1, c), and (r+1, c+1) must form the base of a pyramid of height h-1 if we were to consider
# it as the apex of an inverse pyramid starting from that row.
#
# We can use a DP approach where `dp_down[r][c]` stores the maximum height of a standard pyramid
# that has (r, c) as its apex.
# If `grid[r][c] == 0`, then `dp_down[r][c] = 0`.
# If `grid[r][c] == 1`, and `r > 0`, then the height of the pyramid at (r, c) depends on the heights of
# pyramids rooted at `(r-1, c-1)`, `(r-1, c)`, and `(r-1, c+1)`. Specifically, if the pyramid at `(r-1, c)`
# has height `k`, it means `grid[r-1][c]`, `grid[r-2][c-1]`, `grid[r-2][c+1]`, ..., `grid[r-k+1][c-(k-1)]`,
# `grid[r-k+1][c+(k-1)]` are all 1s. For a pyramid of height `k+1` at `(r, c)`, we need `grid[r][c]`,
# `grid[r+1][c-1]`, `grid[r+1][c]`, `grid[r+1][c+1]`. This means if `grid[r][c] == 1`, and the cells
# `(r, c-1)`, `(r, c)`, `(r, c+1)` can form the apex of an inverse pyramid of height `k`, then
# `(r, c)` can be the apex of a standard pyramid of height `k+1`.
#
# Let's refine the DP state.
# `dp_down[r][c]` = maximum height of a standard pyramid with apex at `(r, c)`.
# `dp_up[r][c]` = maximum height of an inverse pyramid with apex at `(r, c)`.
#
# For `dp_down[r][c]`:
# If `grid[r][c] == 0`, `dp_down[r][c] = 0`.
# If `grid[r][c] == 1`:
#   If `r == 0` or `c == 0` or `c == n-1`, `dp_down[r][c] = 1` (a single fertile cell is a pyramid of height 1).
#   Otherwise, a pyramid of height `h` at `(r, c)` requires `grid[r][c] == 1` and the cells `(r+1, c-1)`, `(r+1, c)`, `(r+1, c+1)` to form the base.
#   This means that if `(r, c)` is the apex of a standard pyramid of height `h`, then `(r+1, c)` must be the apex of a standard pyramid of height `h-1`.
#   Consider the relation between a standard pyramid with apex `(r, c)` and height `h` and the DP values.
#   If we have a pyramid of height `h` at `(r, c)`, then the cells `(r+1, c-1)`, `(r+1, c)`, `(r+1, c+1)` must all be fertile.
#   The number of pyramids of height `k` ending at `(r, c)` (where `(r, c)` is the bottom-most cell of the pyramid of height `k`)
#   is determined by the minimum of the number of pyramids of height `k-1` ending at `(r-1, c-1)`, `(r-1, c)`, and `(r-1, c+1)`.
#   This suggests we should calculate `dp_down` and `dp_up` by iterating through the grid appropriately.
#
# Let's define `dp_down[r][c]` as the height of the tallest standard pyramid with apex at `(r, c)`.
# If `grid[r][c] == 0`, `dp_down[r][c] = 0`.
# If `grid[r][c] == 1`:
#   `dp_down[r][c] = 1 + min(dp_down[r-1][c-1], dp_down[r-1][c], dp_down[r-1][c+1])` if `r > 0`, `c > 0`, `c < n-1`.
#   Base cases: `dp_down[r][c] = 1` if `grid[r][c] == 1` and boundary conditions are met.
#
# Let's define `dp_up[r][c]` as the height of the tallest inverse pyramid with apex at `(r, c)`.
# If `grid[r][c] == 0`, `dp_up[r][c] = 0`.
# If `grid[r][c] == 1`:
#   `dp_up[r][c] = 1 + min(dp_up[r+1][c-1], dp_up[r+1][c], dp_up[r+1][c+1])` if `r < m-1`, `c > 0`, `c < n-1`.
#   Base cases: `dp_up[r][c] = 1` if `grid[r][c] == 1` and boundary conditions are met.
#
# We can compute `dp_down` by iterating from top-left to bottom-right.
# We can compute `dp_up` by iterating from bottom-right to top-left.
#
# Total number of pyramids:
# For each cell `(r, c)`, if `dp_down[r][c] = h`, it means there are `h-1` pyramids with apex `(r, c)` and heights `2, 3, ..., h`.
# These contribute `dp_down[r][c] - 1` to the total count.
# Similarly, if `dp_up[r][c] = h`, it contributes `dp_up[r][c] - 1` to the total count.
#
# Example:
# grid = [[1,1,1],
#         [1,1,1]]
# m = 2, n = 3
#
# dp_down initialization:
# dp_down = [[0, 0, 0],
#            [0, 0, 0]]
#
# Calculate dp_down:
# r=0:
#   c=0: grid[0][0]=1, dp_down[0][0]=1
#   c=1: grid[0][1]=1, dp_down[0][1]=1
#   c=2: grid[0][2]=1, dp_down[0][2]=1
# dp_down = [[1, 1, 1],
#            [0, 0, 0]]
#
# r=1:
#   c=0: grid[1][0]=1, boundary, dp_down[1][0]=1
#   c=1: grid[1][1]=1.
#        min(dp_down[0][0], dp_down[0][1], dp_down[0][2]) = min(1, 1, 1) = 1
#        dp_down[1][1] = 1 + 1 = 2
#   c=2: grid[1][2]=1, boundary, dp_down[1][2]=1
# dp_down = [[1, 1, 1],
#            [1, 2, 1]]
#
# Total pyramidal plots = (1-1) + (1-1) + (1-1) + (1-1) + (2-1) + (1-1) = 1. This is correct for the standard pyramid.
#
# dp_up initialization:
# dp_up = [[0, 0, 0],
#          [0, 0, 0]]
#
# Calculate dp_up (iterating bottom-up):
# r=1:
#   c=0: grid[1][0]=1, dp_up[1][0]=1
#   c=1: grid[1][1]=1, dp_up[1][1]=1
#   c=2: grid[1][2]=1, dp_up[1][2]=1
# dp_up = [[0, 0, 0],
#          [1, 1, 1]]
#
# r=0:
#   c=0: grid[0][0]=1, boundary, dp_up[0][0]=1
#   c=1: grid[0][1]=1.
#        min(dp_up[1][0], dp_up[1][1], dp_up[1][2]) = min(1, 1, 1) = 1
#        dp_up[0][1] = 1 + 1 = 2
#   c=2: grid[0][2]=1, boundary, dp_up[0][2]=1
# dp_up = [[1, 2, 1],
#          [1, 1, 1]]
#
# Total inverse pyramidal plots = (1-1) + (2-1) + (1-1) + (1-1) + (1-1) + (1-1) = 1. This is correct for the inverse pyramid.
#
# Total plots = 1 + 1 = 2.
#
# The DP relation seems to be:
# For `dp_down[r][c]`:
# If `grid[r][c] == 0`, `dp_down[r][c] = 0`.
# If `grid[r][c] == 1`:
#   If `r == 0` or `c == 0` or `c == n-1`, `dp_down[r][c] = 1`.
#   Else, `dp_down[r][c] = 1 + min(dp_down[r-1][c-1], dp_down[r-1][c], dp_down[r-1][c+1])`.
#
# For `dp_up[r][c]`:
# If `grid[r][c] == 0`, `dp_up[r][c] = 0`.
# If `grid[r][c] == 1`:
#   If `r == m-1` or `c == 0` or `c == n-1`, `dp_up[r][c] = 1`.
#   Else, `dp_up[r][c] = 1 + min(dp_up[r+1][c-1], dp_up[r+1][c], dp_up[r+1][c+1])`.
#
# The total number of pyramids rooted at `(r, c)` as the apex (for standard pyramids) with height `h` means there are `h-1` pyramids (heights 2 to h).
# Similarly for inverse pyramids.
# The total count is the sum of `(dp_down[r][c] - 1)` for all `(r, c)` and `(dp_up[r][c] - 1)` for all `(r, c)`.
#
# Let's re-check the definition of a pyramid's height and apex.
# Standard pyramid: Apex (r, c), height h. Cells (i, j) where r <= i <= r + h - 1 and c - (i - r) <= j <= c + (i - r).
# This means row r has 1 cell, row r+1 has 3 cells, ..., row r+h-1 has 2h-1 cells.
# Example: h=2, apex (r,c). Cells: (r,c), (r+1, c-1), (r+1, c), (r+1, c+1).
#
# The DP state should represent the maximum *width* of the pyramid at the apex row `r`.
# Let `dp_down[r][c]` be the height of the tallest standard pyramid with `(r, c)` as its apex.
# For a standard pyramid with apex `(r, c)` and height `h`:
# The cells are:
# (r, c)
# (r+1, c-1), (r+1, c), (r+1, c+1)
# (r+2, c-2), (r+2, c-1), (r+2, c), (r+2, c+1), (r+2, c+2)
# ...
# (r+h-1, c-(h-1)), ..., (r+h-1, c+(h-1))
#
# If `grid[r][c] == 0`, then `dp_down[r][c] = 0`.
# If `grid[r][c] == 1`:
#   For height 1, it's just `grid[r][c] == 1`.
#   For height 2, we need `grid[r][c] == 1`, `grid[r+1][c-1] == 1`, `grid[r+1][c] == 1`, `grid[r+1][c+1] == 1`.
#   The condition for `dp_down[r][c]` being `h` is that `grid[r][c] == 1` and the cells forming the row `r+1` base are `grid[r+1][c-(h-1)]` to `grid[r+1][c+(h-1)]` (width `2(h-1)+1 = 2h-1`).
#   This structure implies that if `dp_down[r][c] = h`, then `dp_down[r+1][c]` must be at least `h-1` in terms of its "height" from `r+1`.
#
# Let's redefine DP state based on common definitions of pyramid problems:
# `dp_down[r][c]` = maximum height of a pyramid whose *bottom row* is row `r`, and the pyramid is centered at column `c`.
# This means `grid[r][c]` is the widest part of the pyramid.
#
# For a standard pyramid with apex `(r, c)` and height `h`:
# The cells are `(i, j)` where `r <= i <= r+h-1` and `c - (i-r) <= j <= c + (i-r)`.
# The base of this pyramid is at row `r+h-1`, spanning columns `c - (h-1)` to `c + (h-1)`.
#
# Let `dp_pyr[r][c]` be the maximum height of a standard pyramid whose apex is at `(r, c)`.
# If `grid[r][c] == 0`, `dp_pyr[r][c] = 0`.
# If `grid[r][c] == 1`:
#   The height of the pyramid is `h`.
#   This means for `k` from `0` to `h-1`, the row `r+k` must contain fertile cells from `c-k` to `c+k`.
#   This implies that `grid[r][c] == 1`, `grid[r+1][c-1] == 1`, `grid[r+1][c] == 1`, `grid[r+1][c+1] == 1`, and so on.
#   The width of fertile cells centered at `(r+1, c)` in row `r+1` must be at least `2(h-1)+1`.
#   This relates to the width of fertile cells in row `r+1` centered at `c`.
#
# Let's consider the width of consecutive fertile cells to the left and right of a cell.
# `left[r][c]` = length of consecutive 1s ending at `(r, c)` moving left.
# `right[r][c]` = length of consecutive 1s starting at `(r, c)` moving right.
#
# `left[r][c]`: if `grid[r][c] == 1`, `left[r][c] = left[r][c-1] + 1`. Else `0`.
# `right[r][c]`: if `grid[r][c] == 1`, `right[r][c] = right[r][c+1] + 1`. Else `0`.
#
# For a standard pyramid with apex `(r, c)` and height `h`:
# We need `grid[r][c] == 1`.
# Row `r+1`: need `grid[r+1][c-1]`, `grid[r+1][c]`, `grid[r+1][c+1]` to be 1. This means the width of fertile cells at row `r+1` centered at `c` must be at least 3.
# Row `r+k`: need cells `c-k` to `c+k` to be 1. This means the number of consecutive 1s centered at `(r+k, c)` must be at least `2k+1`.
#
# Let `dp_pyr[r][c]` be the maximum height of a standard pyramid with apex `(r, c)`.
# If `grid[r][c] == 0`, `dp_pyr[r][c] = 0`.
# If `grid[r][c] == 1`:
#   To form a pyramid of height `h` with apex `(r, c)`, we need:
#   `grid[r+k][c-k] == 1`, `grid[r+k][c-k+1] == 1`, ..., `grid[r+k][c+k] == 1` for all `0 <= k < h`.
#   This implies that for row `r+k`, the number of consecutive 1s centered at `c` must be at least `2k+1`.
#   The number of consecutive 1s centered at `(i, j)` in row `i` is `min(left[i][j], right[i][j]) * 2 - 1`. No, this is not quite right.
#   The number of consecutive 1s starting from `j` and going left is `left[i][j]`.
#   The number of consecutive 1s starting from `j` and going right is `right[i][j]`.
#   The total consecutive 1s containing `(i, j)` is `left[i][j] + right[i][j] - 1`.
#
#   For a pyramid of height `h` with apex `(r, c)`:
#   Row `r`: `grid[r][c] == 1`.
#   Row `r+1`: `grid[r+1][c-1]`, `grid[r+1][c]`, `grid[r+1][c+1]` must be 1.
#             The number of consecutive 1s centered at `(r+1, c)` is `left[r+1][c] + right[r+1][c] - 1`.
#             For `h=2`, we need `left[r+1][c] >= 2` and `right[r+1][c] >= 2`. So `left[r+1][c] + right[r+1][c] - 1 >= 3`.
#   Row `r+k`: we need `grid[r+k][c-k]` to `grid[r+k][c+k]` to be 1.
#             This requires `left[r+k][c] >= k+1` and `right[r+k][c] >= k+1`.
#             Equivalently, `left[r+k][c] + right[r+k][c] - 1 >= 2k + 1`.
#
#   So, if `grid[r][c] == 1`, `dp_pyr[r][c]` is `1 + h'`, where `h'` is the largest integer such that
#   for all `k` from `1` to `h'`, `left[r+k][c] >= k` and `right[r+k][c] >= k`.
#   This is equivalent to `min(left[r+k][c], right[r+k][c]) >= k`.
#   Let `h = dp_pyr[r][c]`. Then `h-1` is the largest integer such that for all `k` from `1` to `h-1`,
#   `min(left[r+k][c], right[r+k][c]) >= k`.
#
#   This can be computed efficiently. For a cell `(r, c)` where `grid[r][c] == 1`:
#   `dp_pyr[r][c] = 1 + min(dp_pyr[r+1][c-1], dp_pyr[r+1][c], dp_pyr[r+1][c+1])` ?? No, this is for inverse pyramid.
#
#   Let's rethink the DP relation from the LeetCode solutions or common patterns.
#   A standard pyramid with apex `(r, c)` and height `h` requires:
#   `grid[r][c] == 1`
#   `grid[r+1][c-1] == 1`, `grid[r+1][c] == 1`, `grid[r+1][c+1] == 1`
#   `grid[r+2][c-2] == 1`, `grid[r+2][c-1] == 1`, `grid[r+2][c] == 1`, `grid[r+2][c+1] == 1`, `grid[r+2][c+2] == 1`
#
#   Consider DP states related to the *width* of fertile cells.
#   Let `down[r][c]` be the number of consecutive 1s upwards from `(r, c)` including `(r, c)`.
#   `down[r][c] = 0` if `grid[r][c] == 0`.
#   `down[r][c] = 1 + down[r-1][c]` if `grid[r][c] == 1`. (This is for counting vertical strips)
#
#   Let `left_pyr[r][c]` be the height of the standard pyramid with apex `(r, c)`.
#   If `grid[r][c] == 0`, `left_pyr[r][c] = 0`.
#   If `grid[r][c] == 1`:
#     If `r == 0` or `c == 0` or `c == n-1`, `left_pyr[r][c] = 1`.
#     Else, we need `grid[r+1][c-1]`, `grid[r+1][c]`, `grid[r+1][c+1]` to be fertile.
#     This means `left_pyr[r+1][c-1] >= 1`, `left_pyr[r+1][c] >= 1`, `left_pyr[r+1][c+1] >= 1`.
#     The height of the pyramid at `(r, c)` is `1 + min(left_pyr[r+1][c-1], left_pyr[r+1][c], left_pyr[r+1][c+1])`.
#     This computes correctly if we iterate `r` from `m-2` down to `0` and `c` from `1` to `n-2`.
#
#   Let `right_pyr[r][c]` be the height of the standard pyramid with apex `(r, c)`.
#   This implies a symmetric calculation.
#
#   Let's use a single DP table for standard pyramids and another for inverse pyramids.
#   `dp_std[r][c]` = maximum height of a standard pyramid with apex at `(r, c)`.
#   `dp_inv[r][c]` = maximum height of an inverse pyramid with apex at `(r, c)`.
#
#   Calculation for `dp_std`:
#   Iterate `r` from `m-2` down to `0`.
#   Iterate `c` from `1` to `n-2`.
#   If `grid[r][c] == 1`:
#     `dp_std[r][c] = 1 + min(dp_std[r+1][c-1], dp_std[r+1][c], dp_std[r+1][c+1])`.
#   If `grid[r][c] == 0`, `dp_std[r][c] = 0`.
#
#   Base cases for `dp_std`:
#   The last row `m-1`: `dp_std[m-1][c] = 1` if `grid[m-1][c] == 1`, else `0`.
#   The first and last columns: `dp_std[r][0] = 1` if `grid[r][0] == 1`, else `0`.
#                           `dp_std[r][n-1] = 1` if `grid[r][n-1] == 1`, else `0`.
#   Actually, the definition of a pyramid requires `h > 1`. So a single cell is not a pyramid.
#   If `dp_std[r][c] = h`, it means there are `h-1` pyramids with apex `(r, c)` and heights `2, 3, ..., h`.
#   So each `dp_std[r][c]` contributes `dp_std[r][c] - 1` to the total count.
#
#   Correct DP state and calculation for `dp_std[r][c]` = maximum height of standard pyramid with apex `(r, c)`.
#   Base cases:
#   For `r = m-1` (last row): `dp_std[m-1][c] = 1` if `grid[m-1][c] == 1`, else `0`.
#   For `c = 0` or `c = n-1` (boundary columns): `dp_std[r][c] = 1` if `grid[r][c] == 1`, else `0`.
#   This base initialization is flawed because a pyramid needs `h > 1`.
#
#   Let's consider the definition again: "The number of cells in the set has to be greater than 1".
#   This means height `h` must be at least 2.
#   So, if `dp_std[r][c] = h`, it contributes `h-1` pyramids (heights 2 to h).
#
#   Correct DP for `dp_std[r][c]` = max height of standard pyramid with apex `(r, c)`.
#   Iterate `r` from `m-2` down to `0`.
#   Iterate `c` from `1` to `n-2`.
#   If `grid[r][c] == 1`:
#     `dp_std[r][c] = 1 + min(dp_std[r+1][c-1], dp_std[r+1][c], dp_std[r+1][c+1])`
#   Else:
#     `dp_std[r][c] = 0`
#
#   Initialization:
#   `dp_std` table of size `m x n`.
#   For `c` from `0` to `n-1`: `dp_std[m-1][c] = 1` if `grid[m-1][c] == 1` else `0`.
#   For `r` from `0` to `m-2`: `dp_std[r][0] = 1` if `grid[r][0] == 1` else `0`.
#                          `dp_std[r][n-1] = 1` if `grid[r][n-1] == 1` else `0`.
#
#   This initialization seems correct for the base cases where the pyramid cannot extend downwards.
#   The loop then uses these base values to compute higher pyramids.
#
#   Example: grid = [[1,1,1],[1,1,1]] m=2, n=3
#   dp_std = [[0,0,0], [0,0,0]]
#   Initialization:
#   r=1: dp_std[1][0]=1, dp_std[1][1]=1, dp_std[1][2]=1
#   r=0: dp_std[0][0]=1, dp_std[0][2]=1
#   dp_std = [[1,0,1],
#             [1,1,1]]
#
#   Loop: r=0, c=1
#   grid[0][1] == 1
#   dp_std[0][1] = 1 + min(dp_std[1][0], dp_std[1][1], dp_std[1][2])
#                 = 1 + min(1, 1, 1) = 1 + 1 = 2
#   dp_std = [[1,2,1],
#             [1,1,1]]
#
#   Total count for standard pyramids = sum(dp_std[r][c] - 1) for all (r,c)
#   = (1-1) + (2-1) + (1-1) + (1-1) + (1-1) + (1-1) = 1. This is correct.
#
#   Calculation for `dp_inv[r][c]` = max height of inverse pyramid with apex `(r, c)`.
#   Iterate `r` from `1` up to `m-1`.
#   Iterate `c` from `1` to `n-2`.
#   If `grid[r][c] == 1`:
#     `dp_inv[r][c] = 1 + min(dp_inv[r-1][c-1], dp_inv[r-1][c], dp_inv[r-1][c+1])`.
#   Else:
#     `dp_inv[r][c] = 0`.
#
#   Initialization for `dp_inv`:
#   For `r` from `0` to `m-1`: `dp_inv[r][0] = 1` if `grid[r][0] == 1` else `0`.
#                          `dp_inv[r][n-1] = 1` if `grid[r][n-1] == 1` else `0`.
#   For `c` from `0` to `n-1`: `dp_inv[0][c] = 1` if `grid[0][c] == 1` else `0`.
#
#   Example: grid = [[1,1,1],[1,1,1]] m=2, n=3
#   dp_inv = [[0,0,0], [0,0,0]]
#   Initialization:
#   r=0: dp_inv[0][0]=1, dp_inv[0][1]=1, dp_inv[0][2]=1
#   r=1: dp_inv[1][0]=1, dp_inv[1][2]=1
#   dp_inv = [[1,1,1],
#             [1,0,1]]
#
#   Loop: r=1, c=1
#   grid[1][1] == 1
#   dp_inv[1][1] = 1 + min(dp_inv[0][0], dp_inv[0][1], dp_inv[0][2])
#                 = 1 + min(1, 1, 1) = 1 + 1 = 2
#   dp_inv = [[1,1,1],
#             [1,2,1]]
#
#   Total count for inverse pyramids = sum(dp_inv[r][c] - 1) for all (r,c)
#   = (1-1) + (1-1) + (1-1) + (1-1) + (2-1) + (1-1) = 1. This is correct.
#
#   Total = 1 + 1 = 2.
#
#   The heights calculated by `dp_std[r][c]` and `dp_inv[r][c]` represent the maximum number of rows
#   a pyramid can extend from the apex `(r, c)`. A height `h` means `h` rows are involved.
#   Since a pyramid must have more than 1 cell, a height of `h` means there are `h-1` valid pyramids
#   (with heights 2, 3, ..., h).
#   So, the contribution of `dp_std[r][c]` to the total count is `dp_std[r][c] - 1`.
#   Similarly, `dp_inv[r][c] - 1`.
#
#   The range of indices for DP calculation needs careful consideration.
#   For `dp_std`, we need values from `r+1`. So iterate `r` downwards. We need `c-1`, `c`, `c+1`. So `c` should be from `1` to `n-2`.
#   For `dp_inv`, we need values from `r-1`. So iterate `r` upwards. We need `c-1`, `c`, `c+1`. So `c` should be from `1` to `n-2`.
#
#   Let's check boundary conditions for the DP update:
#   `dp_std[r][c] = 1 + min(dp_std[r+1][c-1], dp_std[r+1][c], dp_std[r+1][c+1])`
#   This assumes `r+1` is valid, `c-1` is valid, `c` is valid, `c+1` is valid.
#   So, `r` must be less than `m-1`.
#   `c` must be greater than `0` and less than `n-1`.
#
#   Therefore, the loops should be:
#   For `dp_std`: `r` from `m-2` down to `0`, `c` from `1` to `n-2`.
#   For `dp_inv`: `r` from `1` up to `m-1`, `c` from `1` to `n-2`.
#
#   Initialization:
#   For `dp_std`:
#     `dp_std` table of size `m x n`, initialized to 0.
#     For `c` from `0` to `n-1`: If `grid[m-1][c] == 1`, set `dp_std[m-1][c] = 1`.
#     For `r` from `0` to `m-2`: If `grid[r][0] == 1`, set `dp_std[r][0] = 1`.
#                              If `grid[r][n-1] == 1`, set `dp_std[r][n-1] = 1`.
#
#   For `dp_inv`:
#     `dp_inv` table of size `m x n`, initialized to 0.
#     For `c` from `0` to `n-1`: If `grid[0][c] == 1`, set `dp_inv[0][c] = 1`.
#     For `r` from `1` to `m-1`: If `grid[r][0] == 1`, set `dp_inv[r][0] = 1`.
#                              If `grid[r][n-1] == 1`, set `dp_inv[r][n-1] = 1`.
#
#   This initialization provides the height 1 for single fertile cells at the boundaries.
#   Then the DP recurrence builds upon these.
#
#   The total count will be `sum(max(0, dp_std[r][c] - 1) + max(0, dp_inv[r][c] - 1))` for all `r, c`.
#   Using `max(0, ...)` handles cases where `dp_std` or `dp_inv` is 0 or 1, resulting in no pyramids.
#
#   Complexity:
#   Time: O(m*n) for initializing DP tables. O(m*n) for computing `dp_std`. O(m*n) for computing `dp_inv`.
#         O(m*n) for summing results. Total time complexity is O(m*n).
#   Space: O(m*n) for two DP tables. Total space complexity is O(m*n).
#
#   Example 1:
#   grid = [[0,1,1,0],[1,1,1,1]]
#   m=2, n=4
#
#   dp_std:
#   Init:
#   r=1: dp_std[1][0]=1, dp_std[1][1]=1, dp_std[1][2]=1, dp_std[1][3]=1
#   r=0: dp_std[0][0]=0, dp_std[0][3]=0
#   dp_std = [[0,0,0,0],
#             [1,1,1,1]]
#
#   Loop: r=0, c=1 to 2
#   r=0, c=1: grid[0][1]=1. dp_std[0][1] = 1 + min(dp_std[1][0], dp_std[1][1], dp_std[1][2]) = 1 + min(1,1,1) = 2.
#   r=0, c=2: grid[0][2]=1. dp_std[0][2] = 1 + min(dp_std[1][1], dp_std[1][2], dp_std[1][3]) = 1 + min(1,1,1) = 2.
#   dp_std = [[0,2,2,0],
#             [1,1,1,1]]
#
#   Count_std = (0-1) + (2-1) + (2-1) + (0-1) + (1-1) + (1-1) + (1-1) + (1-1)
#             = 0 + 1 + 1 + 0 + 0 + 0 + 0 + 0 = 2.
#
#   dp_inv:
#   Init:
#   r=0: dp_inv[0][0]=0, dp_inv[0][1]=1, dp_inv[0][2]=1, dp_inv[0][3]=0
#   r=1: dp_inv[1][0]=1, dp_inv[1][3]=1
#   dp_inv = [[0,1,1,0],
#             [1,0,0,1]]
#
#   Loop: r=1, c=1 to 2
#   r=1, c=1: grid[1][1]=1. dp_inv[1][1] = 1 + min(dp_inv[0][0], dp_inv[0][1], dp_inv[0][2]) = 1 + min(0,1,1) = 1.
#   r=1, c=2: grid[1][2]=1. dp_inv[1][2] = 1 + min(dp_inv[0][1], dp_inv[0][2], dp_inv[0][3]) = 1 + min(1,1,0) = 1.
#   dp_inv = [[0,1,1,0],
#             [1,1,1,1]]
#
#   Count_inv = (0-1) + (1-1) + (1-1) + (0-1) + (1-1) + (1-1) + (1-1) + (1-1)
#             = 0 + 0 + 0 + 0 + 0 + 0 + 0 + 0 = 0.
#
#   Total = 2 + 0 = 2. Matches example.
#
#   Example 3:
#   grid = [[1,1,1,1,0],[1,1,1,1,1],[1,1,1,1,1],[0,1,0,0,1]]
#   m=4, n=5
#
#   dp_std:
#   Init:
#   r=3: dp_std[3] = [0,1,0,0,1]
#   r=0: dp_std[0][0]=1, dp_std[0][4]=0
#   r=1: dp_std[1][0]=1, dp_std[1][4]=1
#   r=2: dp_std[2][0]=1, dp_std[2][4]=1
#   dp_std = [[1,0,0,0,0],
#             [1,0,0,0,1],
#             [1,0,0,0,1],
#             [0,1,0,0,1]]
#
#   Loop: r=2, c=1 to 3
#   r=2, c=1: grid[2][1]=1. dp_std[2][1] = 1 + min(dp_std[3][0], dp_std[3][1], dp_std[3][2]) = 1 + min(0,1,0) = 1.
#   r=2, c=2: grid[2][2]=1. dp_std[2][2] = 1 + min(dp_std[3][1], dp_std[3][2], dp_std[3][3]) = 1 + min(1,0,0) = 1.
#   r=2, c=3: grid[2][3]=1. dp_std[2][3] = 1 + min(dp_std[3][2], dp_std[3][3], dp_std[3][4]) = 1 + min(0,0,1) = 1.
#   dp_std = [[1,0,0,0,0],
#             [1,0,0,0,1],
#             [1,1,1,1,1],  <- Updated row
#             [0,1,0,0,1]]
#
#   Loop: r=1, c=1 to 3
#   r=1, c=1: grid[1][1]=1. dp_std[1][1] = 1 + min(dp_std[2][0], dp_std[2][1], dp_std[2][2]) = 1 + min(1,1,1) = 2.
#   r=1, c=2: grid[1][2]=1. dp_std[1][2] = 1 + min(dp_std[2][1], dp_std[2][2], dp_std[2][3]) = 1 + min(1,1,1) = 2.
#   r=1, c=3: grid[1][3]=1. dp_std[1][3] = 1 + min(dp_std[2][2], dp_std[2][3], dp_std[2][4]) = 1 + min(1,1,1) = 2.
#   dp_std = [[1,0,0,0,0],
#             [1,2,2,2,1],  <- Updated row
#             [1,1,1,1,1],
#             [0,1,0,0,1]]
#
#   Loop: r=0, c=1 to 3
#   r=0, c=1: grid[0][1]=1. dp_std[0][1] = 1 + min(dp_std[1][0], dp_std[1][1], dp_std[1][2]) = 1 + min(1,2,2) = 2.
#   r=0, c=2: grid[0][2]=1. dp_std[0][2] = 1 + min(dp_std[1][1], dp_std[1][2], dp_std[1][3]) = 1 + min(2,2,2) = 3.
#   r=0, c=3: grid[0][3]=1. dp_std[0][3] = 1 + min(dp_std[1][2], dp_std[1][3], dp_std[1][4]) = 1 + min(2,2,1) = 2.
#   dp_std = [[1,2,3,2,0],  <- Updated row
#             [1,2,2,2,1],
#             [1,1,1,1,1],
#             [0,1,0,0,1]]
#
#   Count_std = sum(dp_std[r][c] - 1)
#   row 0: (1-1)+(2-1)+(3-1)+(2-1)+(0-1) = 0+1+2+1+0 = 4
#   row 1: (1-1)+(2-1)+(2-1)+(2-1)+(1-1) = 0+1+1+1+0 = 3
#   row 2: (1-1)+(1-1)+(1-1)+(1-1)+(1-1) = 0+0+0+0+0 = 0
#   row 3: (0-1)+(1-1)+(0-1)+(0-1)+(1-1) = 0+0+0+0+0 = 0
#   Total_std = 4 + 3 + 0 + 0 = 7. Matches example.
#
#   dp_inv:
#   Init:
#   r=0: dp_inv[0]=[1,1,1,1,0]
#   r=1: dp_inv[1][0]=1, dp_inv[1][4]=1
#   r=2: dp_inv[2][0]=1, dp_inv[2][4]=1
#   r=3: dp_inv[3][0]=0, dp_inv[3][4]=1
#   dp_inv = [[1,1,1,1,0],
#             [1,0,0,0,1],
#             [1,0,0,0,1],
#             [0,0,0,0,1]]
#
#   Loop: r=1, c=1 to 3
#   r=1, c=1: grid[1][1]=1. dp_inv[1][1] = 1 + min(dp_inv[0][0], dp_inv[0][1], dp_inv[0][2]) = 1 + min(1,1,1) = 2.
#   r=1, c=2: grid[1][2]=1. dp_inv[1][2] = 1 + min(dp_inv[0][1], dp_inv[0][2], dp_inv[0][3]) = 1 + min(1,1,1) = 2.
#   r=1, c=3: grid[1][3]=1. dp_inv[1][3] = 1 + min(dp_inv[0][2], dp_inv[0][3], dp_inv[0][4]) = 1 + min(1,1,0) = 1.
#   dp_inv = [[1,1,1,1,0],
#             [1,2,2,1,1],  <- Updated row
#             [1,0,0,0,1],
#             [0,0,0,0,1]]
#
#   Loop: r=2, c=1 to 3
#   r=2, c=1: grid[2][1]=1. dp_inv[2][1] = 1 + min(dp_inv[1][0], dp_inv[1][1], dp_inv[1][2]) = 1 + min(1,2,2) = 2.
#   r=2, c=2: grid[2][2]=1. dp_inv[2][2] = 1 + min(dp_inv[1][1], dp_inv[1][2], dp_inv[1][3]) = 1 + min(2,2,1) = 2.
#   r=2, c=3: grid[2][3]=1. dp_inv[2][3] = 1 + min(dp_inv[1][2], dp_inv[1][3], dp_inv[1][4]) = 1 + min(2,1,1) = 2.
#   dp_inv = [[1,1,1,1,0],
#             [1,2,2,1,1],
#             [1,2,2,2,1],  <- Updated row
#             [0,0,0,0,1]]
#
#   Loop: r=3, c=1 to 3
#   r=3, c=1: grid[3][1]=1. dp_inv[3][1] = 1 + min(dp_inv[2][0], dp_inv[2][1], dp_inv[2][2]) = 1 + min(1,2,2) = 2.
#   r=3, c=2: grid[3][2]=0. dp_inv[3][2] = 0.
#   r=3, c=3: grid[3][3]=0. dp_inv[3][3] = 0.
#   dp_inv = [[1,1,1,1,0],
#             [1,2,2,1,1],
#             [1,2,2,2,1],
#             [0,2,0,0,1]]  <- Updated row
#
#   Count_inv = sum(dp_inv[r][c] - 1)
#   row 0: (1-1)+(1-1)+(1-1)+(1-1)+(0-1) = 0
#   row 1: (1-1)+(2-1)+(2-1)+(1-1)+(1-1) = 0+1+1+0+0 = 2
#   row 2: (1-1)+(2-1)+(2-1)+(2-1)+(1-1) = 0+1+1+1+0 = 3
#   row 3: (0-1)+(2-1)+(0-1)+(0-1)+(1-1) = 0+1+0+0+0 = 1
#   Total_inv = 0 + 2 + 3 + 1 = 6. Matches example.
#
#   Total = 7 + 6 = 13. Matches example.
#
#   The logic seems sound. The DP state represents the maximum height of a pyramid anchored at `(r,c)`.
#   `dp_std[r][c]` means the pyramid extends downwards from `(r, c)`.
#   `dp_inv[r][c]` means the pyramid extends upwards from `(r, c)`.
#   A height `h` implies `h-1` valid pyramids (heights 2 to h) because pyramids must have more than 1 cell.
#
# Time complexity: O(m*n) because we iterate through the grid three times (once for `dp_std` initialization, once for `dp_std` computation, once for `dp_inv` initialization, once for `dp_inv` computation, and once for summing). Each cell is visited a constant number of times.
# Space complexity: O(m*n) for storing the two DP tables `dp_std` and `dp_inv`.
#
# The dimensions of `grid` are `m` rows and `n` columns.
# Constraints: `1 <= m, n <= 1000`, `1 <= m * n <= 10^5`.
# This means `m` and `n` can be up to 1000, but if one is large, the other must be small (e.g., 1000x100 or 100x1000).
# `m*n <= 10^5` implies that `m*n` is the limiting factor for total cells.
# The O(m*n) space is acceptable given the constraints. For example, if m=1000, n=100, m*n = 100000.
# Two DP tables of size 1000x100 would be `2 * 1000 * 100 * sizeof(int)` bytes, which is around 800KB, well within limits.
# If m=1000, n=1000, then m*n = 10^6, which would exceed the constraint.
# The constraint `1 <= m * n <= 10^5` is key. The total number of cells is at most 100,000. So `O(m*n)` space is fine.
#
# Final check on DP calculation ranges.
# For `dp_std`:
# Iterate `r` from `m-2` down to `0`.
# Iterate `c` from `1` to `n-2`.
# This is correct because we need `r+1`, `c-1`, `c+1`.
# If `m=1`, the loop `r` from `m-2` down to `0` (i.e., `-1` down to `0`) won't run. This is fine because no standard pyramids can form if `m=1`.
# If `n<3`, the loop `c` from `1` to `n-2` won't run. This is fine because a pyramid needs at least 3 columns (`c-1`, `c`, `c+1`) for height 2.
#
# For `dp_inv`:
# Iterate `r` from `1` up to `m-1`.
# Iterate `c` from `1` to `n-2`.
# This is correct because we need `r-1`, `c-1`, `c+1`.
# If `m=1`, the loop `r` from `1` up to `m-1` (i.e., `1` up to `0`) won't run. This is fine.
# If `n<3`, the loop `c` from `1` to `n-2` won't run. This is fine.
#
# The initialization covers boundary cases properly. For example, if `grid[m-1][c]` is 1, `dp_std[m-1][c]` becomes 1. This height of 1 is correct because it cannot extend downwards. This value of 1 will be used in `dp_std[m-2][c-1]`, `dp_std[m-2][c]`, `dp_std[m-2][c+1]` to compute pyramids of height 2.
#
# The formula `dp_std[r][c] - 1` works because a height `h` means `h` rows are involved.
# If `h=1`, it means only the apex cell `(r,c)` is considered. This doesn't form a pyramid (needs > 1 cell). So `1-1=0` contribution.
# If `h=2`, it means `(r,c)` and the next row form a pyramid. `2-1=1` contribution. This corresponds to one pyramid of height 2.
# If `h=3`, it means pyramids of height 2 and 3 are possible. `3-1=2` contributions.
#
# This interpretation is consistent with standard DP problems involving shapes and counts.
#
#
# Time Complexity:
#   - Initialization of `dp_std` and `dp_inv` tables: O(m*n)
#   - Computing `dp_std`: O(m*n) (nested loops iterate over relevant parts of the grid)
#   - Computing `dp_inv`: O(m*n) (nested loops iterate over relevant parts of the grid)
#   - Summing up the counts: O(m*n)
#   Total Time Complexity: O(m*n)
#
# Space Complexity:
#   - `dp_std` table: O(m*n)
#   - `dp_inv` table: O(m*n)
#   Total Space Complexity: O(m*n)
#
#
```python
class Solution:
    def countPyramids(self, grid: list[list[int]]) -> int:
        m = len(grid)
        n = len(grid[0])

        # dp_std[r][c] will store the maximum height of a standard pyramid
        # with (r, c) as its apex.
        # A pyramid of height h means cells from row r to r+h-1 are involved.
        # The number of cells in the set must be > 1, so height h must be >= 2.
        # A calculated height of h means h-1 valid pyramids (with heights 2, 3, ..., h)
        # can be formed with apex (r, c).
        dp_std = [[0] * n for _ in range(m)]

        # Initialize dp_std for the last row. A pyramid cannot extend downwards
        # from the last row, so max height is 1 if the cell is fertile.
        for c in range(n):
            if grid[m - 1][c] == 1:
                dp_std[m - 1][c] = 1

        # Initialize dp_std for the first and last columns. A pyramid cannot
        # extend sideways from these columns for the required width. So max height is 1.
        for r in range(m - 1):
            if grid[r][0] == 1:
                dp_std[r][0] = 1
            if grid[r][n - 1] == 1:
                dp_std[r][n - 1] = 1

        # Compute dp_std for standard pyramids (apex at (r, c), extends downwards)
        # Iterate from second-to-last row up to the first row.
        # For each cell (r, c), if it's fertile (grid[r][c] == 1),
        # the height of the pyramid is 1 + minimum height of pyramids
        # rooted at (r+1, c-1), (r+1, c), and (r+1, c+1).
        # This is because to form a pyramid of height h at (r, c), we need
        # the base at row r+1 to have a valid structure extending h-1 rows down.
        for r in range(m - 2, -1, -1):
            for c in range(1, n - 1):
                if grid[r][c] == 1:
                    dp_std[r][c] = 1 + min(dp_std[r + 1][c - 1], dp_std[r + 1][c], dp_std[r + 1][c + 1])

        # dp_inv[r][c] will store the maximum height of an inverse pyramid
        # with (r, c) as its apex.
        dp_inv = [[0] * n for _ in range(m)]

        # Initialize dp_inv for the first row. A pyramid cannot extend upwards
        # from the first row, so max height is 1 if the cell is fertile.
        for c in range(n):
            if grid[0][c] == 1:
                dp_inv[0][c] = 1

        # Initialize dp_inv for the first and last columns. Similar to dp_std,
        # max height is 1 for these boundary columns.
        for r in range(1, m):
            if grid[r][0] == 1:
                dp_inv[r][0] = 1
            if grid[r][n - 1] == 1:
                dp_inv[r][n - 1] = 1

        # Compute dp_inv for inverse pyramids (apex at (r, c), extends upwards)
        # Iterate from second row down to the last row.
        # For each cell (r, c), if it's fertile (grid[r][c] == 1),
        # the height of the inverse pyramid is 1 + minimum height of inverse pyramids
        # rooted at (r-1, c-1), (r-1, c), and (r-1, c+1).
        for r in range(1, m):
            for c in range(1, n - 1):
                if grid[r][c] == 1:
                    dp_inv[r][c] = 1 + min(dp_inv[r - 1][c - 1], dp_inv[r - 1][c], dp_inv[r - 1][c + 1])

        total_pyramids = 0

        # Count standard pyramids. For each cell (r, c), if dp_std[r][c] = h,
        # it contributes h-1 valid pyramids (with heights 2, 3, ..., h).
        # Since pyramids must have > 1 cell, height 1 contributes 0 pyramids.
        for r in range(m):
            for c in range(n):
                # Subtract 1 because height h means h-1 pyramids (heights 2 to h).
                # If height is 0 or 1, it contributes 0 valid pyramids.
                total_pyramids += max(0, dp_std[r][c] - 1)
                # Subtract 1 for inverse pyramids.
                total_pyramids += max(0, dp_inv[r][c] - 1)

        return total_pyramids

```