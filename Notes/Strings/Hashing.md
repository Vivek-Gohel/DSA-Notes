# TWO HASH MAPS

## [Isomorphic Strings](https://leetcode.com/problems/isomorphic-strings/description/)

__Optimal Algorithm__ First, check whether both strings have the same length. Use two hash maps to remember which character in one string is paired with which character in the other string. Traverse both strings together and check whether each character is already mapped to a different character. If either mapping conflicts, return false. Otherwise, store the character pair in both maps to ensure that each character has a unique matching character. If all pairs are consistent, return true.

__Time:O(N) & Space:O(1)__ 

```cpp
class Solution {
public:
    bool isIsomorphic(string s, string t) {

        if(s.size() != t.size())
            return false;

        int n = s.size();
        unordered_map<char,char> sMap;
        unordered_map<char,char> tMap;

        for(int i = 0 ; i < n ; i++)
        {
            char sChar = s[i];
            char tChar = t[i];

            if(sMap.count(sChar) == 1 && sMap[sChar] != tChar)
                return false;

            if(tMap.count(tChar) == 1 && tMap[tChar] != sChar)
                return false;
            
            sMap[sChar] = t[i];
            tMap[tChar] = s[i]; 
        }
        return true;
    }
};
```


