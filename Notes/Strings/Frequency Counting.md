# OPPOSITE ENDS

## [Valid Anagram](https://leetcode.com/problems/valid-anagram/description/)

__Brute Algorithm__ First, check whether both strings have the same length; otherwise, return false. Sort both strings so that all characters appear in the same order. If the sorted strings are equal, both strings contain exactly the same characters with the same frequencies, so return true; otherwise, return false.

__Time:O(N log N) & Space:O(1)__ 

__Optimal Algorithm__ First, check whether both strings have the same length; otherwise, return false. Create a frequency array of size 26 to count the occurrences of each lowercase letter in the first string. Then, traverse the second string and decrease the frequency of each character in the same array. Finally, check whether all 26 positions contain zero. If they do, both strings have the same characters with the same frequencies, so return true; otherwise, return false.

__Time:O(N) & Space:O(1)__ 

```cpp
class Solution {
public:
    bool isAnagram(string s, string t) {

    if(s.size() != t.size())
        return false;

    int n = s.size();
    vector<int>v(26);

        for(int i = 0 ; i < n ; i++)
        {
            char c = s[i];
            int charPos = c - 'a';
            v[charPos]++;
        }

        for(int i = 0 ; i < n ; i++)
        {
            char c = t[i];
            int charPos = c - 'a';
            v[charPos]--;
        }

        for(int i = 0 ; i < 26 ; i++)
        {
            if(v[i] != 0)
                return false;
        }

        return true;
    }
};
```


