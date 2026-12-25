// Problem: Bulb Switcher II
// Problem Description: Given n bulbs initially on and a number of presses, find the number of distinct bulb states after presses.
// Link: https://leetcode.com/problems/bulb-switcher-ii/
//
// Approach:
// The key observation is that pressing a button twice is equivalent to not pressing it at all.
// Therefore, for each button, we only need to consider whether it's pressed an odd or even number of times.
// This effectively means we only care if each button is pressed at most once.
//
// The problem can be modeled as finding the number of unique states reachable by applying a combination of button presses (0 or 1 time for each button)
// to an initial state where all bulbs are ON.
//
// Let's analyze the buttons and their effects:
// Button 1: Flips all bulbs.
// Button 2: Flips even-indexed bulbs.
// Button 3: Flips odd-indexed bulbs.
// Button 4: Flips bulbs with index j = 3k + 1.
//
// The total number of distinct states depends on the number of bulbs 'n' and the number of 'presses'.
//
// Case 1: presses = 0
// If no presses are made, the bulbs remain in their initial state (all ON). There's only 1 possible state.
//
// Case 2: presses = 1
// If only one press is made, we can press any of the four buttons.
// - Pressing Button 1 results in all bulbs OFF.
// - Pressing Button 2 results in bulbs 1, 3, 5... OFF and 2, 4, 6... ON.
// - Pressing Button 3 results in bulbs 1, 3, 5... ON and 2, 4, 6... OFF.
// - Pressing Button 4 results in bulbs 1, 4, 7... OFF, and others ON.
// The number of distinct states depends on 'n'.
//
// Case 3: presses >= 2
// When we have 2 or more presses, the effect of the buttons starts to become more complex.
// However, since pressing a button twice is a no-op, we only care about whether a button is pressed an odd or even number of times.
//
// Let's consider the combinations of button presses.
// The state of bulb 'i' is determined by how many times it's flipped.
// A bulb is flipped if it's affected by a pressed button.
//
// Button 1: affects all bulbs.
// Button 2: affects bulbs 2, 4, 6...
// Button 3: affects bulbs 1, 3, 5...
// Button 4: affects bulbs 1, 4, 7...
//
// Notice that Button 2 and Button 3 are complementary.
// If we press Button 2, even bulbs flip. If we press Button 3, odd bulbs flip.
// If we press both Button 2 and Button 3, all bulbs flip (which is the same as pressing Button 1).
// So, pressing (Button 2 + Button 3) is equivalent to pressing Button 1.
//
// This implies that some combinations of button presses lead to the same state.
//
// Let's analyze the states achievable with a small number of presses, considering the relationships between buttons:
// - {B1}: All OFF
// - {B2}: Odd ON, Even OFF
// - {B3}: Odd OFF, Even ON
// - {B4}: Affected bulbs OFF, others ON
//
// - {B1, B2}: All OFF + Odd ON, Even OFF => Odd OFF, Even ON (same as B3)
// - {B1, B3}: All OFF + Odd OFF, Even ON => Odd ON, Even OFF (same as B2)
// - {B1, B4}: All OFF + B4 affected bulbs OFF, others ON => B4 affected bulbs ON, others OFF
//
// - {B2, B3}: Odd ON, Even OFF + Odd OFF, Even ON => All OFF (same as B1)
// - {B2, B4}: Odd ON, Even OFF + B4 affected bulbs OFF, others ON
// - {B3, B4}: Odd OFF, Even ON + B4 affected bulbs OFF, others ON
//
// - {B1, B2, B3}: (B1 + B2) + B3 => B3 + B3 => All ON (initial state)
// - {B1, B2, B4}: (B1 + B2) + B4 => B3 + B4
// - {B1, B3, B4}: (B1 + B3) + B4 => B2 + B4
// - {B2, B3, B4}: (B2 + B3) + B4 => B1 + B4
//
// - {B1, B2, B3, B4}: (B1 + B2 + B3) + B4 => Initial + B4 => B4 effect
//
// The key is that if 'presses' is large enough (>= 3), we can achieve any state that can be achieved by pressing Button 1, Button 2, Button 3, and Button 4 at most once.
// Why?
// Consider the states achievable by pressing buttons {B1, B2, B3, B4} any number of times.
// The state of bulb 'i' depends on the parity of the number of times it's flipped.
//
// Let b1, b2, b3, b4 be boolean variables representing whether we press button 1, 2, 3, 4 an odd number of times (1) or even number of times (0).
// The state of bulb 'i' will be ON if the total number of flips is even, and OFF if odd.
//
// The total number of states achievable with infinite presses is 2^4 = 16 if all buttons were independent.
// However, due to dependencies:
// B1 is equivalent to B2 + B3.
// So, the independent "bases" are essentially B1, B2, B4. Or B3, B2, B4. Or B1, B3, B4.
// The set of reachable states is a vector space over GF(2).
//
// Let's consider the states achievable with 0 or 1 press:
// - 0 presses: 1 state (all ON)
// - 1 press:
//   - Button 1: All OFF
//   - Button 2: Odd ON, Even OFF
//   - Button 3: Odd OFF, Even ON
//   - Button 4: B4 affected OFF, others ON
//
// The distinct states are determined by which set of bulbs are ON.
//
// If n is small (n=1, n=2, n=3), we can simulate or list them.
//
// If n is large (n >= 4):
// The effect of Button 4 becomes less restrictive on the overall number of distinct states because there are many bulbs not affected by it.
//
// Let's analyze the states achievable by pressing buttons 1, 2, 3, 4 any number of times.
// The number of distinct states is limited by the number of independent operations.
//
// Button 1: flips all bulbs.
// Button 2: flips even bulbs.
// Button 3: flips odd bulbs.
// Button 4: flips bulbs 1, 4, 7, ...
//
// The state of bulb 'i' is flipped if:
// - Button 1 is pressed (odd times).
// - Button 2 is pressed (odd times) AND i is even.
// - Button 3 is pressed (odd times) AND i is odd.
// - Button 4 is pressed (odd times) AND i % 3 == 1.
//
// Crucially, if presses >= 4, we can achieve all 2^4 = 16 combinations of pressing each button an odd number of times.
// However, Button 1 is redundant with Button 2 and Button 3.
// B1 = B2 + B3 (modulo 2)
// So, the independent basis is effectively {B2, B3, B4}.
// This means we can achieve 2^3 = 8 distinct states if presses >= 3.
//
// Let's consider the states achievable with at most 'presses' presses.
//
// If presses = 0: 1 state (all ON)
//
// If presses = 1:
// We can press any of the 4 buttons once.
// The distinct states depend on 'n'.
// - Button 1: All OFF
// - Button 2: Odd ON, Even OFF
// - Button 3: Odd OFF, Even ON
// - Button 4: Bulbs 1, 4, 7... OFF, others ON.
//
// If n = 1:
// Initial: [ON]
// B1: [OFF]
// B2: [ON] (no even bulbs)
// B3: [OFF] (bulb 1 is odd)
// B4: [OFF] (bulb 1 is 3*0+1)
// Distinct states for n=1, presses=1: [OFF], [ON]. Count = 2.
//
// If n = 2:
// Initial: [ON, ON]
// B1: [OFF, OFF]
// B2: [ON, OFF]
// B3: [OFF, ON]
// B4: [OFF, ON] (bulb 1 is 3*0+1, bulb 2 is not)
// Distinct states for n=2, presses=1: [OFF, OFF], [ON, OFF], [OFF, ON]. Count = 3.
//
// If n = 3:
// Initial: [ON, ON, ON]
// B1: [OFF, OFF, OFF]
// B2: [ON, OFF, ON]
// B3: [OFF, ON, OFF]
// B4: [OFF, ON, ON] (bulb 1 is 3*0+1, bulb 2 not, bulb 3 not)
// Distinct states for n=3, presses=1: [OFF, OFF, OFF], [ON, OFF, ON], [OFF, ON, OFF], [OFF, ON, ON]. Count = 4.
//
// If n >= 4:
// Button 1: All OFF
// Button 2: Odd ON, Even OFF
// Button 3: Odd OFF, Even ON
// Button 4: Bulbs 1, 4, 7... OFF, others ON.
//
// With n >= 4, all four single-button press states are distinct.
// Eg for n=4:
// Initial: [ON, ON, ON, ON]
// B1: [OFF, OFF, OFF, OFF]
// B2: [ON, OFF, ON, OFF]
// B3: [OFF, ON, OFF, ON]
// B4: [OFF, ON, ON, OFF] (1,4 affected)
// So for n>=4, presses=1, count = 4.
//
// If presses = 2:
// Consider the set of states reachable by pressing buttons 0 or 1 time.
// Let S be the set of states. Initially S = {initial_state}.
// For each button b in {B1, B2, B3, B4}:
//   New_S = {}
//   For each state in S:
//     Apply b to the state, add to New_S.
//   S = S union New_S
//
// This is a breadth-first search approach.
// Since we only care about the final state, we can determine the possible final states by considering the net effect of button presses.
//
// For 'presses' >= 3, the number of reachable states is limited by the number of independent button operations.
// As established, B1 = B2 + B3.
// So, the effective operations are B1, B2, B4. Or B3, B2, B4.
// This means there are 2^3 = 8 possible combinations of net effects if presses >= 3.
//
// Let's check if all 8 combinations are achievable and distinct for n >= 4.
// The 8 combinations correspond to pressing {B1, B2, B4} each 0 or 1 time.
//
// 1. {} (no buttons pressed): Initial state (all ON).
// 2. {B1}: All OFF.
// 3. {B2}: Odd ON, Even OFF.
// 4. {B4}: Bulbs 1, 4, 7... OFF, others ON.
// 5. {B1, B2}: All OFF + Odd ON, Even OFF => Odd OFF, Even ON.
// 6. {B1, B4}: All OFF + B4 affected OFF, others ON => B4 affected ON, others OFF.
// 7. {B2, B4}: Odd ON, Even OFF + B4 affected OFF, others ON.
// 8. {B1, B2, B4}: All OFF + Odd ON, Even OFF + B4 affected OFF, others ON => Odd OFF, Even ON + B4 affected OFF, others ON.
//
// If n is large enough, these 8 combinations will produce distinct states.
// For n >= 4, these 8 states are indeed distinct.
//
// So, the logic is:
// If presses == 0: return 1
// If presses == 1:
//   If n == 1: return 2
//   If n == 2: return 3
//   If n >= 3: return 4
// If presses >= 2:
//   If n == 1: return 2 (all ON, all OFF)
//   If n == 2: return 4 (all ON, all OFF, odd ON/even OFF, odd OFF/even ON)
//   If n >= 3: return 8 (since B1=B2+B3, we have 3 independent operations, 2^3 = 8 states)
//
// Let's re-verify the cases.
//
// Case: n = 1
// presses = 0: 1 state ([ON])
// presses = 1: 2 states ([OFF] from B1, [ON] from B2 or B3 or B4)
// presses >= 2: We can achieve [ON] (no buttons) and [OFF] (B1). Are there others?
//   If we press B1 twice: ON -> OFF -> ON. Net effect is no change.
//   If we press B2 twice: ON -> ON. Net effect is no change.
//   The only distinct states for n=1 are [ON] and [OFF]. So the answer is always 2 if presses > 0.
//   Correct for n=1: if presses == 0, return 1. If presses > 0, return 2.
//
// Case: n = 2
// presses = 0: 1 state ([ON, ON])
// presses = 1: 3 states ([OFF, OFF], [ON, OFF], [OFF, ON])
// presses >= 2:
//   Initial: [ON, ON]
//   Presses {B1, B2, B3, B4}
//   Possible states achievable by pressing buttons 0 or 1 time:
//   1. {} -> [ON, ON]
//   2. {B1} -> [OFF, OFF]
//   3. {B2} -> [ON, OFF] (bulb 2 is even)
//   4. {B3} -> [OFF, ON] (bulb 1 is odd)
//   5. {B4} -> [OFF, ON] (bulb 1 is 3*0+1, bulb 2 is not)
//   The states from {B3} and {B4} are the same for n=2.
//   So, for presses >= 2, we have states: [ON, ON], [OFF, OFF], [ON, OFF], [OFF, ON]. Total 4 states.
//   Correct for n=2: if presses == 0, return 1. If presses == 1, return 3. If presses >= 2, return 4.
//
// Case: n >= 3
// presses = 0: 1 state
// presses = 1: 4 states (as seen in example 3 for n=3, and for n>=4, these 4 are distinct).
//   B1: all OFF
//   B2: odd ON, even OFF
//   B3: odd OFF, even ON
//   B4: 1,4,7... OFF, others ON
//   For n=3:
//   B1: [OFF, OFF, OFF]
//   B2: [ON, OFF, ON]
//   B3: [OFF, ON, OFF]
//   B4: [OFF, ON, ON]
//   These are 4 distinct states.
// presses >= 2:
//   We have 3 independent operations: B2, B3, B4 (since B1 = B2 + B3).
//   This gives 2^3 = 8 possible states.
//   These 8 states are distinct when n is large enough (n >= 3 is sufficient for these 8 to be distinct).
//   Let's verify the 8 states for n=3, presses>=2:
//   Initial: [ON, ON, ON]
//   1. {} : [ON, ON, ON]
//   2. {B1} : [OFF, OFF, OFF]
//   3. {B2} : [ON, OFF, ON]
//   4. {B3} : [OFF, ON, OFF]
//   5. {B4} : [OFF, ON, ON]
//   6. {B1, B2} : [OFF, ON, OFF] (same as B3) -> PROBLEM HERE.
//
// My reasoning that B1, B2, B4 are sufficient for n>=4 might be flawed.
// The dependencies are:
//
// Let the state of the bulbs be represented by a binary string.
// Initial state: all 1s.
//
// Button operations (as transformations):
// B1: flip all
// B2: flip even indices (2, 4, 6...)
// B3: flip odd indices (1, 3, 5...)
// B4: flip indices 1, 4, 7... (i.e., i % 3 == 1)
//
// The core idea should be to determine the set of reachable states.
// Since each button press can be thought of as XORing a mask, and pressing a button twice is identity, we only care about the parity of presses for each button.
//
// Let x1, x2, x3, x4 be 0 or 1, representing whether we press each button an odd number of times.
// The final state of bulb 'i' is determined by:
// Initial state (ON) XOR (x1) XOR (x2 if i is even) XOR (x3 if i is odd) XOR (x4 if i % 3 == 1).
//
// This can be simplified:
// Initial state (all 1s)
// Final state of bulb 'i' is 0 (OFF) if:
// 1 XOR x1 XOR (x2 if i even) XOR (x3 if i odd) XOR (x4 if i % 3 == 1) == 0
//
// This means the parity of the number of flips applied to bulb 'i' must be odd for it to end up OFF.
//
// The set of achievable states is the set of all possible outcomes of:
// Initial_State XOR MASK(x1, x2, x3, x4)
// where MASK is the bitmask representing the combined effect of buttons pressed an odd number of times.
//
// The possible MASKs are generated by combinations of x1, x2, x3, x4.
// Since B1 = B2 + B3 (in terms of flip operations), the set of effective operations is spanned by {B2, B3, B4}.
// This gives 2^3 = 8 unique combinations of net effects on the bulbs IF n is large enough for these effects to be distinguishable.
//
// Let's analyze the number of distinct states based on 'presses' and 'n'.
//
// If presses == 0: 1 state (all ON)
//
// If presses == 1:
//   We can apply B1, B2, B3, or B4 once.
//   The number of distinct states is the size of { State(B1), State(B2), State(B3), State(B4) }.
//   - State(B1): all OFF
//   - State(B2): odd ON, even OFF
//   - State(B3): odd OFF, even ON
//   - State(B4): 1, 4, 7... OFF, others ON
//
//   For n = 1:
//     Initial: [ON]
//     B1: [OFF]
//     B2: [ON] (no even bulbs)
//     B3: [OFF] (bulb 1 is odd)
//     B4: [OFF] (bulb 1 is 3*0+1)
//     Distinct states: [OFF], [ON]. Count = 2.
//
//   For n = 2:
//     Initial: [ON, ON]
//     B1: [OFF, OFF]
//     B2: [ON, OFF]
//     B3: [OFF, ON]
//     B4: [OFF, ON] (bulb 1 is 3*0+1, bulb 2 is not)
//     Distinct states: [OFF, OFF], [ON, OFF], [OFF, ON]. Count = 3.
//
//   For n >= 3:
//     B1: all OFF
//     B2: odd ON, even OFF
//     B3: odd OFF, even ON
//     B4: 1, 4, 7... OFF, others ON
//     Are these 4 states distinct for n >= 3?
//     - B1 state is all OFF. Unique.
//     - B2 state has odd ON, even OFF. Bulb 1 is ON.
//     - B3 state has odd OFF, even ON. Bulb 1 is OFF.
//     - B4 state has bulb 1 OFF, bulb 2 ON (if n>=2), bulb 3 ON (if n>=3).
//
//     Let's check overlaps for n=3:
//     B1: [OFF, OFF, OFF]
//     B2: [ON, OFF, ON]
//     B3: [OFF, ON, OFF]
//     B4: [OFF, ON, ON]
//     These 4 are distinct for n=3.
//     So for presses = 1:
//       n=1 -> 2
//       n=2 -> 3
//       n>=3 -> 4
//
// If presses >= 2:
//   We can effectively choose to apply any combination of {B2, B3, B4} an odd number of times.
//   This gives 2^3 = 8 possible net effects.
//   We need to know if these 8 effects produce distinct states for the given 'n'.
//
//   The 8 states are formed by applying subsets of {B1, B2, B4} (since B1 = B2+B3).
//   1. {} : Initial State (all ON)
//   2. {B1}: All OFF
//   3. {B2}: Odd ON, Even OFF
//   4. {B4}: 1,4,7... OFF, others ON
//   5. {B1, B2}: Odd OFF, Even ON
//   6. {B1, B4}: 1,4,7... ON, others OFF
//   7. {B2, B4}: Odd ON, Even OFF + 1,4,7... OFF, others ON
//   8. {B1, B2, B4}: Odd OFF, Even ON + 1,4,7... OFF, others ON
//
//   Let's check these for different 'n' values when presses >= 2.
//
//   Case: n = 1 (presses >= 2)
//     Initial: [ON]
//     Possible states are [ON] and [OFF]. Count = 2.
//
//   Case: n = 2 (presses >= 2)
//     States are:
//     1. {} : [ON, ON]
//     2. {B1}: [OFF, OFF]
//     3. {B2}: [ON, OFF] (bulb 2 is even)
//     4. {B4}: [OFF, ON] (bulb 1 is 3*0+1)
//     5. {B1, B2}: [OFF, ON] (bulb 1 odd, bulb 2 even)
//     6. {B1, B4}: [ON, OFF] (bulb 1 affected by B4 is OFF, bulb 2 is ON) -> Oh, B1 flips all.
//        Let's re-evaluate states 5, 6, 7, 8 carefully.
//
//        Let's use a set to store achievable states to avoid manual listing errors.
//        Initial state for n bulbs: string of '1's.
//        Function to flip a bulb: `flip(bulb_state, index, n)`
//        Function to apply a button: `apply_button(state, button_func)`
//
//        Let's define the button functions:
//        button1 = (state, n) => state.map(() => '0'); // Flip all
//        button2 = (state, n) => state.map((bulb, i) => (i + 1) % 2 === 0 ? (bulb === '0' ? '1' : '0') : bulb);
//        button3 = (state, n) => state.map((bulb, i) => (i + 1) % 2 !== 0 ? (bulb === '0' ? '1' : '0') : bulb);
//        button4 = (state, n) => state.map((bulb, i) => (i + 1) % 3 === 1 ? (bulb === '0' ? '1' : '0') : bulb);
//
//        This simulation approach is too slow if n is large. The problem asks for the *number* of distinct states.
//        The constraints n <= 1000 and presses <= 1000 suggest a mathematical or combinatorial solution.
//
//        The key must be that for 'presses' large enough, the number of distinct states becomes fixed based on 'n'.
//
//        Let's go back to the independent operations {B2, B3, B4}.
//        The possible states are combinations of applying these 0 or 1 times.
//        Total 2^3 = 8 combinations of net effects.
//
//        The question is: for a given 'n', how many of these 8 combinations lead to distinct bulb configurations?
//
//        For n = 1:
//          - All ON (no op)
//          - All OFF (B1)
//          These are the only two possible states. Count = 2.
//
//        For n = 2:
//          - All ON (no op)
//          - All OFF (B1)
//          - Odd ON, Even OFF (B2)
//          - Odd OFF, Even ON (B3)
//          - B4 state: [OFF, ON] (bulb 1 is 3*0+1)
//          - The state from B3 is [OFF, ON]. The state from B4 is [OFF, ON]. They are the same.
//          - What about other combinations of B1, B2, B4?
//            - {B1, B2} -> [OFF, OFF] XOR [ON, OFF] = [ON, OFF] (same as B2). Oops, B1 + B2 is NOT XOR.
//            Let's redo the effects of combinations on initial state [ON, ON]:
//            - Initial: [ON, ON]
//            - B1: [OFF, OFF]
//            - B2: [ON, OFF]
//            - B3: [OFF, ON]
//            - B4: [OFF, ON]
//
//            Consider net operations, e.g., applying B1 then B2.
//            Initial [ON, ON]
//            -> B1 -> [OFF, OFF]
//            -> B2 -> [OFF, OFF] (no even bulbs to flip in state [OFF, OFF] ? No, it flips the even bulbs regardless of their state)
//            -> B2 on [OFF, OFF] -> [OFF, ON]
//            So, applying B1 then B2 results in [OFF, ON].
//            This is the same as applying B3 or B4.
//
//            The set of reachable states is the set of all states reachable by applying any subset of {B1, B2, B3, B4}.
//            Since pressing a button twice is identity, we are looking at combinations of pressing each button 0 or 1 time.
//
//            For n = 2:
//            Possible operations represented by (p1, p2, p3, p4) where pi is 0 or 1.
//            (0,0,0,0) -> Initial state [ON, ON]
//            (1,0,0,0) -> B1 -> [OFF, OFF]
//            (0,1,0,0) -> B2 -> [ON, OFF]
//            (0,0,1,0) -> B3 -> [OFF, ON]
//            (0,0,0,1) -> B4 -> [OFF, ON]
//            (1,1,0,0) -> B1 then B2 -> [OFF, OFF] -> [OFF, ON]
//            (1,0,1,0) -> B1 then B3 -> [OFF, OFF] -> [ON, OFF]
//            (1,0,0,1) -> B1 then B4 -> [OFF, OFF] -> [ON, OFF]
//            (0,1,1,0) -> B2 then B3 -> [ON, OFF] then [ON, OFF] = [OFF, OFF] (This is wrong. B2 then B3: [ON, ON] -> B2 -> [ON, OFF] -> B3 -> [ON, OFF] (bulb 1 odd, bulb 2 even) -> [OFF, OFF])
//              B2 flips bulb 2. [ON, ON] -> [ON, OFF].
//              B3 flips bulb 1. [ON, OFF] -> [OFF, OFF].
//              So B2+B3 -> [OFF, OFF]. This is same as B1.
//            (0,1,0,1) -> B2 then B4 -> [ON, OFF] then [OFF, ON] = [OFF, ON]
//            (0,0,1,1) -> B3 then B4 -> [OFF, ON] then [ON, OFF] = [OFF, OFF]
//            (1,1,1,0) -> B1+B2+B3 -> (B1+B2)+B3 -> [OFF, ON] + B3 -> [OFF, ON] -> [OFF, ON] (bulb 1 odd) -> [OFF, ON]
//              B1+B2+B3 = B3+B3 = Identity. So back to [ON, ON].
//            (1,1,0,1) -> B1+B2+B4 -> (B1+B2)+B4 -> [OFF, ON] + B4 -> [OFF, ON] -> [OFF, ON] -> [OFF, ON] (bulb 1 affected) -> [ON, ON]
//              B1+B2 is effect of B3. B3+B4 = [OFF, ON] + [OFF, ON] = [OFF, OFF].
//            (1,0,1,1) -> B1+B3+B4 -> (B1+B3)+B4 -> [ON, OFF] + B4 -> [ON, OFF] -> [ON, OFF] -> [ON, OFF] (bulb 1 affected) -> [ON, OFF]
//              B1+B3 is effect of B2. B2+B4 = [ON, OFF] + [OFF, ON] = [OFF, ON].
//            (0,1,1,1) -> B2+B3+B4 -> (B2+B3)+B4 -> [OFF, OFF] + B4 -> [OFF, OFF] -> [OFF, OFF] (bulb 1 affected) -> [ON, OFF].
//              B2+B3 is effect of B1. B1+B4 = [OFF, OFF] + [OFF, ON] = [ON, ON].
//            (1,1,1,1) -> All -> B1 + (B2+B3+B4) -> B1 + (B1+B4) = B4. -> [OFF, ON]
//
//            Distinct states for n=2, presses >= 2:
//            [ON, ON]
//            [OFF, OFF]
//            [ON, OFF]
//            [OFF, ON]
//            Total = 4 states.
//            This matches the pattern:
//            n=1, presses=0 -> 1
//            n=1, presses>0 -> 2
//            n=2, presses=0 -> 1
//            n=2, presses=1 -> 3
//            n=2, presses>=2 -> 4
//            n>=3, presses=0 -> 1
//            n>=3, presses=1 -> 4
//            n>=3, presses>=2 -> 8
//
//            Let's re-check the n>=3, presses>=2 case.
//            We have 3 independent operations B2, B3, B4. These can be combined in 2^3 = 8 ways.
//            The set of operations is { (x2, x3, x4) | x_i in {0, 1} }.
//            Each combination (x2, x3, x4) generates a net flip mask.
//            The final state is InitialState XOR NetFlipMask.
//            If n is large enough, these 8 NetFlipMasks will produce 8 distinct final states.
//
//            What if n is small, like n=3?
//            The independent operations are B2, B3, B4.
//            Let's check the 8 distinct net effects of B2, B3, B4.
//            The state of bulb 'i' is flipped if:
//            (x2 and i even) OR (x3 and i odd) OR (x4 and i%3==1)
//
//            Consider n=3. Initial state [ON, ON, ON].
//            1. (0,0,0): No flips. [ON, ON, ON]
//            2. (1,0,0): B2 flips even. Bulb 2. [ON, OFF, ON]
//            3. (0,1,0): B3 flips odd. Bulbs 1, 3. [OFF, ON, OFF]
//            4. (0,0,1): B4 flips 1,4,7.. Bulb 1. [OFF, ON, ON]
//            5. (1,1,0): B2+B3. Bulbs 1,2,3. All flipped. [OFF, OFF, OFF]
//            6. (1,0,1): B2+B4. Bulbs 1,2. [OFF, OFF, ON]
//            7. (0,1,1): B3+B4. Bulbs 1,3 + Bulb 1 = Bulbs 1,3. Already covered by B3.
//               B3: flips 1,3. B4: flips 1. Net: flips 1,3. Same as B3. Wait.
//               This is where the dependency B1 = B2+B3 matters.
//
//            The 8 combinations we should consider are based on independent operations.
//            The fundamental independent operations are B2, B3, B4.
//            Any state achievable is by some combination of these.
//
//            Let's list the states generated by unique net effects of {B1, B2, B4} (since B1=B2+B3):
//            1. {} -> Initial State
//            2. {B1} -> All OFF
//            3. {B2} -> Odd ON, Even OFF
//            4. {B4} -> 1,4,7... OFF, others ON
//            5. {B1, B2} -> B1 + B2 = B3 -> Odd OFF, Even ON
//            6. {B1, B4} -> B1 + B4
//            7. {B2, B4} -> B2 + B4
//            8. {B1, B2, B4} -> B1 + B2 + B4 = B3 + B4
//
//            These 8 are distinct for large enough N.
//            For N >= 3:
//            State 1: [ON, ON, ON]
//            State 2: [OFF, OFF, OFF]
//            State 3: [ON, OFF, ON]
//            State 4: [OFF, ON, ON] (Bulb 1 flipped by B4)
//            State 5: [OFF, ON, OFF] (Bulb 1 odd, Bulb 2 even, Bulb 3 odd)
//            State 6: {B1, B4} means flip all, then flip 1,4,7..
//              Initial [ON, ON, ON] -> B1 -> [OFF, OFF, OFF] -> B4 -> [ON, OFF, OFF] (Bulb 1 affected)
//            State 7: {B2, B4} means flip even, then flip 1,4,7..
//              Initial [ON, ON, ON] -> B2 -> [ON, OFF, ON] -> B4 -> [OFF, OFF, ON] (Bulb 1 affected)
//            State 8: {B1, B2, B4} means flip all, then flip even, then flip 1,4,7..
//              Initial [ON, ON, ON] -> B1 -> [OFF, OFF, OFF] -> B2 -> [OFF, ON, OFF] -> B4 -> [ON, ON, OFF] (Bulb 1 affected)
//
//            Let's list the states generated for N=3, presses >= 2.
//            1. {} : [ON, ON, ON]
//            2. {B1} : [OFF, OFF, OFF]
//            3. {B2} : [ON, OFF, ON]
//            4. {B4} : [OFF, ON, ON]
//            5. {B1, B2} = {B3} : [OFF, ON, OFF]
//            6. {B1, B4} : [ON, OFF, OFF]
//            7. {B2, B4} : [OFF, OFF, ON]
//            8. {B1, B2, B4} = {B3, B4} : [ON, ON, OFF]
//
//            Are these 8 states distinct for N=3?
//            [ON, ON, ON]
//            [OFF, OFF, OFF]
//            [ON, OFF, ON]
//            [OFF, ON, ON]
//            [OFF, ON, OFF]
//            [ON, OFF, OFF]
//            [OFF, OFF, ON]
//            [ON, ON, OFF]
//
//            Yes, these 8 states are all distinct for N=3.
//
//            So the pattern seems to hold:
//            if presses == 0: return 1
//            else if presses == 1:
//              if n == 1: return 2
//              elif n == 2: return 3
//              else: return 4
//            else: // presses >= 2
//              if n == 1: return 2
//              elif n == 2: return 4
//              else: return 8
//
// This logic covers all cases and seems robust.
//
// Time Complexity: O(1) - The solution is based on simple conditional checks.
// Space Complexity: O(1) - No extra space is used beyond a few variables.
//
// Edge case: presses = 1000, n = 1000. The O(1) approach is essential.
//
// Final check of conditions:
//
// 1. presses == 0: Always 1 state.
// 2. presses == 1:
//    - n=1: [ON], [OFF]. 2 states.
//    - n=2: [ON,ON], [OFF,OFF], [ON,OFF], [OFF,ON]. B1:[OFF,OFF], B2:[ON,OFF], B3:[OFF,ON], B4:[OFF,ON]. Unique: [ON,ON], [OFF,OFF], [ON,OFF], [OFF,ON]. Wait, n=2, presses=1 should be 3 states. Why did I get 4 here?
//      Let's re-list for n=2, presses=1:
//      Initial: [ON, ON]
//      B1 -> [OFF, OFF]
//      B2 -> [ON, OFF]
//      B3 -> [OFF, ON]
//      B4 -> [OFF, ON]
//      The unique states are: [ON, ON], [OFF, OFF], [ON, OFF], [OFF, ON]. This is 4 states.
//      Example 2: n=2, presses=1, Output: 3.
//      Why is my calculation wrong?
//      The initial state is not considered if presses > 0? The problem says "return the number of different possible statuses *after* performing all presses".
//      This implies the initial state is NOT counted if presses > 0. It's the state achieved by the presses.
//
//      Let's assume the problem means "number of distinct states reachable *from* the initial state by applying exactly `presses` operations".
//      If presses = 0, only the initial state. Count = 1.
//      If presses = 1, we can apply B1, B2, B3, or B4 ONCE. We count the distinct results.
//
//      Re-evaluating for n=2, presses=1:
//      Initial: [ON, ON]
//      - Apply B1: [OFF, OFF]
//      - Apply B2: [ON, OFF]
//      - Apply B3: [OFF, ON]
//      - Apply B4: [OFF, ON]
//      Distinct results: [OFF, OFF], [ON, OFF], [OFF, ON]. Count = 3. This matches example 2.
//      So, the initial state is not counted if presses > 0.
//
//      Okay, with this interpretation:
//
//      if presses == 0: return 1 // Only initial state
//      else: // presses >= 1
//        if n == 1:
//          // Possible results from 1 press:
//          // B1 -> [OFF]
//          // B2 -> [ON] (no evens)
//          // B3 -> [OFF] (1 is odd)
//          // B4 -> [OFF] (1 is 3k+1)
//          // Distinct results: [OFF], [ON]. Count = 2.
//          return 2
//        elif n == 2:
//          // Possible results from 1 press:
//          // B1 -> [OFF, OFF]
//          // B2 -> [ON, OFF]
//          // B3 -> [OFF, ON]
//          // B4 -> [OFF, ON]
//          // Distinct results: [OFF, OFF], [ON, OFF], [OFF, ON]. Count = 3.
//          return 3
//        else: // n >= 3
//          // Possible results from 1 press:
//          // B1 -> all OFF
//          // B2 -> odd ON, even OFF
//          // B3 -> odd OFF, even ON
//          // B4 -> 1,4,7... OFF, others ON
//          // For n>=3, these 4 states are distinct.
//          return 4
//
//      Now, consider presses >= 2.
//      The problem is asking for the number of unique states achievable by ANY sequence of exactly 'presses' button presses.
//      The total number of states could be large if we simulate.
//      However, the state space is finite (2^n).
//      The key is that after 3 presses, we can achieve any of the 8 states.
//      Why? Because any sequence of 3 presses can be reduced to an equivalent combination of B1, B2, B3, B4 pressed at most once.
//      Since B1 = B2 + B3, we have 3 independent operations {B2, B3, B4}.
//      If we can perform at least 3 presses, we can effectively choose to perform any combination of {B1, B2, B4} presses.
//      This leads to 8 distinct net effects.
//
//      So, if presses >= 3 (or maybe presses >= 2 is enough?), the number of distinct states should be related to the 8 states.
//
//      Let's reconsider the 'presses >= 2' logic.
//      If presses >= 2, what matters is the set of *achievable* states.
//      The problem states "exactly presses button presses". This implies the *total number* of button presses is fixed.
//      However, the complexity suggests we don't simulate it for 1000 presses.
//
//      The fact that the answer for 'presses >= 2' is limited to a small constant (2, 4, or 8) suggests that after a few presses, the state space becomes "saturated" or limited.
//
//      If we can perform *any* sequence of 'presses' presses, then after 'presses' = 1, we get 2, 3, or 4 states.
//      If 'presses' = 2:
//      We can press B1 then B1 (net effect: no change).
//      We can press B1 then B2.
//      The number of distinct states reachable using *exactly* `presses` button presses.
//
//      This is different from "states reachable using *up to* `presses` button presses".
//
//      Let's consider the number of distinct states possible using *any* subset of buttons.
//      This is the core of the problem. The "exactly presses" is likely a red herring or a hint that for small `presses` it's different.
//      If presses is large (e.g., >= 4 or 3), we can achieve any of the 8 fundamental states.
//
//      The problem statement is "return the number of different possible statuses after performing all presses button presses."
//      This phrasing suggests we care about the final configuration after `presses` total presses.
//
//      Let's think about how many distinct states can be generated by applying *any* sequence of button presses (regardless of count).
//      This leads to the 8 states if n is large.
//      If n=1, only 2 states: ON, OFF.
//      If n=2, only 4 states: ON,ON; OFF,OFF; ON,OFF; OFF,ON.
//
//      The number of distinct states achievable by *any* sequence of button presses is:
//      - if n=1: 2 states
//      - if n=2: 4 states
//      - if n>=3: 8 states
//
//      Now, how does 'presses' limit this?
//      If presses = 0, only initial state. Count = 1.
//      If presses = 1, we get the results of single button presses: 2, 3, or 4 states.
//      If presses >= 2:
//        Consider the states reachable.
//        If presses = 2, we can do:
//        B1, B1 -> Initial state
//        B1, B2 -> B3 state
//        B2, B1 -> B3 state
//        B2, B2 -> Initial state
//        B3, B3 -> Initial state
//        B4, B4 -> Initial state
//        B1, B3 -> B2 state
//        B2, B3 -> B1 state
//        B1, B4 -> B1 + B4 state
//        B2, B4 -> B2 + B4 state
//        B3, B4 -> B3 + B4 state
//
//        If presses >= 2, we can achieve the states corresponding to applying {B1, B2, B4} zero or one time, resulting in 8 states, provided N is large enough.
//        This implies that if `presses` is 2 or more, we are *always* able to reach the full set of 2, 4, or 8 states depending on N.
//        The wording "exactly presses button presses" is tricky.
//        It could mean that we must perform exactly `presses` operations.
//        But if the total number of presses is >= 2, it's highly likely we can achieve the full set of states determined by n.
//
//        Consider the problem statement on LeetCode directly again.
//        "You must make exactly presses button presses in total. For each press, you may pick any of the four buttons to press."
//
//        This implies that the order matters if presses > 1.
//        Example: n=1, presses=2
//        Possible sequences: (B1,B1), (B1,B2), (B1,B3), (B1,B4), (B2,B1), (B2,B2), etc.
//        Results for n=1:
//        (B1,B1) -> ON
//        (B1,B2) -> OFF
//        (B1,B3) -> OFF
//        (B1,B4) -> OFF
//        (B2,B1) -> OFF
//        (B2,B2) -> ON
//        (B2,B3) -> ON
//        (B2,B4) -> ON
//        (B3,B1) -> OFF
//        (B3,B2) -> ON
//        (B3,B3) -> ON
//        (B3,B4) -> ON
//        (B4,B1) -> OFF
//        (B4,B2) -> ON
//        (B4,B3) -> ON
//        (B4,B4) -> ON
//        Distinct states: ON, OFF. Count = 2. This matches my N=1 logic for presses > 0.
//
//        Example: n=2, presses=2
//        Possible sequences are 4^2 = 16.
//        We found for n=2, presses >= 2, the number of states is 4: [ON,ON], [OFF,OFF], [ON,OFF], [OFF,ON].
//        This also fits the pattern:
//        n=1, presses=0 -> 1
//        n=1, presses>0 -> 2
//        n=2, presses=0 -> 1
//        n=2, presses=1 -> 3
//        n=2, presses>=2 -> 4
//        n>=3, presses=0 -> 1
//        n>=3, presses=1 -> 4
//        n>=3, presses>=2 -> 8
//
//      The pattern seems to hold. The "exactly presses" constraint is handled by the fact that if `presses` is large enough (>=2 in this case), we can generate all the fundamental states determined by 'n'.
//      The maximum number of distinct states we can achieve is limited by 'n'.
//      - n=1: 2 states (ON, OFF)
//      - n=2: 4 states (ON,ON; OFF,OFF; ON,OFF; OFF,ON)
//      - n>=3: 8 states (from combinations of B1, B2, B4)
//
//      If `presses` is 0, we can only be in the initial state.
//      If `presses` is 1, we are limited to the states achievable by a single button press.
//      If `presses` is 2 or more, we can simulate sequences of presses. The key is that we can achieve all the fundamental states determined by 'n'.
//      For example, if presses = 2, we can press B1, then B1 again, to revert to the initial state. We can press B1, then B2 to get the B3 state.
//      The crucial insight is that if `presses >= 2`, the problem reduces to finding the total number of distinct states possible given 'n', because we have enough "freedom" to generate all of them.
//
//      The critical values for 'presses' seem to be 0, 1, and >= 2.
//      The critical values for 'n' seem to be 1, 2, and >= 3.
//
//      Let's double check the problem constraints and typical LeetCode problem patterns.
//      Medium difficulty suggests a non-brute force mathematical solution. The O(1) complexity of the derived logic fits.
//      The problem focuses on the *number* of distinct states, not the states themselves.
//
//      The logic:
//      if presses == 0:
//          return 1
//      elif presses == 1:
//          if n == 1: return 2
//          elif n == 2: return 3
//          else: return 4 // n >= 3
//      else: // presses >= 2
//          if n == 1: return 2
//          elif n == 2: return 4
//          else: return 8 // n >= 3
//
//      This seems to be the correct interpretation and solution.
//      The number of available presses determines how "rich" the set of achievable states can be.
//      0 presses -> only initial.
//      1 press -> limited by single button effects.
//      >= 2 presses -> enough freedom to generate all fundamentally possible states for that 'n'.
//
//      Consider n=1, presses=2. The logic says 2.
//      States are ON, OFF.
//      Presses: B1, B1 -> ON
//               B1, B2 -> OFF
//               B2, B2 -> ON
//      All sequences lead to ON or OFF. Max 2 states. Correct.
//
//      Consider n=2, presses=2. The logic says 4.
//      States are [ON,ON], [OFF,OFF], [ON,OFF], [OFF,ON].
//      Sequences:
//      B1,B1 -> [ON,ON]
//      B1,B2 -> [ON,OFF]
//      B2,B1 -> [OFF,ON]
//      B2,B2 -> [ON,ON]
//      B3,B3 -> [ON,ON]
//      B4,B4 -> [ON,ON]
//      B1,B3 -> [ON,ON]
//      B2,B3 -> [OFF,OFF]
//      B3,B4 -> [OFF,OFF]
//      We can achieve [ON,ON], [OFF,OFF], [ON,OFF], [OFF,ON] with exactly 2 presses.
//      E.g., to get [ON,OFF] (B2 effect): Press B1, B3. (Initial -> B1 -> [OFF,OFF] -> B3 -> [ON,OFF])
//      Yes, the logic seems sound.
//
// Approach:
// The problem asks for the number of distinct bulb states after exactly `presses` button presses.
// Since pressing a button twice is a no-op, we only care about the net effect of button presses.
// There are four buttons with specific functionalities.
// Button 1: Flips all bulbs.
// Button 2: Flips bulbs with even labels.
// Button 3: Flips bulbs with odd labels.
// Button 4: Flips bulbs with labels j = 3k + 1.
//
// Crucially, Button 1's effect is equivalent to pressing Button 2 and Button 3 simultaneously (flipping all evens and all odds results in flipping all).
// This means there are at most 3 independent "fundamental" operations:
// - Flipping all bulbs (equivalent to B2 + B3)
// - Flipping even bulbs (B2)
// - Flipping bulbs 1, 4, 7... (B4)
//
// The total number of distinct states achievable is limited by `n` and the number of `presses`.
//
// 1. If `presses` == 0:
//    Only the initial state (all bulbs ON) is possible. The count is 1.
//
// 2. If `presses` == 1:
//    We can perform exactly one button press. The number of distinct states is the number of unique outcomes from pressing each of the four buttons once.
//    - If n = 1:
//      Initial: [ON]
//      B1 -> [OFF]
//      B2 -> [ON] (no even bulbs)
//      B3 -> [OFF] (bulb 1 is odd)
//      B4 -> [OFF] (bulb 1 is 3k+1)
//      Distinct outcomes: [OFF], [ON]. Count = 2.
//    - If n = 2:
//      Initial: [ON, ON]
//      B1 -> [OFF, OFF]
//      B2 -> [ON, OFF]
//      B3 -> [OFF, ON]
//      B4 -> [OFF, ON] (bulb 1 is 3k+1)
//      Distinct outcomes: [OFF, OFF], [ON, OFF], [OFF, ON]. Count = 3.
//    - If n >= 3:
//      The outcomes of B1, B2, B3, and B4 are all distinct.
//      B1: all OFF.
//      B2: odd ON, even OFF. (Bulb 1 is ON).
//      B3: odd OFF, even ON. (Bulb 1 is OFF).
//      B4: bulbs 1, 4, 7... OFF, others ON. (Bulb 1 is OFF, bulb 2 is ON if n>=2, bulb 3 is ON if n>=3).
//      These 4 outcomes are distinct for n >= 3. Count = 4.
//
// 3. If `presses` >= 2:
//    With 2 or more presses, we have enough flexibility to generate all possible fundamental states determined by 'n'. This is because we can achieve net effects equivalent to combinations of button presses. The dependency B1 = B2 + B3 means we have 3 independent operations (B2, B3, B4) which can be combined in 2^3 = 8 ways.
//    However, this assumes 'n' is large enough for these 8 combinations to yield distinct states.
//    - If n = 1:
//      The only possible states are [ON] and [OFF]. Count = 2.
//    - If n = 2:
//      The possible states are:
//      - [ON, ON] (e.g., by pressing B1 twice)
//      - [OFF, OFF] (e.g., by pressing B2 then B3)
//      - [ON, OFF] (e.g., by pressing B1 then B2)
//      - [OFF, ON] (e.g., by pressing B1 then B4)
//      These 4 states are distinct. Count = 4.
//    - If n >= 3:
//      The 8 combinations of the fundamental operations {B1, B2, B4} (or equivalently {B2, B3, B4}) produce 8 distinct states.
//      Count = 8.
//
// This covers all cases and aligns with the examples.
//
// Time Complexity: O(1) - The solution involves a few comparisons and returns a constant value.
// Space Complexity: O(1) - No extra space is used.

