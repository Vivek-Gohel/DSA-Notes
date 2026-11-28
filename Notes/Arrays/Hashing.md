# HASHING
> Two pointers start at the same position and move in the same direction

## [Remove Duplicates from Sorted Array](https://leetcode.com/problems/remove-duplicates-from-sorted-array/)

__Observation__ Array is sorted so all duplicates are adjacent

__Algorithm__ We will compare the current element with the last unique element. Keep a `slow` pointer at the position of the last unique element which is index `0` and a `fast` pointer to scan the remaining array starting from index `1`. For every element, if `nums[fast]` is different from `nums[slow]`, it means we have found a new unique element. Move `slow` one step forward and overwrite `nums[slow]` with `nums[fast]` so that all unique elements remain grouped at the beginning of the array. Continue this process until the entire array is scanned. At the end, indices `0` to `slow` contain all the unique elements, so the number of unique elements is `slow + 1`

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

