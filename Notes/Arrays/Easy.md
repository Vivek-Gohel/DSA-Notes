## [Highest Occurring Element in an Array](https://takeuforward.org/practice/dsa/highest-occurring-element-in-an-array)

__Bruteforce__ For each element in the array, count how many times it appears by comparing it with every other element. Keep track of the element with the highest frequency, and if multiple elements have the same frequency, choose the smallest one. Finally, return the element with the highest frequency.

__Time:O(N^2) & Space:O(1)__ 

__Dry Run__
![](images/countFreq1.png)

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

__Optimal [Hashing]__ Use an unordered map to store the frequency of each element while traversing the array. For every element, increase its frequency and update the answer if it has a higher frequency or if it has the same frequency but a smaller value. Finally, return the element with the highest frequency.

__Time:O(N) & Space:O(N)__ 

__Dry Run__
![](images/hashingCountFreq.png)

```cpp
int solve(vector<int>& arr) {

    unordered_map<int, int> frequency;
    int answer = arr[0];
    int maxFrequency = 0;

    for (int value : arr) 
    {
        int currentFrequency = ++frequency[value];

        if (currentFrequency > maxFrequency || (currentFrequency == maxFrequency && value < answer)) 
        {
            maxFrequency = currentFrequency;
            answer = value;
        }
    }

    return answer;
}
```

---

## [Second Highest Occurring Element in an Array](https://takeuforward.org/practice/dsa/second-highest-occurring-element)

__Bruteforce__ For every element, use a nested loop to count its total occurrences in the array. If its frequency is greater than the current highest frequency, move the previous highest-frequency element to second place and update the highest-frequency element. Otherwise, if its frequency is smaller than the highest frequency but greater than the second-highest frequency, update the second-highest element. If two elements have the same frequency, choose the smaller element. Finally, return the element with the second-highest frequency.

__Time:O(N^2) & Space:O(1)__ 

__Dry Run__
![](countFreq3.png)

```cpp
int solve(vector<int>& arr) 
{
    int firstHighestFrequency = 0;
    int secondHighestFrequency = 0;
    int firstHighestElement = -1;
    int secondHighestElement = -1;

    for (int i = 0; i < arr.size(); i++)
    {
        int currentFrequency = 0;

        for (int j = 0; j < arr.size(); j++)
        {
            if (arr[j] == arr[i])
                currentFrequency++;
        }

        int currentElement = arr[i];

        if(currentFrequency > firstHighestFrequency)
        {
            secondHighestFrequency = firstHighestFrequency;
            secondHighestElement = firstHighestElement;
            firstHighestFrequency = currentFrequency;
            firstHighestElement = currentElement;
        }

        else if(currentFrequency == firstHighestFrequency && currentElement < firstHighestElement)
            firstHighestElement = currentElement;

        if(currentFrequency < firstHighestFrequency && currentFrequency > secondHighestFrequency)
        {
            secondHighestFrequency = currentFrequency;
            secondHighestElement = currentElement;
        }

        else if(currentFrequency == secondHighestFrequency && currentElement < secondHighestElement)
            secondHighestElement = currentElement;
    }
    return secondHighestElement;
}

```

__Optimal [Hashing]__ First, use an unordered map to count the frequency of each element in the array. Traverse the map and maintain the elements with the highest and second-highest frequencies along with their frequency counts. If a higher frequency is found, move the previous highest element to the second-highest position. If frequencies are equal, choose the smaller element. Apply the same smaller-element rule when updating the second-highest element. Finally, return the second-highest frequency element.

__Time:O(N) & Space:O(N)__ 

__Dry Run__
![](hashingCountFreq2.png)

