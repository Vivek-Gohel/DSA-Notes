# Frequency Counting

## [Highest Occurring Element in an Array](https://takeuforward.org/practice/dsa/highest-occurring-element-in-an-array)

__Algorithm__ For each element in the array, count how many times it appears by comparing it with every other element. Keep track of the element with the highest frequency, and if multiple elements have the same frequency, choose the smallest one. Finally, return the element with the highest frequency.

__Time:O(N^2) & Space:O(1)__ 

__Dry Run__
![](countFreq1.png)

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

---

## [Second Highest Occurring Element in an Array](https://takeuforward.org/practice/dsa/second-highest-occurring-element)

__Algorithm__ For every element, use a nested loop to count its total occurrences in the array. If its frequency is greater than the current highest frequency, move the previous highest-frequency element to second place and update the highest-frequency element. Otherwise, if its frequency is smaller than the highest frequency but greater than the second-highest frequency, update the second-highest element. If two elements have the same frequency, choose the smaller element. Finally, return the element with the second-highest frequency.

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

---



