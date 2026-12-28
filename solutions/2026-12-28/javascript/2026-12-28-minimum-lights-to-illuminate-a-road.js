/**
 * @param {number[]} lights
 * @return {number}
 */
/*
Problem Summary:
Given an array representing a road where existing bulbs illuminate specific ranges,
determine the minimum number of additional bulbs needed to illuminate all positions.
Additional bulbs at position `j` illuminate positions `[max(0, j-1), min(n-1, j+1)]`.

Link: https://leetcode.com/problems/minimum-lights-to-illuminate-a-road/

Approach:
This problem can be solved using a greedy approach. We iterate through the road from left to right.
For each position, we need to ensure it's illuminated. If a position is not illuminated by existing bulbs,
we need to place an additional bulb. The key insight for greediness is where to place the additional bulb.
To cover the current unilluminated position and extend coverage as far right as possible, we should place
the additional bulb such that it covers the current position and reaches as far to the right as possible.
An additional bulb at position `p` covers `[p-1, p+1]`. If we are at an unilluminated position `i`, placing an
additional bulb at `i+1` would cover `[i, i+2]`. This covers the current position `i` and extends coverage.

We can maintain two pointers or use a set to track illuminated ranges. A more efficient approach involves
keeping track of the rightmost illuminated position.

Let's refine the greedy strategy:
1. Iterate through the road from left to right.
2. For each position `i`, determine the leftmost position `L` it can be illuminated from the left, and the rightmost position `R` it can be illuminated from the right by existing bulbs.
3. If a position `i` is not covered by any existing bulb (i.e., `i` is not in `[max(0, j-v), min(n-1, j+v)]` for any `j` where `lights[j] > 0`), we must place an additional bulb.
4. To minimize additional bulbs, when we encounter an unilluminated position `i`, we should place an additional bulb at `i+1`. This additional bulb illuminates `[i, i+2]`. This greedy choice covers the current unilluminated position and extends coverage as far right as possible (to `i+2`).

To efficiently check if a position is illuminated, we can precompute the illumination ranges of existing bulbs.
For each bulb at `j` with range `v`, it illuminates `[max(0, j-v), min(n-1, j+v)]`.
We can use a data structure to store these illuminated intervals and query for coverage.

However, a simpler greedy approach might be to iterate and keep track of the current reach.

Let's consider a greedy approach by iterating through positions from left to right.
We need to ensure each position `i` is covered.
We can maintain a variable `current_reach` representing the furthest position illuminated so far.
When we are at position `i`:
- If `i <= current_reach`, it's already covered. We just need to update `current_reach` based on existing bulbs that start illuminating from `i`.
- If `i > current_reach`, position `i` is not covered. We *must* place an additional bulb. To cover `i` and maximize the reach, we should place an additional bulb at `i+1`. This bulb covers up to `i+2`. So, we increment our bulb count and update `current_reach = i + 2`.

To effectively implement this, we need to efficiently know, for each position `i`, the furthest it can be illuminated by an existing bulb *starting at or before `i`*.

Let's try this:
We can precompute for each position `i`, the furthest position `R[i]` it can be illuminated to from the right by *existing* bulbs that are at or before index `i`. Similarly, `L[i]` for illumination from the left.
This is getting complicated. Let's simplify.

Alternative greedy approach:
Iterate through the road from `i = 0` to `n-1`.
Maintain `last_covered`: the rightmost position that is currently covered. Initially `last_covered = -1`.
Maintain `num_bulbs = 0`.

For each position `i`:
1. Check if `i` is covered by any existing bulb.
   An existing bulb at `j` with range `v` covers `[max(0, j-v), min(n-1, j+v)]`.
   For a position `i`, it is covered by an existing bulb if there exists `j` such that `lights[j] > 0` and `max(0, j-v) <= i <= min(n-1, j+v)`.

This check is O(N) for each position if done naively, leading to O(N^2). We need O(N).

Let's think about the "reach" more directly.
We need to cover all positions `0, 1, ..., n-1`.
Let `i` be the current position we are trying to cover.
If `i` is already covered, we move to `i+1`.
If `i` is not covered:
    We must place an additional bulb. The best place to place it to cover `i` and extend furthest to the right is at position `i+1`. This bulb covers `[i, i+2]`.
    So, we increment our `additional_bulbs` count, and the new `current_reach` becomes `i+2`.
    Then we advance our current position `i` to `current_reach + 1`.

How do we efficiently check if `i` is covered by existing bulbs?
For each position `i`, we can determine the maximum reach from `i` using existing bulbs.
Let `max_reach_from_i` be the maximum `j+v` such that `lights[j] > 0` and `j-v <= i`.

This still seems complex. Let's use a sweep-line or interval approach.

Consider the unilluminated segments.
We need to cover all positions.
Let's use two pointers, `i` and `j`.
`i` represents the current position we need to ensure is covered.
`j` will explore the maximum reach from existing bulbs.

A better greedy approach might be to process the unilluminated positions.
Let's maintain `current_unilluminated_start`. Initially `0`.
Iterate through `i` from `0` to `n-1`.
If position `i` is illuminated by an existing bulb:
    Update `current_unilluminated_start` to be `i+1` (if `i` was the start of an unilluminated segment).
If position `i` is NOT illuminated by an existing bulb:
    This means `i` is part of an unilluminated segment. We need to place a bulb.
    The greedy choice is to place an additional bulb at `i+1`. This covers `[i, i+2]`.
    Increment bulb count.
    Advance `i` to `i+2` (because `i+2` is the new potential start of an unilluminated segment).

The core problem is efficiently determining if `i` is illuminated by existing bulbs.

Let's define `can_reach[i]` as the maximum index `k` such that position `i` can be illuminated by an existing bulb and `k >= i`.
This is still not quite right.

Let's focus on the problem constraint: "minimum number of additional bulbs".
This often suggests a greedy strategy where we make the locally optimal choice that extends coverage furthest.

Consider the positions that are NOT illuminated by any existing bulb.
Let's find the first unilluminated position, say `start_unlit`.
To cover `start_unlit`, we must place an additional bulb.
Where should we place it?
If we place it at `start_unlit`, it covers `[start_unlit-1, start_unlit+1]`.
If we place it at `start_unlit + 1`, it covers `[start_unlit, start_unlit+2]`. This is better as it covers `start_unlit` and extends further right.
So, if `start_unlit` is unilluminated, place an additional bulb at `start_unlit + 1`. This adds 1 to our count, and now positions up to `start_unlit + 2` are covered by this new bulb.
We then advance our search for the next unilluminated position to `start_unlit + 3`.

To implement this, we need to efficiently find the `start_unlit` and check if it's covered.

We can precompute for each position `i`, the earliest position `reach_from_left[i]` from which `i` can be illuminated by an existing bulb.
And similarly, `reach_from_right[i]` from which `i` can be illuminated by an existing bulb.

Let's try a concrete example: `lights = [0,0,0,0]` (n=4)
- `i = 0`: Not covered. Place bulb at `0+1=1`. Bulbs = 1. This bulb covers `[0, 2]`. Advance `i` to `0+2 = 2`.
- `i = 2`: Check coverage. Bulb at 1 covers up to 2. So, 2 is covered. Advance `i` to `2+1=3`.
- `i = 3`: Not covered. Place bulb at `3+1=4` (invalid index, but conceptually it's the next available spot, we can think of it as placing at `min(n-1, 3+1) = 3`). This bulb covers `[2, 4]` (conceptually `[2, 3]` within bounds). Bulbs = 2. Advance `i` to `3+2 = 5`.
- `i = 5`: Out of bounds. Done. Total bulbs = 2.

Example 2: `lights = [0,0,0,2,0]` (n=5)
Existing bulb at index 3 with range 2. Covers `[max(0, 3-2), min(4, 3+2)] = [1, 4]`.
Positions covered by existing bulb: 1, 2, 3, 4.
Position 0 is not covered.

Let's trace:
`i = 0`: Is 0 covered by existing bulbs? No.
    Place additional bulb at `0+1=1`. Bulbs = 1.
    This bulb covers `[0, 2]`.
    Advance `i` to `0+2 = 2`.
`i = 2`: Is 2 covered? Yes, by existing bulb at 3 (covers up to 4) and by new bulb at 1 (covers up to 2).
    Advance `i` to `2+1 = 3`.
`i = 3`: Is 3 covered? Yes, by existing bulb at 3.
    Advance `i` to `3+1 = 4`.
`i = 4`: Is 4 covered? Yes, by existing bulb at 3.
    Advance `i` to `4+1 = 5`.
`i = 5`: Out of bounds. Done. Total bulbs = 1.

This greedy strategy seems to work: "If position `i` is unilluminated, place an additional bulb at `i+1` and advance `i` to `i+2`."

To implement this efficiently, we need to quickly know if `i` is illuminated by an existing bulb.
For each position `i`, we need to find `max_illumination_end[i]`, the maximum index `k` such that `i` is covered by some existing bulb `j` where `max(0, j-v) <= i <= min(n-1, j+v)`.

We can precompute `max_reach_right[p]` for each position `p`, which is the maximum index `k` such that `p` can be illuminated by an existing bulb and `k >= p`.
And `min_reach_left[p]` for `p` to be illuminated by an existing bulb and `k <= p`.

Let's use `max_reach[i]` to store the rightmost position illuminated by any existing bulb.
We can precompute `max_reach[i]` for each `i`.
For each bulb at `j` with range `v`:
It illuminates `[L = max(0, j-v), R = min(n-1, j+v)]`.
For all `k` from `L` to `R`, position `k` is illuminated.
We can update `max_reach[k] = max(max_reach[k], R)` for `k` in `[L, R]`.
This still sounds like O(N*V) or O(N^2) if not careful.

A better way to precompute illumination coverage:
For each bulb at `j` with range `v`:
The interval is `[l = max(0, j-v), r = min(n-1, j+v)]`.
We can mark `l` as a start of illumination and `r+1` as an end of illumination.
This suggests a sweep-line approach.
Create events: `(index, type)` where `type = +1` for start of illumination, `-1` for end.
For each bulb at `j` with `v > 0`:
  `l = max(0, j-v)`
  `r = min(n-1, j+v)`
  Add event `(l, +1)`
  Add event `(r+1, -1)`

Sort these events by index.
Iterate through the road from `i = 0` to `n-1`.
Maintain `current_active_bulbs_count`.
When we encounter events at index `i`:
  Add `type` to `current_active_bulbs_count`.
At each position `i`, if `current_active_bulbs_count > 0`, then `i` is illuminated by existing bulbs.

This sweep-line approach gives us whether each position is illuminated in O(N log N) (due to sorting events) or O(N) if we use bucket sort/counting sort on indices.

Let `is_illuminated[i]` be true if position `i` is illuminated by an existing bulb.
Initialize `is_illuminated` array of size `n` to false.
Create a list of events: `events = []`.
For `j` from `0` to `n-1`:
  if `lights[j] > 0`:
    `v = lights[j]`
    `l = Math.max(0, j - v)`
    `r = Math.min(n - 1, j + v)`
    `events.push({ index: l, type: 1 })` // +1 for start of illumination coverage
    `events.push({ index: r + 1, type: -1 })` // -1 for end of illumination coverage

Sort `events` by `index`. If indices are equal, process `+1` before `-1` (though order might not matter if we consider intervals inclusive).

`active_bulbs_count = 0`
`current_event_idx = 0`
For `i` from `0` to `n-1`:
  While `current_event_idx < events.length` and `events[current_event_idx].index === i`:
    `active_bulbs_count += events[current_event_idx].type`
    `current_event_idx++`

  If `active_bulbs_count > 0`:
    `is_illuminated[i] = true`

Now we have `is_illuminated` array.
Use the greedy strategy:
`num_additional_bulbs = 0`
`i = 0`
while `i < n`:
  if `is_illuminated[i]`:
    `i++`
  else:
    // Position `i` is not illuminated. Place an additional bulb at `i+1`.
    `num_additional_bulbs++`
    // This new bulb covers `[i, i+2]`.
    // So, we can skip checking positions up to `i+2`.
    `i += 3` // Move to the next position that might be unilluminated.

This greedy loop is O(N).
The precomputation of `is_illuminated` takes O(N log N) due to sorting events.

Total Time Complexity: O(N log N)
Space Complexity: O(N) for `is_illuminated` array and `events` list.

Can we do better? What if we don't precompute `is_illuminated`?
We need to know, for the current `i`, if it's covered.
This means checking if `i` falls into `[max(0, j-v), min(n-1, j+v)]` for any `j`.

Let's try to combine the sweep-line with the greedy placement.
Iterate `i` from `0` to `n-1`.
Maintain `current_reach_of_existing_bulbs`.
This is tricky because we need to know the *overall* maximum reach at `i`, not just from bulbs to the left.

Consider the intervals `[max(0, j-v), min(n-1, j+v)]`.
We are interested in the union of these intervals.
Let `union_intervals` be the list of disjoint intervals covered by existing bulbs.
We can get this by sorting event points.

Let's refine the sweep-line approach:
Events: `(index, type)` where `type = +1` for start, `-1` for end.
For `j` from `0` to `n-1`:
  if `lights[j] > 0`:
    `v = lights[j]`
    `l = Math.max(0, j - v)`
    `r = Math.min(n - 1, j + v)`
    `events.push({ index: l, type: 1 })`
    `events.push({ index: r + 1, type: -1 })`

Sort `events`.

`num_additional_bulbs = 0`
`current_unilluminated_start = 0`
`event_ptr = 0`
`active_coverage_count = 0`

Iterate `i` from `0` to `n-1`.
// Update active coverage count based on events at index `i`
while `event_ptr < events.length` and `events[event_ptr].index === i`:
  `active_coverage_count += events[event_ptr].type`
  `event_ptr++`

// Check if `i` is covered by existing bulbs
if `active_coverage_count == 0`:
  // Position `i` is NOT illuminated by any existing bulb.
  // We need to place an additional bulb.
  // Place it at `i+1` to cover `i` and extend to `i+2`.
  `num_additional_bulbs++`
  // This additional bulb covers up to `i+2`.
  // So, the next position that might be unilluminated is `i+3`.
  // We can skip ahead. The loop will naturally increment `i` by 1 if we don't adjust.
  // Let's adjust `i` directly to avoid re-checking covered positions.
  `i = i + 2` // The loop will increment `i` to `i+1` next, effectively processing `i+3`.
else:
  // Position `i` IS illuminated by existing bulbs.
  // Continue to the next position.
  pass // The loop will increment `i`

This approach seems correct and within O(N log N) time complexity.

Example: `lights = [0,0,0,0]` (n=4)
Events: None. (All lights[j] are 0)

`num_additional_bulbs = 0`
`i = 0`

`i = 0`: `active_coverage_count` is 0.
  `num_additional_bulbs = 1`.
  `i = 0 + 2 = 2`.
  Loop continues, `i` becomes 3.

`i = 3`: `active_coverage_count` is 0.
  `num_additional_bulbs = 2`.
  `i = 3 + 2 = 5`.
  Loop continues, `i` becomes 6.

`i = 6`: loop terminates. Return `2`.

Example: `lights = [0,0,0,2,0]` (n=5)
Bulb at index 3, range 2. Covers [1, 4].
Events: `[{ index: 1, type: 1 }, { index: 5, type: -1 }]`
Sorted events: `[{ index: 1, type: 1 }, { index: 5, type: -1 }]`

`num_additional_bulbs = 0`
`event_ptr = 0`
`active_coverage_count = 0`
`i = 0`

`i = 0`: `event_ptr=0`. `events[0].index = 1 != 0`. `active_coverage_count = 0`.
  `num_additional_bulbs = 1`.
  `i = 0 + 2 = 2`.
  Loop continues, `i` becomes 3.

`i = 3`: `event_ptr=0`. `events[0].index = 1 != 3`. `active_coverage_count = 0`.
  Wait, something is wrong. `i` jumped from 0 to 3.
  The loop structure `while (i < n)` will increment `i` at the end of each iteration.
  If we set `i = i + 2` inside the loop, the next `i` will be `i + 3`.
  So, if `i=0`, we set `i=2`, then loop increments to `i=3`. This is correct.

Let's retrace `lights = [0,0,0,2,0]` (n=5)
Events: `[{ index: 1, type: 1 }, { index: 5, type: -1 }]`
Sorted events: `[{ index: 1, type: 1 }, { index: 5, type: -1 }]`

`num_additional_bulbs = 0`
`event_ptr = 0`
`active_coverage_count = 0`
`i = 0`

Iteration `i = 0`:
  `event_ptr=0`. `events[0].index = 1`. `1 !== 0`. `active_coverage_count` remains 0.
  `active_coverage_count` is 0.
  `num_additional_bulbs = 1`.
  Set `i = 0 + 2 = 2`.
  Loop finishes iteration. `i` increments to 3.

Iteration `i = 3`:
  `event_ptr=0`. `events[0].index = 1`. `1 !== 3`.
  `event_ptr=0`. `events[0].index = 1`. `active_coverage_count` remains 0.
  Wait, `event_ptr` should advance when `events[event_ptr].index <= i`.
  Corrected loop logic:

`num_additional_bulbs = 0`
`event_ptr = 0`
`active_coverage_count = 0`
`i = 0`

while `i < n`:
  // Process all events that occur *at or before* index `i`
  while `event_ptr < events.length` and `events[event_ptr].index <= i`:
    `active_coverage_count += events[event_ptr].type`
    `event_ptr++`

  // Now `active_coverage_count` reflects coverage *up to* index `i`.
  // If `active_coverage_count == 0`, position `i` is not covered by existing bulbs.
  if `active_coverage_count == 0`:
    // Position `i` is not illuminated. We must place a bulb.
    // Greedy choice: place at `i+1`, covers `[i, i+2]`.
    `num_additional_bulbs++`
    // Advance `i` past the newly covered region.
    // `i+2` is covered by the new bulb. The next potential unilluminated spot is `i+3`.
    `i = i + 3` // The loop will then increment `i` to `i+4`. This is wrong.
    // If we set `i = i + 3`, the loop `i++` makes it `i+4`. We want to start next check at `i+3`.
    // So, we should set `i` to `i+2` and let `i++` handle the rest.
    // If we place a bulb at `i+1`, it covers up to `i+2`.
    // So the next position to *check* if it needs coverage is `i+3`.
    // Let's set `i` to `i+2` and the loop `i++` will make it `i+3`.
    `i = i + 2` // This means `i` will become `i+3` in the next loop iteration.
  else:
    // Position `i` IS illuminated by existing bulbs.
    // Move to the next position.
    `i++`

Retrace `lights = [0,0,0,2,0]` (n=5)
Events: `[{ index: 1, type: 1 }, { index: 5, type: -1 }]`

`num_additional_bulbs = 0`
`event_ptr = 0`
`active_coverage_count = 0`
`i = 0`

Loop `i = 0`:
  `event_ptr=0`. `events[0].index = 1`. `1 > 0`. Loop `while (event_ptr < events.length && events[event_ptr].index <= i)` does not run.
  `active_coverage_count` is 0.
  `num_additional_bulbs = 1`.
  `i = 0 + 2 = 2`.
  Loop `i++` makes `i` become 3.

Loop `i = 3`:
  `event_ptr=0`. `events[0].index = 1`. `1 <= 3`.
    `active_coverage_count += 1` (becomes 1).
    `event_ptr++` (becomes 1).
  `event_ptr=1`. `events[1].index = 5`. `5 > 3`. Loop `while` terminates.
  `active_coverage_count` is 1.
  Position `i=3` is illuminated.
  `i++` makes `i` become 4.

Loop `i = 4`:
  `event_ptr=1`. `events[1].index = 5`. `5 > 4`. Loop `while` does not run.
  `active_coverage_count` is 1.
  Position `i=4` is illuminated.
  `i++` makes `i` become 5.

Loop `i = 5`: `i < n` is false. Loop terminates.

Return `num_additional_bulbs = 1`. This matches the example.

Consider `lights = [0,0,0,0]` (n=4)
Events: `[]`

`num_additional_bulbs = 0`
`event_ptr = 0`
`active_coverage_count = 0`
`i = 0`

Loop `i = 0`:
  `event_ptr=0`. `events.length = 0`. `while` loop does not run.
  `active_coverage_count` is 0.
  `num_additional_bulbs = 1`.
  `i = 0 + 2 = 2`.
  Loop `i++` makes `i` become 3.

Loop `i = 3`:
  `event_ptr=0`. `events.length = 0`. `while` loop does not run.
  `active_coverage_count` is 0.
  `num_additional_bulbs = 2`.
  `i = 3 + 2 = 5`.
  Loop `i++` makes `i` become 6.

Loop `i = 6`: `i < n` is false. Loop terminates.

Return `num_additional_bulbs = 2`. Matches example.

Consider edge case: `lights = [1]` (n=1)
Bulb at index 0, range 1. Covers `[max(0, 0-1), min(0, 0+1)] = [0, 0]`.
Events: `[{ index: 0, type: 1 }, { index: 1, type: -1 }]`

`num_additional_bulbs = 0`
`event_ptr = 0`
`active_coverage_count = 0`
`i = 0`

Loop `i = 0`:
  `event_ptr=0`. `events[0].index = 0`. `0 <= 0`.
    `active_coverage_count += 1` (becomes 1).
    `event_ptr++` (becomes 1).
  `event_ptr=1`. `events[1].index = 1`. `1 > 0`. Loop `while` terminates.
  `active_coverage_count` is 1.
  Position `i=0` is illuminated.
  `i++` makes `i` become 1.

Loop `i = 1`: `i < n` is false. Loop terminates.

Return `num_additional_bulbs = 0`. Correct.

Consider `lights = [0]` (n=1)
Events: `[]`

`num_additional_bulbs = 0`
`event_ptr = 0`
`active_coverage_count = 0`
`i = 0`

Loop `i = 0`:
  `event_ptr=0`. `events.length = 0`. `while` loop does not run.
  `active_coverage_count` is 0.
  `num_additional_bulbs = 1`.
  `i = 0 + 2 = 2`.
  Loop `i++` makes `i` become 3.

Loop `i = 3`: `i < n` is false. Loop terminates.

Return `num_additional_bulbs = 1`. Correct.

Consider `lights = [0, 2, 0]` (n=3)
Bulb at index 1, range 2. Covers `[max(0, 1-2), min(2, 1+2)] = [0, 2]`.
Events: `[{ index: 0, type: 1 }, { index: 3, type: -1 }]`

`num_additional_bulbs = 0`
`event_ptr = 0`
`active_coverage_count = 0`
`i = 0`

Loop `i = 0`:
  `event_ptr=0`. `events[0].index = 0`. `0 <= 0`.
    `active_coverage_count += 1` (becomes 1).
    `event_ptr++` (becomes 1).
  `event_ptr=1`. `events[1].index = 3`. `3 > 0`. Loop `while` terminates.
  `active_coverage_count` is 1.
  Position `i=0` is illuminated.
  `i++` makes `i` become 1.

Loop `i = 1`:
  `event_ptr=1`. `events[1].index = 3`. `3 > 1`. Loop `while` does not run.
  `active_coverage_count` is 1.
  Position `i=1` is illuminated.
  `i++` makes `i` become 2.

Loop `i = 2`:
  `event_ptr=1`. `events[1].index = 3`. `3 > 2`. Loop `while` does not run.
  `active_coverage_count` is 1.
  Position `i=2` is illuminated.
  `i++` makes `i` become 3.

Loop `i = 3`: `i < n` is false. Loop terminates.

Return `num_additional_bulbs = 0`. Correct.

Final check on the `i = i + 2` logic.
When `active_coverage_count == 0` at index `i`:
We place an additional bulb at `i+1`.
This bulb illuminates `[i, i+2]`.
So, positions `i`, `i+1`, and `i+2` are now covered (or at least `i` and `i+1` definitely covered by this new bulb).
The next position that we *might* need to worry about covering is `i+3`.
So, we should set `i` to `i+3` to start the next check from there.
The `while (i < n)` loop structure with `i++` at the end means if we set `i = k`, the next iteration starts with `i = k+1`.
Therefore, to start the next check at `i+3`, we should set `i = i+2` inside the `if` block.
This makes the current `i` become `i+2`, and then the loop's `i++` will make it `i+3`. Yes, this is correct.

Time complexity:
1. Creating events: O(N)
2. Sorting events: O(E log E), where E is the number of events. E can be at most 2N. So, O(N log N).
3. Iterating through the road: The `while (i < n)` loop combined with the inner `while (event_ptr < events.length && events[event_ptr].index <= i)` loop.
   The pointer `i` progresses from `0` to `n`.
   The pointer `event_ptr` progresses from `0` to `events.length`.
   Each position `i` is visited at most a constant number of times.
   Each event is processed exactly once.
   The total work for this part is O(N + E) = O(N).
Overall time complexity: O(N log N) dominated by sorting.

Space complexity:
`events` list: O(N) in the worst case (e.g., alternating start/end points).
`active_coverage_count` and other variables: O(1).
Total space complexity: O(N).

It seems this approach is solid.

```javascript
/**
 * @param {number[]} lights
 * @return {number}
 */
