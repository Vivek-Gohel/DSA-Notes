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

