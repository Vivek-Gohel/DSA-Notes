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

__Optimal [Two Pointers]__ **SAME DIRECTION** Initialize both slow and fast pointers at index 0. Move fast through the array and whenever a non-zero element is found, place it at the slow position and increment slow. This moves all non-zero elements to the beginning while maintaining their original order. After the traversal, fill all remaining positions from slow to the end with 0.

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

__Optimal [Two Pointers]__ **SAME DIRECTION** Initialize slow at index 0 to track the position of the last unique element and fast at index 1 to check the remaining elements. Since the array is sorted, duplicates will be next to each other. Whenever nums[fast] is different from nums[slow], increment slow and place the new unique element at that position. Continue until fast reaches the end, then return slow + 1 as the number of unique elements. 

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

## [Missing Number](https://leetcode.com/problems/missing-number/description/)

__Bruteforce__ Traverse every possible number from 0 to n using the outer loop. For each candidate number, use the inner loop to search for it in the array and set found to true if it exists. If the inner loop finishes without finding the candidate, return that number because it is the missing element. If no missing number is found, return -1.

__Time:O(N^2) & Space:O(1)__

```cpp
int missingNumber(vector<int>& nums) {

        int n = nums.size();
        for (int candidate = 0; candidate <= n; candidate++) 
        {
            bool found = false;
            for (int value : nums) 
            {
                if (value == candidate) 
                {
                    found = true;
                    break;
                }
            }

            if (!found) 
                return candidate;
        }
        return -1;
    }
};
```

__Better__ **SORTING** First, sort the array in ascending order so that each number should match its corresponding index if no number is missing. Traverse the sorted array and compare each element with its index. If nums[i] != i, return i because that index represents the missing number. If all elements match their indices, return nums.size() because the missing number is the last value in the range.

__Time:O(N log N) & Space:O(1)__

```cpp
class Solution {
public:
    int missingNumber(vector<int>& nums) {
        
        sort(nums.begin(), nums.end());

        for(int i=0; i < nums.size();i++)
        {
            if(nums[i] != i)
                return i;
        }
        return nums.size();
    }
};
```

__Optimal [Hashing]__ **BOOLEAN ARRAY** Create a boolean array of size n + 1, initialized to false, where each index represents a number from 0 to n. Traverse the original array and mark present[value] as true for every number found. Then, traverse the boolean array and return the first index whose value is still false, because that index represents the missing number.

__Time:O(N) & Space:O(N)__

```cpp
class Solution {
public:
    int missingNumber(vector<int>& nums) {
        vector<bool> present(nums.size() + 1, false);
 
        for (int value : nums) 
            present[value] = true;
        
        for (int value = 0; value <= nums.size(); value++) 
        {
            if (!present[value]) 
                return value;
        }
 
        return -1;
    }
};
```

__Optimal [Mathematical]__ **SUM FORMULA** First, calculate the expected sum of all numbers from 0 to n using the formula n * (n + 1) / 2. Then, traverse the array and calculate the sum of all present elements. Subtract the actual sum from the expected sum to get the missing number.

__Time:O(N) & Space:O(1)__

```cpp
class Solution {
public:
    int missingNumber(vector<int>& nums) {

        long long n = nums.size();
        long long expectedSum = n * (n + 1) / 2;
        long long actualSum = 0;

        for (int value : nums) 
            actualSum += value;

        return expectedSum - actualSum;
    }
};
```

__Optimal [Mathematical]__ **BIT MANIPULATION – XOR** Initialize missingNum with n because the numbers range from 0 to n. Traverse the array and XOR each array element and its corresponding index with missingNum. Since XOR of the same number cancels out (a ^ a = 0), all numbers that are present in both the array and the expected range cancel each other. The only value left is the missing number, which is returned.

__Time:O(N) & Space:O(1)__

```cpp
class Solution {
public:
    int missingNumber(vector<int>& nums) {

        int n = nums.size();
        int missingNum = n;

        for (int value = 0; value < n; value++) 
        {
            missingNum ^= nums[value];
            missingNum ^= value;
        }

        return missingNum;
    }
};
```