/*
Problem Summary:
Given an array representing a road with existing bulbs, determine the minimum
number of additional bulbs needed to illuminate all positions.

Link: https://leetcode.com/problems/minimum-lights-to-illuminate-a-road/

Approach:
We use a greedy strategy combined with a sweep-line algorithm to track illumination coverage.
1. Preprocessing:
   - For each existing working bulb at position `j` with illumination range `v = lights[j]`,
     it covers the interval `[max(0, j-v), min(n-1, j+v)]`.
   - We represent these illumination ranges as events:
     - A `+1` event at `max(0, j-v)` signifies the start of coverage.
     - A `-1` event at `min(n-1, j+v) + 1` signifies the end of coverage.
   - These events are stored in a list and sorted by their index.

2. Greedy Illumination:
   - We iterate through the road from left to right (position `i` from `0` to `n-1`).
   - We maintain `active_coverage_count`, which tracks how many existing bulbs are currently illuminating the current position `i`. This is updated by processing events as we sweep through `i`.
   - If, at position `i`, `active_coverage_count` is 0, it means `i` is not illuminated by any existing bulb.
   - To cover `i` and maximize reach, we greedily place an additional bulb at `i+1`. This bulb covers `[i, i+2]`.
   - We increment our count of additional bulbs.
   - Since positions `i`, `i+1`, and `i+2` are now covered (at least `i` and `i+1` by the new bulb), the next position that *might* need coverage is `i+3`. We advance our iteration pointer `i` accordingly.
   - If `active_coverage_count` is greater than 0, position `i` is illuminated by existing bulbs, and we simply move to the next position `i+1`.

Time Complexity:
- Creating events: O(N)
- Sorting events: O(E log E), where E is the number of events. E <= 2N. Thus, O(N log N).
- Sweeping through the road: Each position `i` is visited, and each event is processed exactly once. This part is O(N + E) = O(N).
- Overall: O(N log N) due to event sorting.

Space Complexity:
- Storing events: O(E) = O(N) in the worst case.
- Other variables: O(1).
- Overall: O(N).
*/
const minLightsToIlluminate = function(lights) {
    const n = lights.length;
    const events = [];

    // 1. Create events for existing bulb illumination ranges
    for (let j = 0; j < n; j++) {
        if (lights[j] > 0) {
            const v = lights[j];
            // Calculate the illumination interval [l, r]
            const l = Math.max(0, j - v);
            const r = Math.min(n - 1, j + v);

            // Add start event: coverage begins at index 'l'
            events.push({ index: l, type: 1 });
            // Add end event: coverage ends at index 'r'.
            // The position 'r+1' is the first position *not* covered by this bulb.
            events.push({ index: r + 1, type: -1 });
        }
    }

    // Sort events by index. If indices are equal, the order doesn't strictly matter
    // for this logic as we process all events at an index together.
    events.sort((a, b) => a.index - b.index);

    let numAdditionalBulbs = 0;
    let activeCoverageCount = 0; // Tracks how many existing bulbs illuminate the current position
    let eventPtr = 0; // Pointer for iterating through sorted events

    // 2. Greedy illumination sweep
    // Iterate through each position 'i' on the road
    for (let i = 0; i < n; ) { // 'i' will be manually managed inside the loop
        // Process all events that start or end at or before the current position 'i'
        // This updates `activeCoverageCount` to reflect the coverage of existing bulbs at position `i`.
        while (eventPtr < events.length && events[eventPtr].index <= i) {
            activeCoverageCount += events[eventPtr].type;
            eventPtr++;
        }

        // Check if the current position 'i' is covered by any existing bulb.
        if (activeCoverageCount === 0) {
            // Position 'i' is NOT illuminated by any existing bulb.
            // We must place an additional bulb.
            numAdditionalBulbs++;

            // Greedy placement: Place an additional bulb at position 'i+1'.
            // This bulb illuminates positions from max(0, (i+1)-1) to min(n-1, (i+1)+1),
            // which simplifies to [i, i+2].
            // Since positions 'i', 'i+1', and 'i+2' are now covered (at least 'i' and 'i+1' by this new bulb),
            // the next position that *might* require coverage is 'i+3'.
            // We advance 'i' to 'i+2', and the loop's implicit 'i++' will make it 'i+3' for the next iteration.
            i += 2;
        } else {
            // Position 'i' IS illuminated by existing bulbs.
            // Move to the next position.
            i++;
        }
    }

    return numAdditionalBulbs;
};
```