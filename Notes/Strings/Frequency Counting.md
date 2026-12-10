## [Valid Anagram](https://leetcode.com/problems/valid-anagram/description/)

__Brute Algorithm__ First, check whether both strings have the same length; otherwise, return false. Sort both strings so that all characters appear in the same order. If the sorted strings are equal, both strings contain exactly the same characters with the same frequencies, so return true; otherwise, return false.

__Time:O(N log N) & Space:O(1)__ 

__Optimal Algorithm__ First, check whether both strings have the same length; otherwise, return false. Create a frequency array of size 26 to count the occurrences of each lowercase letter in the first string. Then, traverse the second string and decrease the frequency of each character in the same array. Finally, check whether all 26 positions contain zero. If they do, both strings have the same characters with the same frequencies, so return true; otherwise, return false.

__Time:O(N) & Space:O(1)__ 

```cpp
class Solution {
public:
    bool isAnagram(string s, string t) {

    if(s.size() != t.size())
        return false;

    int n = s.size();
    vector<int>v(26);

        for(int i = 0 ; i < n ; i++)
        {
            char c = s[i];
            int charPos = c - 'a';
            v[charPos]++;
        }

        for(int i = 0 ; i < n ; i++)
        {
            char c = t[i];
            int charPos = c - 'a';
            v[charPos]--;
        }

        for(int i = 0 ; i < 26 ; i++)
        {
            if(v[i] != 0)
                return false;
        }

        return true;
    }
};
```

---

## [Sort Characters By Frequency](https://leetcode.com/problems/sort-characters-by-frequency/description/)

__Better Algorithm__ First, use an unordered map to count the frequency of each character in the string. Insert each character and its frequency into a max heap, where the character with the highest frequency stays at the top. Then, repeatedly extract the character with the highest frequency and append it to the answer string as many times as its frequency. Continue until the heap is empty and return the sorted string.

__Time:O(N + k log k) & Space:O(N + k)__ or __Time:O(N log k) & Space:O(N)__ 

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
            {
                ans += ch;
            } 
        }

        return ans;
    }
};
```

__Optimal Algorithm__ BUCKET SORT, use an unordered map to count the frequency of each character in the string. Create a bucket array of size n + 1, where each index represents a frequency. Place each character into the bucket corresponding to its frequency. Then, traverse the buckets from the highest frequency (n) down to 1 and append each character the required number of times to the answer string. Finally, return the sorted string.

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