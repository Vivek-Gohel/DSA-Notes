# Highest Frequency Element
> Given an array of integers, return the value that occurs the maximum number of times. If multiple values occur for the same number of times, return the smallest among them.

__Algorithm__ Use an unordered map to store the frequency of each element while traversing the array. For every element, increase its frequency and update the answer if it has a higher frequency or if it has the same frequency but a smaller value. Finally, return the element with the highest frequency.

__Dry Run__
![](hashingCountFreq.png)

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
__Time:O(N) & Space:O(N)__ 
