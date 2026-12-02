# Highest Frequency Element
> Given an array of integers, return the value that occurs the maximum number of times. If multiple values occur for the same number of times, return the smallest among them.

__Algorithm 1__ For each element in the array, count how many times it appears by comparing it with every other element. Keep track of the element with the highest frequency, and if multiple elements have the same frequency, choose the smallest one. Finally, return the element with the highest frequency.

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
__Time:O(N^2) & Space:O(1)__ 

---

__Algorithm 2__ First, sort the array so that all duplicate elements come together. Traverse the sorted array using two pointers to count the frequency of each group of equal elements. Update the answer whenever a higher frequency is found, and if frequencies are equal, choose the smaller element. Finally, return the element with the highest frequency.

__Dry Run__
![](countFreq2.png)

```cpp
int solve(vector<int>& arr) {
    int n = arr.size();

    sort(arr.begin(), arr.end());

    int maxFreq = 0;
    int ans = arr[0];
    int left = 0;

    while (left < n) {
        int right = left;
        while (right < n && arr[right] == arr[left]) {
            right++;
        }

        int currentFreq = right - left;
        if (currentFreq > maxFreq || (currentFreq == maxFreq && arr[left] < ans)) {
            maxFreq = currentFreq;
            ans = arr[left];
        }

        left = right;
    }

    return ans;
}
```
__Time:O(N Log N) & Space:O(1)__ 

---

# Second Highest Frequency Element
> Given an array of integers, find the element with the second highest frequency. If two elements share the same highest frequency, the one with the smaller value is treated as the highest, apply the same rule for the second highest. If no valid second highest frequency exists, return -1.

__Algorithm 1__ For each element, count its total occurrences by comparing it with every other element in the array. Maintain the elements with the highest and second-highest frequencies, updating them whenever a higher frequency or a smaller element with the same frequency is found. Finally, return the element with the second-highest frequency.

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
__Time:O(N^2) & Space:O(1)__ 

---

__Algorithm 2__ First, sort the array so that duplicate elements appear together. Traverse the array using two pointers to count the frequency of each distinct element, while maintaining the elements with the highest and second-highest frequencies. If multiple elements have the same frequency, choose the smaller element. Finally, return the element with the second-highest frequency.

__Dry Run__
![](countFreq4.png)

```cpp
int solve(vector<int>& arr) 
{
    sort(arr.begin(), arr.end());

    int left= 0;
    int firstHighestFrequency = 0;
    int secondHighestFrequency = 0;
    int firstHighestElement = -1;
    int secondHighestElement = -1;

    while (left < arr.size())
    {
        int right = left;
        int currentFrequency = 0;

        while (right < arr.size() && arr[left] == arr[right])
        {
            right++;
        }

        currentFrequency = right - left;
        int currentElement = arr[left];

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

        left = right;
    }
    return secondHighestElement;
}

```
__Time:O(N Log N) & Space:O(1)__ 