```cpp
int solve(vector<int>& arr) 
{
    int firstHighestFrequency = 0;
    int secondHighestFrequency = 0;
    int firstHighestElement = -1;
    int secondHighestElement = -1;

    unordered_map<int, int> frequency;
    for (int value : arr) 
    {
        frequency[value]++;
    }

    for (auto entry : frequency) 
    {
        int currentElement = entry.first;
        int currentFrequency = entry.second;

        if(currentFrequency > firstHighestFrequency)
        {
            secondHighestFrequency = firstHighestFrequency;
            secondHighestElement = firstHighestElement;
            firstHighestFrequency = currentFrequency;
            firstHighestElement = currentElement;
        }

        else if(currentFrequency == firstHighestFrequency && currentElement < firstHighestElement)
            firstHighestElement = currentElement;

        if(currentFrequency < firstHighestFrequency && currentFrequency > secondHighestFrequency)
        {
            secondHighestFrequency = currentFrequency;
            secondHighestElement = currentElement;
        }

        else if(currentFrequency == secondHighestFrequency && currentElement < secondHighestElement)
            secondHighestElement = currentElement;
    }

    return secondHighestElement;
}
```

---

## [Max Consecutive Ones](https://leetcode.com/problems/max-consecutive-ones/)

__Bruteforce__ **Nested Loops:** Initialize maxCnt to 0 to store the maximum consecutive ones found. Use an outer loop to start checking from every index in the array when resetting currentCnt to 0 each time. From that starting index, use an inner loop to count consecutive 1s until a 0 is encountered, then stop checking that sequence. Update maxCnt if the current count is greater than the previous maximum. Finally, return maxCnt.

__Time:O(N^2) & Space:O(1)__

__Optimal [Array Traversal]__ **CONSECUTIVE COUNTING** Initialize currentCount and maxCount to 0. Traverse the array and increment currentCount whenever the current element is 1, updating maxCount with the maximum of both counts. If the current element is not 1, reset currentCount to 0 because the consecutive sequence is broken. Finally, return maxCount.

__Time:O(N) & Space:O(1)__

```cpp
class Solution {
public:
    int findMaxConsecutiveOnes(vector<int>& nums) {
        
        int currentCount = 0;
        int maxCount = 0;
        for (int num : nums) 
        {
            if (num == 1) 
            {
                currentCount++;
                maxCount = max(maxCount, currentCount);
            }

            else 
                currentCount = 0;
        }
 
        return maxCount;
    }
};
```

---

## [Rotate Array](https://leetcode.com/problems/rotate-array/description/)

__Bruteforce__ First, calculate k % n to handle cases where k is greater than the array size. Create a temporary vector and copy the last k elements of the original array into it. Then, copy the remaining first n-k elements after them. Finally, copy all elements from the temporary vector back into the original array to complete the right rotation

__Time:O(N) & Space:O(N)__

```cpp
class Solution {
public:
    void rotate(vector<int>& nums, int k) {

        int n = nums.size();

        /*
        k = k % n removes unnecessary full rotations because rotating an array n times brings it back to its original position. If n = 5 and k = 7, then k % n = 2. So, rotating 7 times is the same as rotating 2 times.
        */
        k = k % n;

        vector<int> rotated;

        for(int i = n-k; i < n; i++)
            rotated.emplace_back(nums[i]);

        for(int i = 0; i < n-k; i++)
            rotated.emplace_back(nums[i]);

        for(int i = 0; i < n; i++)
            nums[i] = rotated[i];
    }
};
```

__Optimal [Array Reversal]__ **REVERSAL ALGORITHM – IN-PLACE ROTATION** First, calculate k % n to handle cases where k is greater than the array size. Find the split position using n - k. Reverse the first n-k elements, then reverse the last k elements. Finally, reverse the entire array to get the right-rotated result without using an extra array.

__Time:O(N) & Space:O(1)__

```cpp
class Solution {
public:
    void rotate(vector<int>& nums, int k) {
        k = k % n;
        int n = nums.size();
        int split = n - k;
        reverse(nums.begin(), nums.begin() + split);
        reverse(nums.begin() + split, nums.end());
        reverse(nums.begin(), nums.end());
    }
};
```

