## [Spiral Matrix](https://leetcode.com/problems/spiral-matrix/description/)

__Optimal [Matrix Traversal]__ **SPIRAL ORDER** Initialize four boundaries: top, bottom, left, and right to track the remaining part of the matrix. First, traverse the top row from left to right and move top down. Then, traverse the right column from top to bottom and move right left. Next, if rows are still remaining, traverse the bottom row from right to left and move bottom up. Finally, if columns are still remaining, traverse the left column from bottom to top and move left right. Repeat these four directions while the boundaries are valid until the entire matrix is visited, then return the answer.

__Time:O(N*M) & Space:O(1)__

```cpp
class Solution {
public:
    vector<int> spiralOrder(vector<vector<int>>& matrix) {

        int rows = matrix.size();
        int cols = matrix[0].size();
        int top = 0, bottom = rows - 1;
        int left = 0, right = cols - 1;
        vector<int> ans;

        while (left <= right && top <= bottom)
        {
            // Traverse top row
            for (int i = left; i <= right; i++)
                ans.push_back(matrix[top][i]);

            top++;

            // Traverse right column
            for (int i = top; i <= bottom; i++)
                ans.push_back(matrix[i][right]);

            right--;

            // Traverse bottom row if present
            if (top <= bottom)
            {
                for (int i = right; i >= left; i--)
                    ans.push_back(matrix[bottom][i]);

                bottom--;
            }

            // Traverse left column if present
            if (left <= right)
            {
                for (int i = bottom; i >= top; i--)
                    ans.push_back(matrix[i][left]);

                left++;
            }
        }

        return ans;
    }
};
```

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