---

## [Union of 2 Sorted Arrays](https://www.geeksforgeeks.org/problems/union-of-two-sorted-arrays-1587115621/1)

__Bruteforce__ Create an answer vector to store unique elements. Traverse the first array and use find() to check whether each element already exists in the answer vector. If it does not exist, add it. Repeat the same process for the second array to include its unique elements. Finally, sort the answer vector in ascending order and return it.

__Time:O((N+M)^2) & Space:O(1)__

```cpp
class Solution {
  public:
    vector<int> findUnion(vector<int> &a, vector<int> &b) {
        
        int left = 0;
        int right = 0;
        vector<int>ans;
        
        while(left < a.size())
        {
            if (find(ans.begin(), ans.end(), a[left]) == ans.end()) 
                ans.emplace_back(a[left]);
            
            left++;
        }


        while(right < b.size())
        {
            if (find(ans.begin(), ans.end(), b[right]) == ans.end()) 
                ans.emplace_back(b[right]);
            
            right++;
        }
              
        sort(ans.begin(),ans.end());
        
        return ans;
    }
};
```

__Better__ **SET** Create a set to store unique elements from both arrays. Traverse the first array and insert all its elements into the set, then traverse the second array and insert its elements as well. Since a set automatically removes duplicates and stores elements in sorted order, traverse the set and copy its elements into the answer vector. Finally, return the answer vector.

__Time:O((N+M) log(N+M)) & Space:O(N+M)__

```cpp
class Solution {
  public:
    vector<int> findUnion(vector<int> &a, vector<int> &b) {
        
        int left = 0;
        int right = 0;
        set<int>temp;
        vector<int>ans;
        
        while(left < a.size())
            temp.insert(a[left++]);
        
        while(right < b.size())
            temp.insert(b[right++]);
            
        for(auto x:temp)
            ans.emplace_back(x);

        return ans;
    }
};
```

__Optimal [Two Pointers]__ **PARALLEL SCANNING** Since both arrays are already sorted, use two pointers i and j, starting at index 0 of each array. Compare a[i] and b[j]. Add the smaller element to the answer and move its pointer forward. If both elements are equal, add any element only once and move both pointers forward. Before adding any element, check ans.back() to avoid inserting duplicates. After one array finishes, add the remaining elements from the other array using the same duplicate check. Finally, return the answer vector.

__Time:O(N+M) & Space:O(1)__

```cpp
class Solution {
  public:
    vector<int> findUnion(vector<int> &a, vector<int> &b) {
        
        int i = 0;
        int j = 0;
        vector<int>ans;
        
        while(i < a.size() && j < b.size())
        {
            int currentValue = -1;
            
            if(a[i] < b[j])
            {
               currentValue = a[i];
               i++;
            }
            
            else if(b[j] < a[i])
            {
                currentValue = b[j];
                j++;
            }
            
            else
            {
                currentValue = a[i];
                i++;
                j++;
            }
            
            if(ans.empty() || ans.back() != currentValue)
                ans.emplace_back(currentValue);
        }
        
        while(i < a.size())
        {
            if(ans.empty() || ans.back() != a[i])
                ans.emplace_back(a[i]);   
                
            i++;
        }

        while(j < b.size())
        {
            if(ans.empty() || ans.back() != b[j])
                ans.emplace_back(b[j]);    
                
            j++;
        }
        
        return ans;
    }
};
```

---

## [Intersection of Two Sorted Arrays](https://www.geeksforgeeks.org/problems/intersection-of-two-sorted-arrays-with-duplicate-elements/1)

__Optimal [Two Pointers]__ **PARALLEL SCANNING** Since both arrays are sorted, use two pointers i and j, starting at index 0 of each array. Compare a[i] and b[j]. If a[i] is smaller, move i forward because that element cannot match the current element in b. If b[j] is smaller, move j forward for the same reason. If both elements are equal, add the element to the answer only if it is not already present, then move both pointers forward. Continue until either array finishes and return the answer.

