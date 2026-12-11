## [Valid Anagram](https://leetcode.com/problems/valid-anagram/description/)

__Bruteforce__ First, check whether both strings have the same length; otherwise, return false. Sort both strings so that all characters appear in the same order. If the sorted strings are equal, both strings contain exactly the same characters with the same frequencies, so return true; otherwise, return false.

__Time:O(N log N) & Space:O(1)__ 

__Optimal [Frequency Count]__ First, check whether both strings have the same length; otherwise, return false. Create a frequency array of size 26 to count the occurrences of each lowercase letter in the first string. Then, traverse the second string and decrease the frequency of each character in the same array. Finally, check whether all 26 positions contain zero. If they do, both strings have the same characters with the same frequencies, so return true; otherwise, return false.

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

---

## [Sort Characters By Frequency](https://leetcode.com/problems/sort-characters-by-frequency/description/)

__Better [Hashing + Maxheap]__ First, use an unordered map to count the frequency of each character in the string. Insert each character and its frequency into a max heap, where the character with the highest frequency stays at the top. Then, repeatedly extract the character with the highest frequency and append it to the answer string as many times as its frequency. Continue until the heap is empty and return the sorted string.

__Time:O(N + k log k) & Space:O(N + k)__ 

```cpp
class Solution {
public:
    string frequencySort(string s) {

        unordered_map<char, int> mp;
        for (char c : s) 
            mp[c]++;

        priority_queue<pair<int, char>> pq;
        for (auto p : mp) 
            pq.push({p.second, p.first});
        

        string ans;
        while (!pq.empty()) 
        {
            int count = pq.top().first;
            char ch = pq.top().second;
            pq.pop();

            while(count--) 
                ans += ch;
        }

        return ans;
    }
};
```

__Optimal [Hashing]__ **BUCKET SORT** Use an unordered map to count the frequency of each character in the string. Create a bucket array of size n + 1, where each index represents a frequency. Place each character into the bucket corresponding to its frequency. Then, traverse the buckets from the highest frequency (n) down to 1 and append each character the required number of times to the answer string. Finally, return the sorted string.

__Time:O(N) & Space:O(N)__ 

```cpp
class Solution {
public:
    string frequencySort(string s) {
        
        int n = s.size();

        unordered_map<char, int> freq;
        for (char c : s) 
            freq[c]++;

        vector<vector<char>> box(n + 1);
        for (auto p : freq) 
        {
            char ch = p.first;
            int count = p.second;
            box[count].push_back(ch);
        }

        string ans = "";
        for (int count = n; count >= 1; count--) 
        {
            for (char ch : box[count]) 
                ans.append(count, ch);
        }
        
        return ans;
    }
};
```

---

## [Largest Odd Number in String](https://leetcode.com/problems/largest-odd-number-in-string/)

__Optimal [Greedy + Traversal]__ First, check the last digit of the given number string. If it is odd, return the entire string because the number is already odd. Otherwise, traverse the string from right to left to find the first odd digit. Once found, return the substring from the beginning up to that digit, excluding all digits after it. If no odd digit is found, return an empty string because no odd number can be formed.

__Time:O(N) & Space:O(N)__ 

```cpp
class Solution {
public:
    string largestOddNumber(string nums) {
        
        int n = nums.size();

        if(
            nums[n-1] == '1' || nums[n-1] == '3' ||
            nums[n-1] == '5' || nums[n-1] == '7' ||
            nums[n-1] == '9'
        )
        {
            return nums;
        }

        else 
        {
            for(int i=n-2; i >= 0; i--)
            {
                if(
                    nums[i] == '1' || nums[i] == '3' ||
                    nums[i] == '5' || nums[i] == '7' ||
                    nums[i] == '9'
                )
                {
                    return (nums.substr(0,i+1));
                }
            }
        } 

        return "";  
    }
};
```

---

## [Isomorphic Strings](https://leetcode.com/problems/isomorphic-strings/description/)

__Optimal [Hashing]__ First, check whether both strings have the same length. Use two hash maps to remember which character in one string is paired with which character in the other string. Traverse both strings together and check whether each character is already mapped to a different character. If either mapping conflicts, return false. Otherwise, store the character pair in both maps to ensure that each character has a unique matching character. If all pairs are consistent, return true.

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

---

## [Longest Common Prefix](https://leetcode.com/problems/longest-common-prefix/)

__Optimal [Prefix + String Comparison]__ Start by assuming the first string is the longest common prefix. Compare it with each subsequent string character by character until a mismatch or the end of either string is reached. Update the answer to contain only the matching prefix using substr(). Repeat this process for all strings and finally return the remaining common prefix.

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

## [Rotate String](https://leetcode.com/problems/rotate-string/description/)

__Brute__ First, check whether both strings have the same length; otherwise, return false. Traverse the string and consider every possible rotation by splitting it into two parts: a suffix starting after the current index and a prefix ending at the current index. Join the suffix and prefix in reverse order to create a rotated string, then compare it with goal. If any rotation matches, return true; otherwise, return false after checking all rotations.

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

__Optimal [String Matching]__ First, check whether both strings have the same length; otherwise, return false. Concatenate the original string with itself to create a doubled string containing all possible rotations of the original string. Use find() to check whether goal exists inside the doubled string. If it is found, return true; otherwise, return false.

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

---

# OPPOSITE ENDS

## [Valid Palindrome](https://leetcode.com/problems/valid-palindrome/description/)

__Bruteforce__ Create a new string by traversing the original string and keeping only alphanumeric characters, converting all uppercase letters to lowercase. Create another string by copying the cleaned string and reversing it. Finally, compare both strings; if they are equal, return true because the original string is a palindrome, otherwise return false.

__Time:O(N) & Space:O(N)__ 

__Better__ First, create a new string by traversing the original string, keeping only alphanumeric characters and converting uppercase letters to lowercase. Then, initialize two pointers at the beginning and end of the cleaned string and compare the characters at both positions. If any characters do not match, return false; otherwise, move both pointers towards the center until they meet or cross. If all characters match, return true

__Time:O(N) & Space:O(N)__ 

__Optimal [Two Pointers]__ **Opposite Ends** Use two pointers, one starting from the beginning and the other from the end of the string. Move both pointers inward, skipping any characters that are not letters or digits, and convert uppercase letters to lowercase before comparing them. If the characters do not match, return false; otherwise, continue moving both pointers towards the center. If all characters match, return true, meaning the string is a palindrome.

__Time:O(N) & Space:O(1)__ 

```cpp
class Solution {
public:
    bool isAlphaNumeric(char c)
    {
       return (ch >= 'a' && ch <= 'z') ||
              (ch >= 'A' && ch <= 'Z') ||
              (ch >= '0' && ch <= '9');
    }

    char toLowerChar(char c)
    {
        if(c >= 'A' && c <= 'Z') 
            return (c+32);
        
        else
            return c;
    }

    bool isPalindrome(string s) {
        int left = 0;
        int right = s.size() - 1;

        while(left<right)
        {
            while(left < right && !isAlphaNumeric(s[left]))
                left++;

            while(left < right && !isAlphaNumeric(s[right]))
                right--;

            if(toLowerChar(s[left]) != toLowerChar(s[right]))
                return 0;

            left++;
            right--;
        }

        return 1;
    }
};
```






