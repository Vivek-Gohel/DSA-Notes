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

---

# STRING MATCHING

## [Rotate String](https://leetcode.com/problems/rotate-string/description/)

__Brute Algorithm__ First, check whether both strings have the same length; otherwise, return false. Traverse the string and consider every possible rotation by splitting it into two parts: a suffix starting after the current index and a prefix ending at the current index. Join the suffix and prefix in reverse order to create a rotated string, then compare it with goal. If any rotation matches, return true; otherwise, return false after checking all rotations.

__Time:O(N^2) & Space:O(N)__ 

```cpp
class Solution {
public:
    bool rotateString(string s, string goal) {

        if (s.size() != goal.size())
            return false;

        int length = s.size();

        for (int i = 0; i < length; i++)
        {
            string suffix = s.substr(i + 1, length);
            string prefix = s.substr(0, i + 1);

            string rotatedString = suffix + prefix;

            if (rotatedString == goal)
                return true;
        }
        return false;
    }
};
```

__Optimal Algorithm__ First, check whether both strings have the same length; otherwise, return false. Concatenate the original string with itself to create a doubled string containing all possible rotations of the original string. Use find() to check whether goal exists inside the doubled string. If it is found, return true; otherwise, return false.

__Time:O(N) & Space:O(N)__ 

```cpp
class Solution {
public:
    bool rotateString(string s, string goal) {
            
        if (s.size() != goal.size()) 
            return false;
         
        string doubled = s + s;

        if(doubled.find(goal) != string::npos)
            return true;

        else
            return false;
    }
};
```



