# STRING COMPARISON

## [Longest Common Prefix](https://leetcode.com/problems/longest-common-prefix/)

__Optimal Algorithm__ Start by assuming the first string is the longest common prefix. Compare it with each subsequent string character by character until a mismatch or the end of either string is reached. Update the answer to contain only the matching prefix using substr(). Repeat this process for all strings and finally return the remaining common prefix.

__Time:O(N x M) & Space:O(M)__ 

```cpp
class Solution {
public:
    string longestCommonPrefix(vector<string>& strs) {
        
        int n = strs.size();
        string ans = strs[0];
        for(int i=1;i<n;i++)
        {
            int j=0;
            while(j < strs[i].size() && ans[j] == strs[i][j])
            {
                j++;
            }
            ans = strs[i].substr(0,j);
        }
        return ans;
    }
};
```


