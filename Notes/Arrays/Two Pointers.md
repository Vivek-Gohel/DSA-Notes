# SAME DIRECTION
> Two pointers start at the same position and move in the same direction

## [Remove Duplicates from Sorted Array](https://leetcode.com/problems/remove-duplicates-from-sorted-array/)

__Algorithm__ Use two pointers where the slow pointer tracks the position of the last unique element and the fast pointer scans the array. Whenever the fast pointer finds a new element different from the slow pointer, move the slow pointer forward and place the new element at that position. Finally, return `slow + 1` as the count of unique elements.

__Dry Run__
![](two-pointers-dryrun.png)


```cpp
int removeDuplicates(vector<int>& nums) 
{
    int slow = 0;

    for (int fast = 1; fast < nums.size(); fast++) 
    {
        if (nums[fast] != nums[slow]) {
            slow++;
            nums[slow] = nums[fast];       
        }
    }

    return slow + 1;
}
```
__Time:O(N) & Space:O(1)__ 

__Mistakes__ Started `fast` from `0` instead of `1` 

## [Highest Occurring Element in an Array](https://takeuforward.org/practice/dsa/highest-occurring-element-in-an-array)

__Algorithm__ First, sort the array so that all duplicate elements come together. Traverse the sorted array using two pointers to count the frequency of each group of equal elements. Update the answer whenever a higher frequency is found, and if frequencies are equal, choose the smaller element. Finally, return the element with the highest frequency.

__Dry Run__
![](countFreq2.png)

```cpp
int solve(vector<int>& arr) {
    int n = arr.size();

    sort(arr.begin(), arr.end());

    int maxFreq = 0;
    int ans = arr[0];
    int left = 0;

    while (left < n) {
        int right = left;
        while (right < n && arr[right] == arr[left]) {
            right++;
        }

        int currentFreq = right - left;
        if (currentFreq > maxFreq || (currentFreq == maxFreq && arr[left] < ans)) {
            maxFreq = currentFreq;
            ans = arr[left];
        }

        left = right;
    }

    return ans;
}
```
__Time:O(N Log N) & Space:O(1)__ 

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