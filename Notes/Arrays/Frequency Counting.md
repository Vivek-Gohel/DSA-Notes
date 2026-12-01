# SAME DIRECTION
> Two pointers start at the same position and move in the same direction

## [Highest Frequency Element - Given an array of integers, return the value that occurs the maximum number of times. If multiple values occur for the same number of times, return the smallest among them]()

__Algorithm 1__ For each element in the array, count how many times it appears by comparing it with every other element. Keep track of the element with the highest frequency, and if multiple elements have the same frequency, choose the smallest one. Finally, return the element with the highest frequency.

__Dry Run__
![](countFreq1.png)

```cpp
int solve(int *arr, int n)
{
    int maxFreq = 0;
    int ans = arr[0];

    for (int i=0; i < n ; i++)
    {
        int currentFreq = 0;

        for(int j=0; j < n ; j++)
        {
            if(arr[j] == arr[i])
                currentFreq++;
        }

        if(currentFreq > maxFreq || (currentFreq == maxFreq && arr[i] < ans))
        {            
            ans = arr[i];            
            maxFreq = currentFreq;
        }

    }

    return ans;
}
```
__Time:O(N) & Space:O(1)__ 

__Mistakes__ Started `fast` from `0` instead of `1` 

---

# OPPOSITE ENDS
> Two pointers start from opposite ends and move toward the center, narrowing the search space

## [Two Sum](https://leetcode.com/problems/two-sum/description/)

__Algorithm__ Store each array element along with its original index, then sort the elements based on their values. Use two pointers at the beginning and end of the sorted array to find a pair whose sum equals the target. If the sum is smaller, move the left pointer forward; if larger, move the right pointer backward. When the target sum is found, return the original indices of both elements.

```cpp
vector<int> twoSum(vector<int>& nums, int target)
{
    int n = nums.size();
    
    vector<pair<int, int>> numsWithIndex;
    for (int i = 0; i < n; i++)
    {
        numsWithIndex.push_back({nums[i], i});
    }
    
    sort(numsWithIndex.begin(), numsWithIndex.end());
    
    int left = 0, right = n - 1;
    
    while (left < right) 
    {
        int sum = numsWithIndex[left].first + numsWithIndex[right].first;
        
        if (sum == target) 
	        return {numsWithIndex[left].second, numsWithIndex[right].second}; // Returns original indices
        else if (sum < target) 
            left++;
        else 
           right--;
    }
    
    return {-1, -1};  // No pair found  
}
```
__Time:O(N Log N) & Space:O(N)__ 

__Mistakes__ Forgot to preserve the original indices before sorting or used `left <= right` instead of `left < right`

---

# Extra Problems:-  

## [Remove Duplicates from Sorted Array](https://leetcode.com/problems/remove-duplicates-from-sorted-array/)

__Pattern__ SAME DIRECTION 
__Algorithm__ Condition changes from "unique" to `nums[i] != val`

---

## [Remove Duplicates from Sorted Array](https://leetcode.com/problems/remove-duplicates-from-sorted-array/)

__Pattern__ SAME DIRECTION 
__Algorithm__ Condition changes from "unique" to `nums[i] != val`

---