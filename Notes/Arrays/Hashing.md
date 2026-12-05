# Frequency Counting

## [Highest Occurring Element in an Array](https://takeuforward.org/practice/dsa/highest-occurring-element-in-an-array)

__Algorithm__ Use an unordered map to store the frequency of each element while traversing the array. For every element, increase its frequency and update the answer if it has a higher frequency or if it has the same frequency but a smaller value. Finally, return the element with the highest frequency.

__Time:O(N) & Space:O(N)__ 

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

---

## [Second Highest Occurring Element in an Array](https://takeuforward.org/practice/dsa/second-highest-occurring-element)

__Algorithm__ Use an unordered map to count the frequency of each distinct element in the array. Traverse the map and maintain the elements with the highest and second-highest frequencies, updating them whenever a higher frequency or a smaller element with the same frequency is found. Finally, return the element with the second-highest frequency.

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
