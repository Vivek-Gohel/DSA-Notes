# OPPOSITE ENDS

## [Valid Palindrome](https://leetcode.com/problems/valid-palindrome/description/)

__Brute Algorithm__ Create a new string by traversing the original string and keeping only alphanumeric characters, converting all uppercase letters to lowercase. Create another string by copying the cleaned string and reversing it. Finally, compare both strings; if they are equal, return true because the original string is a palindrome, otherwise return false.

__Time:O(N) & Space:O(N)__ 

__Better Algorithm__ First, create a new string by traversing the original string, keeping only alphanumeric characters and converting uppercase letters to lowercase. Then, initialize two pointers at the beginning and end of the cleaned string and compare the characters at both positions. If any characters do not match, return false; otherwise, move both pointers towards the center until they meet or cross. If all characters match, return true

__Time:O(N) & Space:O(N)__ 

__Optimal Algorithm__ Use two pointers, one starting from the beginning and the other from the end of the string. Move both pointers inward, skipping any characters that are not letters or digits, and convert uppercase letters to lowercase before comparing them. If the characters do not match, return false; otherwise, continue moving both pointers towards the center. If all characters match, return true, meaning the string is a palindrome.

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


