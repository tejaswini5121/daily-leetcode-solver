/*
 * Problem Summary: Determine if string s can become a subsequence of string t after replacing at most one character in s.
 * Link: https://leetcode.com/problems/subsequence-after-one-replacement/
 * 
 * Approach:
 * To make s a subsequence of t with at most one replacement, we can greedily match as many characters of s in t as possible.
 * We can use two pointers: one for s (let's call it i) and one for t (let's call it j).
 * We iterate through t with j and try to advance i when s[i] matches t[j].
 * However, we need to account for the "at most one replacement" allowance. 
 * Alternatively, we can find the maximum number of characters we can match. But wait, if we replace one character in s, that character can match *any* character in t at that position.
 * Actually, checking if s can be a subsequence of t with at most 1 replacement means:
 * We can fail to match at most ONE character of s naturally using the standard subsequence greedy approach, because we can just "replace" that unmatched character with the corresponding character in t!
 * Wait, let's be precise. If we use the standard greedy two-pointer to find the longest matching subsequence of s in t, suppose we match $k$ characters. If $s.length - k \le 1$, does that mean it's always possible?
 * Let's trace: If we can match all characters except at most one, we can just replace that one unmatched character in s to match whatever is in t, OR if we already match everything ($k = s.length$), we don't even need to replace anything (or we replace a character that was already matching, which is allowed since it's "at most one").
 * Wait, what if we need to replace a character to *help* match subsequent characters? 
 * Actually, standard greedy matches as early as possible in t. If we skip one character in s (i.e., we don't increment i for that character), we are essentially "using" our 1 replacement on that character, allowing it to match the current character in t (and thus we increment i).
 * Let's formalize: We want to check if we can form s as a subsequence of t with at most one mismatch that we fix by replacement.
 * Let's use two pointers `i` for `s` and `j` for `t`.
 * We can count how many mismatches we need. Or even simpler: we can check if we can match `s` in `t` allowing one "wildcard" match.
 * Let `m = s.length` and `n = t.length`. If `m > n`, it's impossible unless... wait, `m` can be greater than `n`? If `m > n`, we can never have `s` as a subsequence of `t` because a subsequence length cannot exceed the string length. But wait, can `m > n` be true? The constraints say $1 \le s.length, t.length \le 10^5$. If $s.length > t.length + 1$, it's impossible. If $s.length == t.length + 1$, we *must* use the replacement for the extra character, and all other characters must match.
 * Let's write a robust check:
 * Count how many characters of `s` can be matched in `t` using the greedy approach. 
 * If we greedily match `s` in `t`, we find the length of the longest common subsequence where `s` is a subsequence. 
 * Let `matched` be the number of characters of `s` we can match in `t` greedily from left to right.
 * If `s.length - matched <= 1`, is it always true? 
 * Wait! What if the unmatched character is in the middle, and replacing it helps? Greedy from left to right already matches as much as possible. If there is at most 1 character in `s` that couldn't be matched, we can replace that specific character in `s` so that it matches. Since it's only one character, we can always replace it.
 * Wait, is it really that simple? Let's check Example 1: s = "cat", t = "chat".
 * Greedy match: 
 * i=0 ('c'), j=0 ('c') -> match, i=1, j=1
 * i=1 ('a'), j=1 ('h') -> no match, j=2 ('a') -> match!, i=2, j=3
 * i=2 ('t'), j=3 ('t') -> match, i=3, j=4
 * Here matched = 3 (all matched!). So s.length - matched = 0 <= 1. True.
 * Example 2: s = "plane", t = "apple".
 * s = p,l,a,n,e
 * t = a,p,p,l,e
 * Greedy match of s in t:
 * i=0 ('p'), j=0 ('a') -> no, j=1 ('p') -> match! i=1, j=2
 * i=1 ('l'), j=2 ('p') -> no, j=3 ('l') -> match! i=2, j=4
 * i=2 ('a'), j=4 ('e') -> no, j=5 (end) -> stop.
 * Matched = 2 ('p', 'l'). Unmatched = 5 - 2 = 3 characters ('a', 'n', 'e').
 * Since 3 > 1, returns false. Correct!
 * 
 * Wait, is there any case where greedy doesn't give the optimal number of matches?
 * Standard greedy for subsequence is always optimal for matching the maximum prefix of s. Since we can replace at *most* one character, any character we fail to match can be our single replacement. If there are 2 or more characters we fail to match during the greedy pass, can we do better by replacing a *different* character?
 * Suppose we replace a character that *did* match. That doesn't help us match more characters, it just changes a successful match to another successful (or unsuccessful) match. To maximize matches, we should use the replacement on a character that *failed* to match. Since we only get 1 replacement, we can fix at most 1 failure. Thus, if the greedy approach leaves more than 1 character unmatched, no single replacement can reduce the number of unmatched characters to 0 (or rather, make the whole string a subsequence).
 * Wait! Does the replacement have to be one of the unmatched ones? Yes, if a character already matched, replacing it is either redundant or harmful. If it didn't match, replacing it can make it match the corresponding character in `t`.
 * Therefore, the condition `s.length - matched <= 1` is both necessary and sufficient!
 * 
 * Time Complexity: O(N) where N is the length of t, since we do a single pass through t.
 * Space Complexity: O(1) auxiliary space.
 */

/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var subsequenceAfterOneReplacement = function(s, t) {
    let i = 0; // Pointer for s
    let j = 0; // Pointer for t
    
    // Greedily match characters of s in t
    while (i < s.length && j < t.length) {
        if (s[i] === t[j]) {
            i++; // Advance in s if characters match
        }
        j++; // Always advance in t
    }
    
    // i represents the number of characters in s that were successfully matched.
    // The number of unmatched characters is s.length - i.
    // Since we are allowed to replace at most one character in s,
    // we can succeed if and only if at most one character is unmatched.
    return (s.length - i) <= 1;
};
