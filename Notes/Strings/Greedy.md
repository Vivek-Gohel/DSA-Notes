# GREEDY + RIGHT-TO-LEFT TRAVERSAL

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


