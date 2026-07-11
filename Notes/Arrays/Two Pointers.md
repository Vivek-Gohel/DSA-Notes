# SAME DIRECTION
> Two pointers start at the same position and move in the same direction

## [Remove Duplicates from Sorted Array](https://leetcode.com/problems/remove-duplicates-from-sorted-array/)

__Observation__ Since the array is sorted, all duplicates are consecutive

__Algorithm__ Since duplicates are adjacent, we only need to compare the current element with the last unique element. Keep a `slow` pointer at the position of the last unique element which is index `0` and a `fast` pointer to scan the remaining array starting from index `1`. For every element, if `nums[fast]` is different from `nums[slow]`, it means we have found a new unique element. Move `slow` one step forward and overwrite `nums[slow]` with `nums[fast]` so that all unique elements remain grouped at the beginning of the array. Continue this process until the entire array is scanned. At the end, indices `0` to `slow` contain all the unique elements, so the number of unique elements is `slow + 1`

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

__Mistakes__ Forgot that the array must be sorted or started `fast` from `0` instead of `1` 

---

# OPPOSITE ENDS
> Two pointers start from opposite ends and move toward the center, narrowing the search space

## [Two Sum](https://leetcode.com/problems/two-sum/description/)

__Observation__ After sorting the array, sum of left and right pointer, if the current sum is smaller than the target, only moving the left pointer can increase the sum. If the current sum is larger than the target, only moving the right pointer can decrease the sum

__Algorithm__ Since sorting changes the original indices, first store every number along with its original index in a vector of pairs `{value, index}`. Sort this vector by value. Place one pointer `left` at the beginning and another `right` at the end. While `left < right`, calculate the sum of the two values. If the sum equals the target, return their original indices. If the sum is smaller than the target, move `left` one step forward to increase the sum. Otherwise, move `right` one step backward to decrease the sum. If no pair is found after the loop, return `{-1, -1}`

```cpp
vector<int> twoSum(vector<int>& nums, int target)
{
    int n = nums.size();
    
    // As we have to return the indices of the two numbers. After sorting original index will be changed so performing directly on it we could lost track of original indices and its values, so we are created another vector of pairs to store the original value and its original index and than sort it based on values and perform all operation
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