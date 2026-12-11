## Selection Sort

__Algorithm__ Traverse the array and find the smallest element in the unsorted portion. Swap it with the first element of the unsorted portion to place it in its correct position. Repeat this process until the entire array is sorted.

__Dry Run__
![](selection.png)

```cpp
class Solution {
public:
    vector<int> selectionSort(vector<int>& nums) {
        int n = nums.size();

        for(int i = 0; i < n-1; i++)
        {
            int min = i;

            for(int j = i; j < n; j++)
            {
                if(nums[j] < nums[min])
                    min = j;
            }

            swap(nums[i], nums[min]);
        }

        return nums;
    }
};
```
__Time:O(N^2) & Space:O(1)__ 

---

## Insertion Sort

__Algorithm__ Traverse the array from left to right, assuming the previous portion is already sorted. Compare the current element with the elements before it and swap it backwards until it reaches its correct position. Repeat this process until the entire array is sorted.


__Dry Run__
![](insertion.png)

```cpp
class Solution {
public:
    vector<int> insertionSort(vector<int>& nums)     
    {
        int n = nums.size();
        
        for(int i = 0; i < n; i++)
        {   
            int j = i;
            while (j>0 && nums[j-1] > nums[j])
            {
                swap(nums[j-1],nums[j]); 
                j--;
            }
        }

        return nums;
    }
};
```
__Time:O(N^2) & Space:O(1)__ 

---

## Bubble Sort

__Algorithm__ Traverse the array repeatedly and compare each pair of adjacent elements. If the current element is greater than the next element, swap them so that the larger element moves towards the end. Repeat this process until the entire array is sorted.

__Dry Run__
![](bubble.png)

```cpp
class Solution {
public:
    vector<int> bubbleSort(vector<int>& nums) 
    {
        int n = nums.size();

        for(int i = n-1; i >= 0; i--)
        {
            for(int j = 0; j < i; j++)
            {
                if(nums[j] > nums[j+1])
                    {
                        swap(nums[j+1],nums[j]);
                    }
            }
        }

        return nums;
    }
};
```
__Time:O(N^2) & Space:O(1)__ 

---

## Merge Sort

__Algorithm__ Find the middle of the array and recursively divide it into two halves until each half contains only one element. Then merge the two halves by comparing the elements from both halves and placing the smaller element first in a temporary array. If any elements remain in either half, add them to the temporary array. Finally, copy the merged elements back into their original positions in the array and repeat this process until the entire array is sorted.

__Dry Run__
![](merge.png)

```cpp
class Solution {
public:

    void merge(vector<int> &nums, int low, int mid, int high)
    {
        vector<int>temp;
        int left = low;
        int right = mid+1;

        while(left <= mid && right <= high)
        {
            if(nums[left] < nums[right])
            {
                temp.emplace_back(nums[left]);
                left++;
            }
            else
            {
                temp.emplace_back(nums[right]);
                right++;
            }
        }

        while(left<=mid)
        {
            temp.emplace_back(nums[left]);
            left++;
        }

        while(right<=high)
        {
            temp.emplace_back(nums[right]);
            right++;
        }

        for(int i = low; i <= high; i++)
            nums[i] = temp[i-low]; 
    }

    void mergeSortArray(vector<int> &nums,int low,int high)
    {
        if(low == high) return;
        int mid = (low+high) / 2;
        mergeSortArray(nums,low,mid);
        mergeSortArray(nums,mid+1,high);
        merge(nums,low,mid,high);
    }

    vector<int> mergeSort(vector<int>& nums) {
        mergeSortArray(nums,0,nums.size()-1);
        return nums;
    }
};
```
__Time:O(N Log N) & Space:O(N)__ 

---

## Quick Sort

__Algorithm__ Choose the first element as the pivot and use two pointers, one starting from the left and the other from the right. Move the left pointer until an element greater than the pivot is found, and move the right pointer until an element smaller than or equal to the pivot is found. If the pointers have not crossed, swap those elements; once they cross, swap the pivot with the element at the right pointer to place it in its correct sorted position. Finally, recursively apply the same process to the left and right subarrays until the entire array is sorted.

__Dry Run__
![](quick.png)

```cpp
class Solution {
public:
    int partion(vector<int>& nums, int low, int high)
    {
        int pivot = nums[low];
        int i=low;
        int j=high;
        while(i<j)
        {
            while(nums[i] <= pivot && i < high)
                i++;

            while(nums[j] > pivot && j > low)
                j--;

            if(i<j)
                swap(nums[i],nums[j]);
        }
        swap(nums[low],nums[j]);
        return j;
    }


    void quickSortArray(vector<int>& nums, int low, int high)
    {
        if(low<high)
        {
            int pivotIndex = partion(nums,low,high);
            quickSortArray(nums,low,pivotIndex-1);
            quickSortArray(nums,pivotIndex+1, high);
        }
    }

    vector<int> quickSort(vector<int>& nums) {
        quickSortArray(nums,0,nums.size()-1);
        return nums;
    }
};
```
__Time:O(N Log N) & Space:O(1)__ 

