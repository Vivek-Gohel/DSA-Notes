## [Spiral Matrix](https://leetcode.com/problems/spiral-matrix/description/)

__Optimal [Matrix]__ **SPIRAL ORDER** Initialize four boundaries: top, bottom, left, and right to track the remaining part of the matrix. First, traverse the top row from left to right and move top down. Then, traverse the right column from top to bottom and move right left. Next, if rows are still remaining, traverse the bottom row from right to left and move bottom up. Finally, if columns are still remaining, traverse the left column from bottom to top and move left right. Repeat these four directions while the boundaries are valid until the entire matrix is visited, then return the answer.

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

## [Rotate Image](https://leetcode.com/problems/rotate-image/)

__Bruteforce__ Create a new 2D vector `ans` with the same dimensions as the original matrix. Traverse the original matrix using two nested loops. For every element `matrix[i][j]`, place it at `ans[j][n - 1 - i]` because a clockwise rotation moves the row index to the column position and reverses the column position. Finally, assign `ans` back to `matrix`.

__Time:O(N²) & Space:O(N²)__

__Optimal [Matrix]__ **TRANSPOSE + REVERSE** First, transpose the matrix by swapping `matrix[i][j]` with `matrix[j][i]` for all elements excluding the diagonal. This converts rows into columns. Then, reverse every row to get the 90-degree clockwise rotation. Since all changes are made directly in the original matrix, no extra matrix is required.

__Time:O(N²) & Space:O(1)__

```cpp
class Solution {
public:
    void rotate(vector<vector<int>>& matrix) {

        int n = matrix.size();

        // transpose
        for(int i=0; i<n; i++){
            for(int j=i+1; j<n; j++){
                swap(matrix[i][j],matrix[j][i]);
            }
        }

        // reverse every row
        for(int i=0; i<n; i++){
            reverse(matrix[i].begin(),matrix[i].end());
        }
    }
};
```

---

## [Set Matrix Zeroes](https://leetcode.com/problems/set-matrix-zeroes/)

__Bruteforce__ Create a copy of the original matrix using `ans` so that newly changed zeroes do not affect the traversal. Traverse the original matrix and whenever a zero is found, mark the entire corresponding row and column as zero in `ans`. After checking the entire original matrix, traverse `ans` and update the original matrix wherever `ans[i][j]` is zero. Finally, the original matrix contains all required zeroes.

__Time:O(N*M*(N+M)) = O(N³) & Space:O(N*M) = O(N²)__ 

```cpp
class Solution {
public:
    void setZeroes(vector<vector<int>>& matrix) {

        int n = matrix.size();
        int m = matrix[0].size();

        vector<vector<int>> ans = matrix;

        for (int i = 0; i < n; i++) {
            for (int j = 0; j < m; j++) {
                if (matrix[i][j] == 0) {
                    for (int col = 0; col < m; col++) {
                        ans[i][col] = 0;
                    }
                    for (int row = 0; row < n; row++) {
                        ans[row][j] = 0;
                    }
                }
            }
        }

        for (int i = 0; i < n; i++) {
            for (int j = 0; j < m; j++) {
                if (ans[i][j] == 0) {
                    matrix[i][j] = 0;
                }
            }
        }
    }
};
```

__Better__ **HASHING - ROW AND COLUMN** Create two separate arrays, rowHash and colHash, to keep track of which rows and columns need to be changed to zero. Initially, fill both arrays with 0, where 0 means no zero has been found in that row or column. First, traverse the entire original matrix and whenever a zero is found at position i, j, mark rowHash[i] and colHash[j] as 1 to indicate that the corresponding row and column must become zero. After this traversal, go through the matrix again. If rowHash[i] or colHash[j] is 1, set the current matrix element to zero. This ensures that all required rows and columns are updated without affecting the first traversal.

__Time:O(N*M) & Space:O(N+M)__

__Dry Run__
![](images/setMatrixZeroBetter.png)

