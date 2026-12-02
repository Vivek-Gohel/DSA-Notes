## [Selection Sort]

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

## [Insertion Sort]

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

## [Bubble Sort]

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