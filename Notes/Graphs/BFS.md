# SHORTEST PATH (UNWEIGHTED)
> BFS naturally finds the shortest path in an unweighted graph because it explores nodes in increasing order of distance

## [Rotting Oranges](https://leetcode.com/problems/rotting-oranges/)

__Observation__ All rotten oranges rot their neighbors simultaneously each minute — this is exactly a multi-source BFS, where every initially rotten orange is a starting point at time `0`

__Algorithm__ Push all initially rotten oranges into a queue along with time `0`. Track the count of fresh oranges. While the queue is not empty, pop an orange, check its 4 neighbors — if a neighbor is fresh, rot it, decrement fresh count, and push it into the queue with `time + 1`. Track the maximum time seen. After BFS, if fresh count is `0`, return the max time, otherwise return `-1`

```cpp
int orangesRotting(vector<vector<int>>& grid) 
{
    int rows = grid.size(), cols = grid[0].size();
    queue<pair<int,int>> q;
    int fresh = 0, minutes = 0;

    for (int r = 0; r < rows; r++)
        for (int c = 0; c < cols; c++) 
        {
            if (grid[r][c] == 2) q.push({r, c});
            if (grid[r][c] == 1) fresh++;
        }

    vector<pair<int,int>> dirs = {{0,1},{0,-1},{1,0},{-1,0}};

    while (!q.empty() && fresh > 0) 
    {
        int size = q.size();
        for (int i = 0; i < size; i++) 
        {
            auto [r, c] = q.front(); q.pop();

            for (auto& d : dirs) 
            {
                int nr = r + d.first, nc = c + d.second;
                if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] == 1) 
                {
                    grid[nr][nc] = 2;
                    fresh--;
                    q.push({nr, nc});
                }
            }
        }
        minutes++;
    }

    return fresh == 0 ? minutes : -1;
}
```
__Time:O(R*C) & Space:O(R*C)__ 

__Mistakes__ Forgot it's multi-source BFS and started from only one rotten orange, or incremented `minutes` even when the queue became empty

---

# Extra Problems:-  

## [Flood Fill](https://leetcode.com/problems/flood-fill/)

__Pattern__ CONNECTED COMPONENTS (via BFS variant) 
__Algorithm__ Same multi-neighbor traversal idea, but instead of tracking time, simply mark visited and replace color

---
