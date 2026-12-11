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