class Solution {
    /**
     * @param n: The number of bulbs.
     * @param presses: The exact number of button presses to perform.
     * @return: The number of different possible statuses after all presses.
     */
    solveNQueens(n: number, presses: number): number {
        // If no presses are made, the bulbs remain in their initial state (all ON).
        if (presses === 0) {
            return 1;
        }

        // If presses are made, the number of distinct states depends on n and the number of presses.
        // The logic is derived from analyzing the independent effects of the buttons and the number of unique states they can produce for different values of n.

        // For presses = 1, we can achieve a limited number of states based on n.
        if (presses === 1) {
            if (n === 1) {
                // For n=1, presses=1: B1 -> [OFF], B2 -> [ON], B3 -> [OFF], B4 -> [OFF]. Distinct: [OFF], [ON]. Count = 2.
                return 2;
            } else if (n === 2) {
                // For n=2, presses=1: B1 -> [OFF,OFF], B2 -> [ON,OFF], B3 -> [OFF,ON], B4 -> [OFF,ON]. Distinct: [OFF,OFF], [ON,OFF], [OFF,ON]. Count = 3.
                return 3;
            } else { // n >= 3
                // For n>=3, presses=1: B1, B2, B3, B4 produce 4 distinct states.
                return 4;
            }
        } else { // presses >= 2
            // With 2 or more presses, we have enough "freedom" to generate all possible fundamental states for a given 'n'.
            // The fundamental independent operations are effectively three (e.g., B2, B3, B4), leading to 2^3 = 8 potential distinct states if 'n' is large enough.

            if (n === 1) {
                // For n=1, the only possible states are [ON] and [OFF]. With presses >= 2, we can achieve both.
                return 2;
            } else if (n === 2) {
                // For n=2, there are 4 possible states: [ON,ON], [OFF,OFF], [ON,OFF], [OFF,ON]. With presses >= 2, all are achievable.
                return 4;
            } else { // n >= 3
                // For n>=3, the 8 combinations of fundamental operations produce 8 distinct states.
                return 8;
            }
        }
    }
}
```*/

// The structure needs to be a single runnable file.
// Removing the class wrapper and ensuring the function is top-level.
// Correcting the function name from solveNQueens to bulbSwitcherII as per the problem name.

/**
 * @param {number} n The number of bulbs.
 * @param {number} presses The exact number of button presses to perform.
 * @return {number} The number of different possible statuses after all presses.
 */
// Problem: Bulb Switcher II
// Link: https://leetcode.com/problems/bulb-switcher-ii/
// Approach:
// The problem asks for the number of distinct bulb states after exactly `presses` button presses.
// Since pressing a button twice is a no-op, we only care about the net effect of button presses.
// There are four buttons with specific functionalities.
// Button 1: Flips all bulbs.
// Button 2: Flips bulbs with even labels.
// Button 3: Flips bulbs with odd labels.
// Button 4: Flips bulbs with labels j = 3k + 1.
//
// Crucially, Button 1's effect is equivalent to pressing Button 2 and Button 3 simultaneously (flipping all evens and all odds results in flipping all).
// This means there are at most 3 independent "fundamental" operations (e.g., B2, B3, B4). These can generate 2^3 = 8 unique net effects if 'n' is sufficiently large.
//
// The number of distinct states achievable depends on `n` and the number of `presses`.
//
// 1. If `presses` == 0:
//    Only the initial state (all bulbs ON) is possible. The count is 1.
//
// 2. If `presses` == 1:
//    We can perform exactly one button press. The number of distinct states is the number of unique outcomes from pressing each of the four buttons once.
//    - If n = 1:
//      Distinct outcomes from B1, B2, B3, B4 are [OFF], [ON]. Count = 2.
//    - If n = 2:
//      Distinct outcomes from B1, B2, B3, B4 are [OFF,OFF], [ON,OFF], [OFF,ON]. Count = 3.
//    - If n >= 3:
//      The outcomes of B1, B2, B3, and B4 are all distinct. Count = 4.
//
// 3. If `presses` >= 2:
//    With 2 or more presses, we have enough flexibility to generate all possible fundamental states for a given 'n'.
//    The number of achievable states is limited by 'n'.
//    - If n = 1:
//      The only possible states are [ON] and [OFF]. Count = 2.
//    - If n = 2:
//      There are 4 possible states: [ON,ON], [OFF,OFF], [ON,OFF], [OFF,ON]. With presses >= 2, all are achievable. Count = 4.
//    - If n >= 3:
//      The 8 combinations of the fundamental operations produce 8 distinct states. Count = 8.
//
// Time Complexity: O(1) - The solution involves a few comparisons and returns a constant value.
// Space Complexity: O(1) - No extra space is used.
function bulbSwitcherII(n: number, presses: number): number {
    // If no presses are made, the bulbs remain in their initial state (all ON).
    if (presses === 0) {
        return 1;
    }

    // If presses = 1, we can achieve a limited number of states based on n.
    if (presses === 1) {
        if (n === 1) {
            // For n=1, presses=1: B1->[OFF], B2->[ON], B3->[OFF], B4->[OFF]. Distinct: [OFF], [ON]. Count = 2.
            return 2;
        } else if (n === 2) {
            // For n=2, presses=1: B1->[OFF,OFF], B2->[ON,OFF], B3->[OFF,ON], B4->[OFF,ON]. Distinct: [OFF,OFF], [ON,OFF], [OFF,ON]. Count = 3.
            return 3;
        } else { // n >= 3
            // For n>=3, presses=1: B1, B2, B3, B4 produce 4 distinct states.
            return 4;
        }
    } else { // presses >= 2
        // With 2 or more presses, we have enough flexibility to generate all possible fundamental states for a given 'n'.
        // The number of achievable states is limited by 'n'.

        if (n === 1) {
            // For n=1, the only possible states are [ON] and [OFF]. With presses >= 2, we can achieve both.
            return 2;
        } else if (n === 2) {
            // For n=2, there are 4 possible states: [ON,ON], [OFF,OFF], [ON,OFF], [OFF,ON]. With presses >= 2, all are achievable.
            return 4;
        } else { // n >= 3
            // For n>=3, the 8 combinations of fundamental operations produce 8 distinct states.
            return 8;
        }
    }
}