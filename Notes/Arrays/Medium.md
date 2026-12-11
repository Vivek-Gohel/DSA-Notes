



---

## [Subarray Sum Equals K](https://leetcode.com/problems/subarray-sum-equals-k/)

__Bruteforce__ **Nested Loops:** Fix every start index `i` and expand end index `j`, summing `nums[i..j]` and counting subarrays where sum equals `k`.
__Time:O(N²) & Space:O(1)__

__Better [Prefix Sum + Hashing]__ **Running Prefix Count:** Track cumulative sum `pref` and store frequency of each prefix sum in a hash map. Add `freq[pref - k]` at every index (with `freq[0] = 1` initially).
__Time:O(N) & Space:O(N)__

__Optimal [Prefix Sum + Hashing, Binary Search]__ **Prefix Map + Binary Search on Index List:** Store `{prefixSum -> sorted list of indices}` in a map/table. When looking for `pref - k` at index `i`, use binary search on the stored index list to count how many valid earlier indices `< i` exist (handy when you also need index-range queries or lower-bound/upper-bound index counts alongside hashing).

```cpp
int countValidStarts(const vector<int>& idxs, int beforeIdx) {
    // Number of indices strictly less than beforeIdx via binary search
    return int(lower_bound(idxs.begin(), idxs.end(), beforeIdx) - idxs.begin());
}