```cpp
class Solution {
public:
    void setZeroes(vector<vector<int>>& matrix) {

        int n = matrix.size();
        int m = matrix[0].size();
        vector<int> rowHash(n, 0);
        vector<int> colHash(m, 0);

        for (int i = 0; i < n; i++) {
            for (int j = 0; j < m; j++) {
                if (matrix[i][j] == 0) {
                    rowHash[i] = 1;
                    colHash[j] = 1;
                }
            }
        }

        for (int i = 0; i < n; i++) {
            for (int j = 0; j < m; j++) {
                if (rowHash[i] == 1 || colHash[j] == 1) {
                    matrix[i][j] = 0;
                }
            }
        }
    }
};
```

__Optimal [Matrix]__ **HASHING - FIRST ROW AND FIRST COLUMN** Instead of using separate row and column arrays, use the first row and first column of the original matrix to store the marking information. Whenever a zero is found at position i, j, mark the first cell of that row as zero using matrix[i][0], and mark the first cell of that column as zero using matrix[0][j]. Since the first cell matrix[0][0] is shared by both the first row and first column, use a separate variable col0 to track whether the first column needs to become zero. After marking all zeros, traverse only the remaining cells starting from index 1. If either the first cell of that row or the first cell of that column is zero, make the current cell zero. Finally, handle the first row using matrix[0][0] and the first column using col0. This order is important because the marker values must be used before the first row and column are modified.

__Time:O(N*M) = O(N²) & Space:O(1) = O(1)__


__Dry Run__
![](images/setMatrixZeroOptimal.png)

```cpp
class Solution {
public:
    void setZeroes(vector<vector<int>>& matrix) {

        int n = matrix.size();
        int m = matrix[0].size();
        // vector<int> rowHash(n, 0); matrix[..][0]
        // vector<int> colHash(m, 0); matrix[0][..]
        int col0 = 1;

        for (int i = 0; i < n; i++) {
            for (int j = 0; j < m; j++) {
                if (matrix[i][j] == 0) {

                    // vector<int> rowHash(n, 0); matrix[..][0]
                    matrix[i][0] = 0;

                    // vector<int> colHash(m, 0); matrix[0][..]
                    if (j == 0)
                        col0 = 0;

                    else
                        matrix[0][j] = 0;
                }
            }
        }

        // excluding 1st row and col for now
        for (int i = 1; i < n; i++) {
            for (int j = 1; j < m; j++) {
                if (matrix[i][0] == 0 || matrix[0][j] == 0) {
                    matrix[i][j] = 0;
                }
            }
        }

        // 1st row
        if (matrix[0][0] == 0)
            for (int j = 0; j < m; j++)
                matrix[0][j] = 0;

        // 1st col
        if (col0 == 0)
            for (int i = 0; i < n; i++)
                matrix[i][0] = 0;
    }
};
```

---



---

## [Subarray Sum Equals K](https://leetcode.com/problems/subarray-sum-equals-k/)

__Bruteforce__ **Nested Loops** Fix every start index `i` and expand end index `j`, summing `nums[i..j]` and counting subarrays where sum equals `k`.
__Time:O(N²) & Space:O(1)__

__Better [Prefix Sum + Hashing]__ **Running Prefix Count** Track cumulative sum `pref` and store frequency of each prefix sum in a hash map. Add `freq[pref - k]` at every index (with `freq[0] = 1` initially).
__Time:O(N) & Space:O(N)__

__Optimal [Prefix Sum + Hashing, Binary Search]__ **Prefix Map + Binary Search on Index List** Store `{prefixSum -> sorted list of indices}` in a map/table. When looking for `pref - k` at index `i`, use binary search on the stored index list to count how many valid earlier indices `< i` exist (handy when you also need index-range queries or lower-bound/upper-bound index counts alongside hashing).

```cpp
int countValidStarts(const vector<int>& idxs, int beforeIdx) {
    // Number of indices strictly less than beforeIdx via binary search
    return int(lower_bound(idxs.begin(), idxs.end(), beforeIdx) - idxs.begin());
}
```