__Time:O(N+M) & Space:O(1)__

```cpp
class Solution {
  public:
    vector<int> intersection(vector<int>& a, vector<int>& b) {
        
        int i=0;
        int j=0;
        vector<int>ans;
        
        while( i < a.size() && j < b.size())
        {
            if(a[i] < b[j])
                i++;
            
            else if(b[j] < a[i])
                j++;
            
            else
            {
                if(ans.empty() || ans.back() != a[i])
                    ans.emplace_back(a[i]);
                
                i++;
                j++;
            }
        }
        
        return ans;
    }
};
```

---

## [Majority Element](https://leetcode.com/problems/majority-element/description/)

__Better__ First, use an unordered map to count how many times each element appears in the array. Then, traverse the map and maintain maxFreq to track the highest frequency found so far. Whenever an element has a frequency greater than maxFreq, update maxFreq and store that element in ans. Finally, return ans, which is the element appearing most frequently.

__Time:O(N) & Space:O(N)__

__Optimal [Boyer-Moore Voting Algorithm]__ Initialize candidate and balance to 0. Traverse the array and whenever balance becomes 0, choose the current element as the new candidate. If the current element matches the candidate, increase balance by 1; otherwise, decrease it by 1. This cancels out different elements against each other, allowing the majority element (which appears more than n/2 times) to remain as the final candidate. Finally, return the candidate.

__Time:O(N) & Space:O(1)__

```cpp
class Solution {
public:
    int majorityElement(vector<int>& nums) {
        
        int candidate = 0;
        int balance = 0;

        for(int i=0;i<nums.size();i++)
        {
            if(balance == 0)
                candidate = nums[i];

            if(nums[i] == candidate)
                balance++;
            
            else
                balance--;
        }

        return candidate;
    }
};
```

---

## [Array Leaders](https://www.geeksforgeeks.org/problems/leaders-in-an-array-1587115620/1)

__Optimal [Array Traversal]__ **RIGHT TO LEFT MAXIMUM** Traverse the array from right to left because the last element is always a leader. Maintain maxValue to store the maximum element seen so far from the right. If the current element is greater than or equal to maxValue, add it to the answer because no element on its right is greater than it. Update maxValue after checking each element. Since elements are collected in reverse order, reverse the answer before returning it.

__Time:O(N) & Space:O(1)__

```cpp
class Solution {
  public:
    vector<int> leaders(vector<int>& arr) {
       
      vector<int>ans;
      int maxValue = -1;
      for(int i = arr.size()-1 ; i>=0 ; i--)
      {
          if(arr[i] >= maxValue)
              ans.push_back(arr[i]);

          maxValue = max(arr[i],maxValue);
      }

      reverse(ans.begin(),ans.end());

      return ans;  
    }
};
```

## [Rearrange Array Elements by Sign](https://leetcode.com/problems/rearrange-array-elements-by-sign/description/)

__Bruteforce__ Create two separate vectors to store positive and negative elements. Traverse the original array and place each element into its respective vector based on whether it is positive or negative. Then, use a loop to take one positive element followed by one negative element and add them to the answer vector. Continue until all elements are placed in alternating order, then return the answer.

__Time:O(N) & Space:O(N)__

__Optimal [Two Pointers]__ Create an answer vector of the same size as the original array. Initialize positiveIndex to 0 and negativeIndex to 1 to keep positive elements at even indices and negative elements at odd indices. Traverse the original array and whenever a positive element is found, place it at positiveIndex and move that index forward by 2. For a negative element, place it at negativeIndex and move that index forward by 2. Finally, return the answer vector.

__Time:O(N) & Space:O(1)__

```cpp
class Solution {
public:
    vector<int> rearrangeArray(vector<int>& nums) {
        
        int n = nums.size();
        vector<int> ans(n);

        int positiveIndex = 0;
        int negativeIndex = 1;

        for(int value : nums){
            if(value > 0) {
                ans[positiveIndex] = value;
                positiveIndex += 2;
            }
            else {
                ans[negativeIndex] = value;
                negativeIndex += 2;
            }
        }

        return ans;
    }
};
```

