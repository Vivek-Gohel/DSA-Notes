## [Sort Characters By Frequency](https://leetcode.com/problems/sort-characters-by-frequency/description/)

__Better [Hashing + Maxheap]__ First, use an unordered map to count the frequency of each character in the string. Insert each character and its frequency into a max heap, where the character with the highest frequency stays at the top. Then, repeatedly extract the character with the highest frequency and append it to the answer string as many times as its frequency. Continue until the heap is empty and return the sorted string.

__Time:O(N + k log k) & Space:O(N + k)__ 

```cpp
class Solution {
public:
    string frequencySort(string s) {

        unordered_map<char, int> mp;
        for (char c : s) 
            mp[c]++;

        priority_queue<pair<int, char>> pq;
        for (auto p : mp) 
            pq.push({p.second, p.first});
        

        string ans;
        while (!pq.empty()) 
        {
            int count = pq.top().first;
            char ch = pq.top().second;
            pq.pop();

            while(count--) 
                ans += ch;
        }

        return ans;
    }
};
```

__Optimal [Hashing]__ **BUCKET SORT** Use an unordered map to count the frequency of each character in the string. Create a bucket array of size n + 1, where each index represents a frequency. Place each character into the bucket corresponding to its frequency. Then, traverse the buckets from the highest frequency (n) down to 1 and append each character the required number of times to the answer string. Finally, return the sorted string.

__Time:O(N) & Space:O(N)__ 

```cpp
class Solution {
public:
    string frequencySort(string s) {
        
        int n = s.size();

        unordered_map<char, int> freq;
        for (char c : s) 
            freq[c]++;

        vector<vector<char>> box(n + 1);
        for (auto p : freq) 
        {
            char ch = p.first;
            int count = p.second;
            box[count].push_back(ch);
        }

        string ans = "";
        for (int count = n; count >= 1; count--) 
        {
            for (char ch : box[count]) 
                ans.append(count, ch);
        }
        
        return ans;
    }
};
```

---

## []()