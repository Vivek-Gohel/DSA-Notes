# XOR CANCELLATION
> XOR-ing a number with itself gives `0`, and XOR-ing with `0` gives the number back — this cancellation property helps find unique/missing elements in linear time

__Algorithm__ Initialize `result = 0`. Loop through the array and XOR every element into `result`. Since `a XOR a = 0`, all paired elements cancel out, leaving just the single unpaired element

```cpp
int singleNumber(vector<int>& nums) 
{
    int result = 0;

    for (int num : nums) 
    {
        result ^= num;
    }

    return result;
}
```

# XOR PREFIX SUMS
> Similar to prefix sums for addition, a prefix XOR array lets you compute the XOR of any subarray in O(1), since XOR-ing a prefix with itself cancels the overlapping part

__Algorithm__ Build a prefix XOR array where `prefixXOR[i] = prefixXOR[i-1] XOR arr[i]`. To count subarrays with XOR equal to `k`, for each prefix value, check how many earlier prefix values equal `prefixXOR[i] XOR k` using a hashmap, then add that prefix value to the map

```cpp
int countSubarraysWithXOR(vector<int>& arr, int k) 
{
    unordered_map<int,int> freq;
    freq[0] = 1;
    int prefixXOR = 0, count = 0;

    for (int num : arr) 
    {
        prefixXOR ^= num;
        count += freq[prefixXOR ^ k];
        freq[prefixXOR]++;
    }

    return count;
}
```

