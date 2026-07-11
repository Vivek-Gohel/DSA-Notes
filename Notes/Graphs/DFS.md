# CONNECTED COMPONENTS (DFS)
> Use DFS to mark all nodes reachable from a starting node as visited, identifying one full component at a time

## [Number of Islands](https://leetcode.com/problems/number-of-islands/)

__Observation__ Every unvisited land cell (`1`) that we encounter while scanning the grid is the start of a brand new island. DFS from that cell will mark the entire connected island as visited

__Algorithm__ Scan every cell in the grid. Whenever an unvisited land cell is found, increment the island count and run DFS from it, marking every connected land cell as visited (e.g. by setting it to `0`) so it's never counted again

```cpp
void dfs(vector<vector<char>>& grid, int r, int c) 
{
    int rows = grid.size(), cols = grid[0].size();
    if (r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] != '1') return;

    grid[r][c] = '0';

    dfs(grid, r + 1, c);
    dfs(grid, r - 1, c);
    dfs(grid, r, c + 1);
    dfs(grid, r, c - 1);
}

int numIslands(vector<vector<char>>& grid) 
{
    int count = 0;

    for (int r = 0; r < grid.size(); r++)
        for (int c = 0; c < grid[0].size(); c++)
            if (grid[r][c] == '1') 
            {
                count++;
                dfs(grid, r, c);
            }

    return count;
}
```
__Time:O(R*C) & Space:O(R*C)__ (recursion stack in worst case)

__Mistakes__ Forgot to mark visited cells, causing infinite recursion, or forgot boundary checks before accessing `grid[r][c]`

---

# Extra Problems:-  

## [Flood Fill](https://leetcode.com/problems/flood-fill/)

__Pattern__ CONNECTED COMPONENTS (DFS) 
__Algorithm__ Same DFS idea as Number of Islands, but instead of marking visited, replace the color, and match by `oldColor` instead of `'1'`

---