---

## [Pascal's Triangle](https://leetcode.com/problems/pascals-triangle/)

__Optimal [Dynamic Programming]__ Start by adding the first row `{1}` and second row `{1, 1}` if needed. For every next row, add `1` at the beginning and end. Calculate each middle element by adding the two elements directly above it from the previous row using `ans[i-1][j] + ans[i-1][j-1]`. Push the completed row into `ans`.

__Time:O(N²) & Space:O(1)__

```cpp
class Solution {
public:
    vector<vector<int>> generate(int numRows) {

        vector<vector<int>> ans;

        if(numRows >= 1)
            ans.push_back({1});

        if(numRows >= 2)
            ans.push_back({1, 1});

        for(int i = 2 ; i < numRows ; i++)
        {
            vector<int>temp;
            temp.push_back(1);
            for(int j = 1; j < i; j++)
            {
                int value = ans[i-1][j] + ans[i-1][j-1];
                temp.push_back(value);
            }
            temp.push_back(1);
            ans.push_back(temp);
        }
        return ans;
    }
};
```

---

## [Pascal's Triangle II](https://leetcode.com/problems/pascals-triangle-ii/)

__Bruteforce__ Generate the entire Pascal's Triangle up to rowIndex using a 2D vector. Start by adding the first row `{1}` and second row `{1, 1}` if needed. For every next row, add `1` at the beginning and end, and calculate the middle elements by adding the two elements directly above them from the previous row using `ans[i-1][j] + ans[i-1][j-1]`. Finally, return `ans[rowIndex]` because only the requested row is needed.

__Time:O(N²) & Space:O(N²)__

```cpp

```

---

## [Two Sum](https://leetcode.com/problems/two-sum/)

__Bruteforce__ **NESTED LOOPS** Use two nested loops to check every possible pair of elements. The outer loop selects the first element using index i, and the inner loop starts from i + 1 so that it only checks elements after the first element, avoiding the same element being used twice and preventing duplicate pairs. If the sum of the two selected elements equals the target, immediately return their indices as the answer. If no pair is found after checking all possible combinations, return {-1, -1}.

__Time:O(N²) & Space:O(1)__

```cpp
class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {

        for (int i = 0; i < nums.size() - 1; i++) {
            for (int j = i + 1; j < nums.size(); j++) {
                if (nums[i] + nums[j] == target)
                    return {i, j};
            }
        }

        return {-1, -1};
    }
};
```

__Better [Two Pointers]__ **SORTING + TWO POINTERS** First, create a separate vector of pairs where each pair stores an element's value and its original index. This is necessary because sorting the elements changes their positions, but the answer must contain the original indices. Sort this vector based on element values, then initialize two pointers: left at the beginning and right at the end. Calculate the sum of the values at both pointers. If the sum equals the target, return their original indices stored in the pairs. If the sum is smaller than the target, move left forward to get a larger value. If the sum is greater than the target, move right backward to get a smaller value. Continue until a valid pair is found or both pointers meet. If no pair exists, return an empty vector.

__Time:O(N) + O(N*logN) + O(N) = O(N*logN) & Space:O(N)__

```cpp
class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {

        int n = nums.size();
        vector<pair<int, int>> valueWithIndex;

        for (int i = 0; i < n; i++)
            valueWithIndex.push_back({nums[i], i});

        sort(valueWithIndex.begin(), valueWithIndex.end());

        int left = 0;
        int right = n - 1;

        while (left < right) {
            int sum = valueWithIndex[left].first + valueWithIndex[right].first;

            if (sum == target)
                return {valueWithIndex[left].second, valueWithIndex[right].second};

            if (sum < target)
                left++;

            else
                right--;
        }

        return {};
    }
};
```



---

## [Lower Bound](https://takeuforward.org/practice/dsa/lower-bound-)

__Bruteforce__ Start from index 0 and check each element one by one. If the current element is greater than or equal to X, return that index immediately because it is the first valid lower bound position. If no such element is found after scanning the whole array, return the length of the array.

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