---

## [Move Zeroes](https://leetcode.com/problems/move-zeroes/description/)

__Bruteforce__ Create a temporary vector and traverse the original array, storing only the non-zero elements in it while maintaining their original order. Then, append zeros to the temporary vector until its size matches the original array. Finally, copy all elements from the temporary vector back into the original array.

__Time:O(N) & Space:O(N)__

__Optimal [Two Pointers]__ **Same Direction** Initialize both slow and fast pointers at index 0. Move fast through the array and whenever a non-zero element is found, place it at the slow position and increment slow. This moves all non-zero elements to the beginning while maintaining their original order. After the traversal, fill all remaining positions from slow to the end with 0.

__Time:O(N) & Space:O(1)__

```cpp
class Solution {
public:
    void moveZeroes(vector<int>& nums) {
        
        int slow = 0;
        int fast = 0;

        while(fast < nums.size())
        {
            if(nums[fast] != 0)
                nums[slow++] = nums[fast];

            fast++;
        }

        while(slow < nums.size())
            nums[slow++] = 0;
    }
};
```

---

## [Remove Duplicates from Sorted Array](https://leetcode.com/problems/remove-duplicates-from-sorted-array/description/)

__Bruteforce__ Create a temporary vector to store unique elements. Traverse the sorted array and add an element only if the temporary vector is empty or the current element is different from its last element. Since the array is sorted, duplicates appear next to each other, so checking temp.back() is enough. Finally, copy the unique elements back into the original array and return the size of the temporary vector.

__Time:O(N) & Space:O(N)__

```cpp
class Solution {
public:
    int removeDuplicates(vector<int>& nums) {

        vector<int> temp;

        for(int num : nums)
        {
            if(temp.empty() || num != temp.back())
                temp.push_back(num);
        }

        for(int i = 0; i < temp.size(); i++)
            nums[i] = temp[i];

        return temp.size();
    }
};
```

__Optimal [Two Pointers]__ **Same Direction** Initialize slow at index 0 to track the position of the last unique element and fast at index 1 to check the remaining elements. Since the array is sorted, duplicates will be next to each other. Whenever nums[fast] is different from nums[slow], increment slow and place the new unique element at that position. Continue until fast reaches the end, then return slow + 1 as the number of unique elements. 

__Time:O(N) & Space:O(1)__

```cpp
class Solution {
public:
    int removeDuplicates(vector<int>& nums) {
        
        int slow = 0;
        int fast = 1;

        while(fast < nums.size())
        {
            if(nums[fast] != nums[slow])
                nums[++slow] = nums[fast];

            fast++;
        }

        return slow+1;
    }
};
```

---

## []()

---

## []()

---

## []()

---

## [Lower Bound](https://takeuforward.org/practice/dsa/lower-bound-)

__Bruteforce__ **Nested Loops:** Start from index 0 and check each element one by one. If the current element is greater than or equal to X, return that index immediately because it is the first valid lower bound position. If no such element is found after scanning the whole array, return the length of the array.

__Time:O(N) & Space:O(1)__

__Optimal [Binary Search]__ Find the middle index using mid = low + (high - low) / 2 so the middle position is calculated safely. If arr[mid] >= X, store mid in answer because it is a valid lower bound candidate, then move left to check whether an even smaller valid value exists. If arr[mid] < X, move right because the lower bound cannot lie at mid or anywhere before it. Continue until low becomes greater than high. Return answer.

__Time:O(log N) & Space:O(1)__

```cpp
class Solution {
public:

    int lowerBound(vector<int>& arr, int x) {

        int low = 0;
        int high = (int)arr.size() - 1;
        int answer = (int)arr.size();

        while (low <= high) 
        {
            int mid = low + (high - low) / 2;
            
            if (arr[mid] >= x) 
            {
                answer = mid;
                high = mid - 1;
            } 
            
            else 
                low = mid + 1;
            
        }

        return answer;
    }
};
```