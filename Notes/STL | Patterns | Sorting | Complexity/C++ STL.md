# ── CONTAINERS ──
Containers store and organize data. Three groups:
- **Sequence** → Pair, Vector, List, Deque, Stack, Queue, Priority Queue
- **Associative** → Set, Multiset, Map, Multimap
- **Unordered** → Unordered Set, Unordered Map

---

## Pair

- Holds **two values** of same or different types 
- Access with `.first` and `.second`
- Can be nested: `pair<int, pair<int, int>>`
- `make_pair(a, b)` is an alternative to `{a, b}` syntax

```cpp
pair<int, int> p1 = {1, 2};
cout << p1.first << " " << p1.second;
// Output: 1 2

pair<int, string> p2 = {3, "Alice"};
cout << p2.first << " " << p2.second;
// Output: 3 Alice

pair<int, pair<int, int>> p3 = {10, {20, 30}};
cout << p3.first << " " << p3.second.first << " " << p3.second.second;
// Output: 10 20 30

// make_pair() alternative syntax
pair<int, int> p4 = make_pair(7, 8);
cout << p4.first << " " << p4.second;
// Output: 7 8

// Array of pairs
pair<int, int> arr[] = {{1, 2}, {3, 4}, {5, 6}};
for (int i = 0; i < 3; i++)
    cout << arr[i].first << " " << arr[i].second << "\n";
// Output:
// 1 2
// 3 4
// 5 6
```
---

## Vector

- A **dynamic array** — resizes automatically as elements are added or removed
- Supports **random access** via `v[i]` in O(1)
- Internally implemented as a Dynamic Array
- Prefer `emplace_back()` over `push_back()` for efficiency

### Initialization

```cpp
vector<int> v;                   // empty vector
vector<int> a(5);                // {0, 0, 0, 0, 0} — default value 0
vector<int> b(5, 10);           // {10, 10, 10, 10, 10}
vector<int> c(v);               // copy of vector v
vector<int> d = {1, 2, 3, 4, 5}; // initializer list

// Output:
// a → 0 0 0 0 0
// b → 10 10 10 10 10
// d → 1 2 3 4 5
```

### push_back() vs emplace_back()

- `push_back()` — adds element at end, involves **copy or move** (less efficient)
- `emplace_back()` — constructs **in-place** at end, no copy (more efficient)
- For `vector<pair<int,int>>`, `push_back()` needs `{1,2}` syntax; `emplace_back()` takes args directly

```cpp
vector<int> v;
v.push_back(1);    // copy/move — less efficient
v.emplace_back(2); // in-place construct — more efficient

// Output: v → 1 2

vector<pair<int,int>> vp;
vp.push_back({1, 2});   // needs temporary pair object
vp.emplace_back(3, 4);  // passes constructor args directly — no temporary

// Output: vp → (1,2) (3,4)
```

### size(), front(), back()

- `size()` → total number of elements — O(1)
- `front()` → first element — O(1)
- `back()` → last element — O(1)

```cpp
vector<int> v = {10, 20, 30, 40, 50};

cout << v.size();   // 5
cout << v.front();  // 10
cout << v.back();   // 50

// Output:
// size  → 5
// front → 10
// back  → 50
```

### count() / count\_if()

- `count()` → count occurrences of a value — O(N)
- `count_if()` → count elements satisfying a condition — O(N)

```cpp
vector<int> v = {1, 2, 2, 3, 3, 3, 4};

cout << count(v.begin(), v.end(), 3); // 3
cout << count(v.begin(), v.end(), 5); // 0

cout << count_if(v.begin(), v.end(), [](int x){ return x > 2; });      // 4 (3,3,3,4)
cout << count_if(v.begin(), v.end(), [](int x){ return x % 2 == 0; }); // 3 (2,2,4)
```

### Iterator - Basics

- Iterators are Objects that **point to elements** in a container — work like pointers
- Provide a way to traverse any container without caring about internals and access the elements of a container
- `begin()` → iterator to **first index**
- `end()` → iterator to position **AFTER** the last index — NOT the last index itself

```cpp
vector<int> v = {10, 20, 30, 40, 50};

cout << *v.begin();       // 10 — first element
cout << *(v.end() - 1);   // 50 — last element (end-1, not end)
cout << v.back();         // 50 — same result, cleaner

// begin() == end() only if container is empty
// end() - begin() == v.size() always

// Declare iterator
vector<int>::iterator it = v.begin(); // points to first index
cout << *it;   // 10 — pointer to get value a first index '0'

it++;          // move forward - second index '1'
cout << *it;   // 20

it += 2;       // jump 2 positions (only for random-access containers:vector, deque, array)
cout << *it;   // 40
```

### Iterator - Traversal Methods

```cpp
vector<int> v = {11, 22, 33, 44, 55};

// Method 1: explicit iterator type
for (vector<int>::iterator it = v.begin(); it != v.end(); it++)
    cout << *it << " ";
// Output: 11 22 33 44 55

// Method 2: auto — cleaner, preferred
for (auto it = v.begin(); it != v.end(); it++)
    cout << *it << " ";
// Output: 11 22 33 44 55

// Method 3: range-based for — cleanest, use this when possible
for (auto x : v)
    cout << x << " ";
// Output: 11 22 33 44 55
```

### Iterator - Arithmetic

- Only works for **random-access** containers: vector, deque, array

```cpp
vector<int> v = {10, 20, 30, 40, 50};

auto it = v.begin() + 3;
cout << *it;                          // 40

cout << (v.end() - v.begin());        // 5 — same as v.size()

// Distance between two iterators
auto it2 = v.begin() + 1;
auto it3 = v.begin() + 4;
cout << (it3 - it2);                  // 3
```

### Iterator - Reverse

```cpp
vector<int> v = {1, 2, 3, 4, 5};

// rbegin() → points to last element
// rend()   → points one before first element
for (auto it = v.rbegin(); it != v.rend(); it++)
    cout << *it << " ";
// Output: 5 4 3 2 1
```

### erase()

- `erase(begin() + i)` → removes element at index i — O(N)
- `erase(begin() + i, begin() + j)` → removes from index i up to (NOT including) j — O(N)

```cpp
vector<int> v1 = {34, 15, 76, 12, 83};
v1.erase(v1.begin() + 2);                       // remove index 2 (76)
// Output: 34 15 12 83

vector<int> v2 = {1, 2, 3, 4, 5, 6, 7};
v2.erase(v2.begin() + 1, v2.begin() + 3);       // remove index 1 and 2
// Output: 1 4 5 6 7
```

### insert()

- `insert(pos, val)` → insert single element at position
- `insert(pos, count, val)` → insert val repeated count times
- `insert(pos, begin, end)` → insert another vector's range

```cpp
vector<int> v = {10, 20, 30, 40, 50};

v.insert(v.begin(), 100);                        // insert at beginning
// Output: 100 10 20 30 40 50

v.insert(v.begin() + 2, 300);                    // insert at index 2
// Output: 100 10 300 20 30 40 50

v.insert(v.begin() + 5, 3, 99);                  // insert 99 three times at index 5
// Output: 100 10 300 20 30 99 99 99 40 50

vector<int> src = {7, 8, 9};
v.insert(v.begin() + 1, src.begin(), src.end()); // insert another vector at index 1
// Output: 100 7 8 9 10 300 20 30 99 99 99 40 50
```

### pop_back(), swap(), empty(), clear()

- `pop_back()` → removes last element — O(1)
- `swap(other)` → swaps contents of two vectors — O(1)
- `empty()` → returns true if no elements
- `clear()` → removes all elements, size becomes 0

```cpp
vector<int> v = {1, 2, 3, 4, 5};
vector<int> w = {10, 20, 30};

v.pop_back();        // removes last element (5)
// v → 1 2 3 4

v.swap(w);           // swap contents
// v → 10 20 30
// w → 1 2 3 4

cout << v.empty();   // 0 (false)
v.clear();
cout << v.empty();   // 1 (true)
cout << v.size();    // 0
```
---

## List

- List is a doubly linked list — O(1) for insert or remove 
- Similar to vector, but operations can be performed efficiently from both front and back
- **NO random access** — `list[i]` is NOT allowed generally but can be accessed randomly using advance()
- Can only be traversed or accessed using iterators
- Has extra functions: `reverse()`, `sort()`, `remove()` — built into the container itself
- All other common functions work same as vector: begin(), end(), insert(), erase(), pop_back(), clear(), swap()

```cpp
list<int> ls;

ls.push_back(2);     // {2}
ls.push_back(3);     // {2, 3}
ls.push_front(1);    // {1, 2, 3}
ls.emplace_front(0); // {0, 1, 2, 3}
ls.emplace_back(4);  // {0, 1, 2, 3, 4}

cout << ls.front();  // 0
cout << ls.back();   // 4

ls.pop_front();      // {1, 2, 3, 4}
ls.pop_back();       // {1, 2, 3}

ls.reverse();        // {3, 2, 1}
ls.sort();           // {1, 2, 3}
ls.remove(2);        // removes all 2s → {1, 3}

cout << ls.size();   // 2
cout << ls.empty();  // 0 (false)

// Traverse — random access like ls[i] is NOT allowed
for (auto x : ls) cout << x << " ";
// Output: 1 3
```

### advance() 
- For non-random-access (list, set, map) — use advance()
```cpp
set<int> s = {10, 20, 30, 40};
auto sit = s.begin();                 // iterator to first index '0'
advance(sit, 2);                      // move forward 2 position to index '2'
cout << *sit;                         // 30
```
---

## Deque

- **Double-Ended Queue** — O(1) push/pop at **both** front and back
- Supports **random access** via `dq[i]` — O(1)
- More flexible than vector (front operations), more flexible than list (random access)
- Internally: Chunked Dynamic Array
- All other common functions work same as vector: begin(), end(), insert(), erase(), pop_back(), clear(), swap()

```cpp
deque<int> dq;

dq.push_back(2);     // {2}
dq.push_back(3);     // {2, 3}
dq.push_front(1);    // {1, 2, 3}
dq.emplace_front(0); // {0, 1, 2, 3}
dq.emplace_back(4);  // {0, 1, 2, 3, 4}

cout << dq.front();  // 0
cout << dq.back();   // 4

dq.pop_front();      // {1, 2, 3, 4}
dq.pop_back();       // {1, 2, 3}

cout << dq[1];       // 2 — random access allowed (unlike list)
cout << dq.size();   // 3
cout << dq.empty();  // 0 (false)

```

---

## Stack

- Follows **LIFO** (Last In First Out)
- Only the **top** is accessible — no front(), back(), iterators, or random access

```cpp
stack<int> st;

st.push(1);    // {1}       ← bottom
st.push(2);    // {2, 1}
st.push(3);    // {3, 2, 1}
st.emplace(5); // {5, 3, 2, 1} ← top

cout << st.top();   // 5 — only top is accessible

st.pop();           // removes top → {5}

cout << st.top();   // 3
cout << st.size();  // 3
cout << st.empty(); // 0 (false)
```

---

## Queue

- Follows **FIFO** (First In First Out)
- Elements added from back, removed from front
- Only `front()` and `back()` accessible — no random access or iterators

```cpp
queue<int> q;

q.push(1);    // {1}
q.push(2);    // {1, 2}
q.push(3);    // {1, 2, 3}
q.emplace(5); // {1, 2, 3, 5}

cout << q.front(); // 1 — front of queue
cout << q.back();  // 5 — back of queue

q.pop();           // removes front → {1}

cout << q.front(); // 2
cout << q.back();  // 5
cout << q.size();  // 3
cout << q.empty(); // 0 (false)
```

---

## Priority Queue

- Queue where **highest priority element** is always at top
- **Max-Heap by default** — largest element at top
- **Min-Heap**: `priority_queue<int, vector<int>, greater<int>>`
- No iterators — must use `top()` + `pop()` loop to traverse
- Internally: Binary Heap

### Max-Heap (default)

```cpp
priority_queue<int> pq;

pq.push(10);   // {10}
pq.push(30);   // {30, 10}
pq.push(20);   // {30, 20, 10}
pq.emplace(5); // {30, 20, 10, 5}

cout << pq.top(); // 30 — always largest

pq.pop();         // removes largest → {30}

cout << pq.top(); // 20
cout << pq.size();  // 3
cout << pq.empty(); // 0 (false)

// Traverse — must use top() + pop() loop
while (!pq.empty()) {
    cout << pq.top() << " ";
    pq.pop();
}
// Output: 20 10 5
```

### Min-Heap

```cpp
priority_queue<int, vector<int>, greater<int>> minpq;

minpq.push(30); // {30}
minpq.push(10); // {10, 30}
minpq.push(20); // {10, 20, 30}

cout << minpq.top(); // 10 — smallest is always at top

while (!minpq.empty()) {
    cout << minpq.top() << " ";
    minpq.pop();
}
// Output: 10 20 30
```

### Priority Queue of Pairs

```cpp
// default: highest to powest priority sorted by first element, then second
priority_queue<pair<int,int>> pqp;

pqp.push({1, 2});
pqp.push({1, 3});
pqp.push({5, 3});
pqp.push({3, 7});
pqp.push({3, 2});

while (!pqp.empty()) {
    cout << pqp.top().first << " " << pqp.top().second << "\n";
    pqp.pop();
}
// Output:
// 5 3
// 3 7
// 3 2
// 1 3
// 1 2
```

---

## Set

- Stores **unique elements** in **sorted ascending order** automatically
- Inserting a duplicate does nothing
- All operations: O(log N)
- Internally: Red-Black Tree (Self-Balancing BST)

```cpp
set<int> s;

s.insert(30); // {30}
s.insert(10); // {10, 30}
s.insert(20); // {10, 20, 30}
s.insert(10); // duplicate — ignored, still {10, 20, 30}
s.emplace(40); // {10, 20, 30, 40}

cout << s.size(); // 4

// find() — returns iterator; if not found than iterator points to .end() which is pointer pointing to after the last element 
auto it = s.find(20);
if (it != s.end()) cout << "Found: " << *it; // Found: 20

// erase()
s.erase(10);            // by value → {20, 30, 40}
s.erase(s.begin());     // by iterator → {30, 40}

// count() — here it will be either 1 or 0 as no duplicate
cout << s.count(30); // 1
cout << s.count(99); // 0

// Traverse 
for (auto x : s) cout << x << " ";
// Output: 30 40
```

---

## Multiset

- Like Set but **allows duplicate elements**
- Still sorted automatically
- `erase(val)` removes **ALL** occurrences of val
- To remove only **one** occurrence: `erase(ms.find(val))`
- Internally: Red-Black Tree

```cpp
multiset<int> ms;

ms.insert(10); // {10}
ms.insert(20); // {10, 20}
ms.insert(10); // {10, 10, 20} — duplicate allowed
ms.insert(30); // {10, 10, 20, 30}
ms.insert(20); // {10, 10, 20, 20, 30}
ms.insert(20); // {10, 10, 20, 20, 20, 30}

cout << ms.size();     // 5

cout << ms.count(10);  // 2
cout << ms.count(20);  // 3

// Traverse 
for (auto x : ms) cout << x << " ";
// Output: 10 10 20 20 20 30

ms.erase(10);           // removes ALL 10s → {20, 20, 20, 30}
ms.erase(ms.find(20));  // removes only ONE 20 → {20, 20, 30}

for (auto x : ms) cout << x << " ";
// Output: 20 20 30
```

---

## Map

- Stores **key-value pairs** with **unique keys** in **sorted order by key**
- Random access is allowed — `m[key]`  
- All operations: O(log N)
- Internally: Red-Black Tree

```cpp
map<string, int> m;

m["apple"] = 5;
m["banana"] = 3;
m["cherry"] = 8;
m.insert({"date", 2});
m.emplace("elderberry", 7);

cout << m["apple"]; // 5

// Traverse — always sorted by key
for (auto p : m)
    cout << p.first << " → " << p.second << "\n";
// Output:
// apple → 5
// banana → 3
// cherry → 8
// date → 2
// elderberry → 7

// find()
auto it = m.find("banana");
if (it != m.end())
    cout << it->first << " : " << it->second; // banana : 3

// count() — 0 or 1 (unique keys)
cout << m.count("apple");  // 1
cout << m.count("grape");  // 0

// erase()
m.erase("apple");       // by key
m.erase(m.begin());     // by iterator

// Frequency count pattern — very common in contests
vector<int> nums = {100, 20, 20, 20, 30, 30, 30, 40, 70, 60, 60, 70, 70, 70};
map<int, int> freq;
for (auto x : nums) // Adds the element of nums as unique key in (.first) & its frequency increments as repeated in (.second)
{
    freq[x]++;
}
for (auto p : freq)
{
    cout << p.first << " -> came " << p.second << " times"<< "\n";
}
// Output:
// 20 -> came 3 times
// 30 -> came 3 times
// 40 -> came 1 times
// 60 -> came 2 times
// 70 -> came 4 times
// 100 -> came 1 times
```
### Iterator with Map

```cpp
map<string, int> m = {{"a", 1}, {"b", 2}, {"c", 3}};

for (auto it = m.begin(); it != m.end(); it++)
    cout << it->first << " : " << it->second << "\n";
// Output:
// a : 1
// b : 2
// c : 3

// Use -> to access members through iterator (same as (*it).first)
auto it = m.find("b");
if (it != m.end())
    cout << it->second; // 2
```

---

## Multimap

- Like Map but **allows duplicate keys**
- `m[key]` operator NOT supported — use `insert()` or `emplace()`
- `equal_range(key)` → gets ALL values for a key
- Internally: Red-Black Tree

```cpp
multimap<int, string> mm;

mm.insert({1, "Alice"});
mm.insert({2, "Bob"});
mm.insert({1, "Charlie"}); // duplicate key allowed
mm.insert({3, "Dave"});
mm.insert({2, "Eve"});

cout << mm.size(); // 5

// Traverse — sorted by key
for (auto p : mm)
    cout << p.first << " → " << p.second << "\n";
// Output:
// 1 → Alice
// 1 → Charlie
// 2 → Bob
// 2 → Eve
// 3 → Dave

cout << mm.count(1); // 2
cout << mm.count(2); // 2

// equal_range — get all values for a key
auto range = mm.equal_range(2);
for (auto it = range.first; it != range.second; it++)
    cout << it->first << " → " << it->second << "\n";
// Output:
// 2 → Bob
// 2 → Eve

mm.erase(1); // removes ALL entries with key 1
```

---

## Unordered Set

- Like Set but **no ordering** — uses hash table
- Average O(1) for insert, find, erase (vs O(log N) for set)
- Worst case O(N) — due to hash collisions
- Use when order doesn't matter and speed is priority
- Internally: Hash Table

```cpp
unordered_set<int> us;

us.insert(30);
us.insert(10);
us.insert(20);
us.insert(10); // duplicate — ignored

cout << us.size();    // 3
cout << us.count(30); // 1
cout << us.count(99); // 0

// find()
auto it = us.find(20);
if (it != us.end()) cout << "Found: " << *it; // Found: 20

us.erase(10);

// Traverse — order NOT guaranteed
for (auto x : us) cout << x << " ";
// Output: (any order) e.g. 20 30

// Common pattern — check duplicates in O(N)
vector<int> v = {1, 2, 3, 2, 4};
unordered_set<int> seen;
for (int x : v) {
    if (seen.count(x)) cout << x << " is duplicate\n";
    else seen.insert(x);
}
// Output: 2 is duplicate
```

---

## Unordered Map

- Like Map but **no ordering** — uses hash table
- Average O(1) for insert, find, erase (vs O(log N) for map)
- Most frequently used container in contest problems
- Internally: Hash Table

```cpp
unordered_map<string, int> um;

um["apple"] = 5;
um["banana"] = 3;
um.insert({"cherry", 8});
um.emplace("date", 2);

cout << um["apple"]; // 5

// find()
auto it = um.find("banana");
if (it != um.end())
    cout << it->first << " : " << it->second; // banana : 3

cout << um.count("apple");  // 1
cout << um.count("grape");  // 0

um.erase("apple");

// Traverse — order NOT guaranteed
for (auto p : um)
    cout << p.first << " → " << p.second << "\n";

// Frequency count in O(N) — most common contest pattern
vector<int> nums = {70, 20, 60, 60, 70, 20, 20, 40, 100, 30, 30, 30, 70, 70};
unordered_map<int, int> freq;
for (auto x : nums) 
{
    freq[x]++;
}
for (auto p : freq)
{
	cout << p.first << " -> came " << p.second << " times"<< "\n";
}
// Output (order may vary):
// 30 -> came 3 times
// 100 -> came 1 times
// 40 -> came 1 times
// 60 -> came 2 times
// 20 -> came 3 times
// 70 -> came 4 times
```
---

# ── ALGORITHMS ──

 All from `<algorithm>` and `<numeric>` — included via `bits/stdc++.h`
 All work on iterator ranges: `algo(begin, end, ...)`
##### ------------------------------------------------------------------------------------------------------------------
## sort()

- Sorts in **ascending order** by default — O(N log N)
- Internally uses **IntroSort** (QuickSort + HeapSort + InsertionSort hybrid)
- Requires **random-access iterators** — works on vector, deque, array (NOT list, set, map)

```cpp
vector<int> v = {5, 2, 8, 1, 9, 3};

sort(v.begin(), v.end());                          // ascending
// Output: 1 2 3 5 8 9

sort(v.begin(), v.end(), greater<int>());           // descending using functor
// Output: 9 8 5 3 2 1

// Sort only a subrange (index 1 to 3)
vector<int> v2 = {5, 3, 1, 4, 2};
sort(v2.begin() + 1, v2.begin() + 4);             // sort index 1, 2, 3 only
// Output: 5 1 3 4 2

// Sort array of pairs — Default: by first element, then second
vector<pair<int,int>> vp = {{3,4},{1,2},{3,1},{1,5}};
sort(vp.begin(), vp.end());
// Output: (1,2) (1,5) (3,1) (3,4)

// Sort array of pairs — Custom: Sort it according to second element in ascending, if second element is same, then sort it according to first element but in descending 
bool comp(pair<int,int> p1, pair<int,int> p2) // Custom comparator: it swaps the pair internally if return false 
{
    if(p1.second < p2.second) return true;
    if(p1.second > p2.second) return false;

    // if second element in both is not < and > than both will be == , so 
    if(p1.first > p2.first) return true;
    else return false; 
}

int main()
{
    vector<pair<int,int>> vp = {{4,5},{2,4},{3,1},{1,1}};
    
    sort(vp.begin(), vp.end(), comp);

    for (auto p : vp)
    {
        cout << "("<< p.first << "," << p.second << ")" <<;
    }
}
// Vector: (4,5) (2,4) (3,1) (1,1)
// Output: (3,1) (1,1) (2,4) (4,5)
```

---

## reverse()

- Reverses elements in a range — O(N)

```cpp
vector<int> v = {1, 2, 3, 4, 5};

reverse(v.begin(), v.end());
// Output: 5 4 3 2 1

// Reverse only a subrange (index 1 to 3)
vector<int> v2 = {1, 2, 3, 4, 5};
reverse(v2.begin() + 1, v2.begin() + 4);
// Output: 1 4 3 2 5

// Works on strings too
string s = "hello";
reverse(s.begin(), s.end());
// Output: olleh
```

---

## min() / max() / min\_element() / max\_element()

- `min(a, b)` / `max(a, b)` → compare two values — O(1)
- `min_element()` / `max_element()` → find min/max in range — O(N), returns **iterator**

```cpp
cout << min(3, 7) << endl;  // 3
cout << max(3, 7) << endl;  // 7

vector<int> v = {5, 2, 8, 1, 9, 3};

auto minIt = min_element(v.begin(), v.end());
cout << *minIt << endl;               // 1  — value
cout << (minIt - v.begin()) << endl;  // 3  — index

auto maxIt = max_element(v.begin(), v.end());
cout << *maxIt << endl;               // 9  — value
cout << (maxIt - v.begin()) << endl;  // 4  — index

// minmax_element — returns pair of {min_iter, max_iter}
auto [mn, mx] = minmax_element(v.begin(), v.end());
cout << *mn << " - minValue & maxValue - " << *mx << endl;   // 1 - minValue & maxValue - 9

auto [mn2, mx2] = minmax_element(v.begin(), v.end());
cout << (minIt - v.begin()) << " - minIndex & maxIndex - " << (maxIt - v.begin()) << endl;   // 3 - minIndex & maxIndex - 4
```
---

## binary\_search() / lower\_bound() / upper\_bound()

> Array/vector **MUST be sorted** before using any of these!

- `binary_search()` → returns **true/false** — O(log N)
- `lower_bound()` → iterator to first element **>= value** — O(log N)
- `upper_bound()` → iterator to first element **> value** — O(log N)

```cpp
vector<int> v = {1, 2, 2, 3, 3, 3, 4, 5}; // sorted!
set<int> s2 = {10, 25, 30, 40, 50};

// binary_search — existence check only
cout << binary_search(v.begin(), v.end(), 3); // 1 (true)
cout << binary_search(v.begin(), v.end(), 9); // 0 (false)

// lower_bound — first element >= value
auto lb = lower_bound(v.begin(), v.end(), 3);
cout << *lb;                   // 3
cout << (lb - v.begin());      // 3 — index of first 3
cout << *s2.lower_bound(25);   // 25 — first element >= 25

// upper_bound — first element > value
auto ub = upper_bound(v.begin(), v.end(), 3);
cout << *ub;                   // 4
cout << (ub - v.begin());      // 6 — index just after last 3
cout << *s2.upper_bound(30);   // 30 — first element > 25
```

---

## next\_permutation() 

- Rearranges into next/previous **lexicographic permutation** — O(N)
- Returns `true` if permutation exists, `false` if wrapped around
- To generate ALL permutations: **sort first**, then loop

```cpp
vector<int> v = {1, 2, 3};

next_permutation(v.begin(), v.end()); // v → {1, 3, 2}
next_permutation(v.begin(), v.end()); // v → {2, 1, 3}

// Generate ALL permutations
vector<int> v2 = {1, 2, 3};
sort(v2.begin(), v2.end()); // must start from smallest permutation so sort first
do 
{
    for (int x : v2) 
    {
	    cout << x << " ";
    }
    cout << endl;
} while (next_permutation(v2.begin(), v2.end()));

// Output:
// 1 2 3
// 1 3 2
// 2 1 3
// 2 3 1
// 3 1 2
// 3 2 1
```
---

## all\_of() / any\_of() / none\_of()

- Check conditions over a range — O(N)
- `all_of()` → true if ALL elements satisfy condition
- `any_of()` → true if ANY element satisfies condition
- `none_of()` → true if NO element satisfies condition

```cpp
vector<int> v = {2, 4, 6, 8, 10};

cout << all_of(v.begin(), v.end(), [](int x){ return x % 2 == 0; }); // 1 (true)
cout << any_of(v.begin(), v.end(), [](int x){ return x > 8; });       // 1 (true — 10)
cout << none_of(v.begin(), v.end(), [](int x){ return x < 0; });      // 1 (true)

vector<int> v2 = {1, 2, 3, 4, 5};
cout << all_of(v2.begin(), v2.end(), [](int x){ return x % 2 == 0; }); // 0 (false)
```

---

## gcd() / lcm() / \_\_gcd()

- From `<numeric>` (C++17 for gcd/lcm) — O(log N)

```cpp
cout << __gcd(12, 8);  // 4 — works in all C++ versions
cout << gcd(12, 8);    // 4 — C++17
cout << lcm(4, 6);     // 12 — C++17
```

---

## Contest Quick Reference

```cpp
// ── SORT ──
sort(v.begin(), v.end());                              // ascending
sort(v.begin(), v.end(), greater<int>());               // descending
sort(v.begin(), v.end(), [](int a, int b){ return a > b; }); // custom lambda

// ── SEARCH (array must be sorted) ──
binary_search(v.begin(), v.end(), x);                  // bool
auto lb = lower_bound(v.begin(), v.end(), x);          // first >= x
auto ub = upper_bound(v.begin(), v.end(), x);          // first > x
int idx = lb - v.begin();                              // index of lower_bound
int cnt = ub - lb;                                     // count of x in sorted v

// ── MIN / MAX ──
*min_element(v.begin(), v.end());                      // min value
*max_element(v.begin(), v.end());                      // max value
min(a, b);  max(a, b);

// ── SUM / PRODUCT ──
accumulate(v.begin(), v.end(), 0);                     // sum (int)
accumulate(v.begin(), v.end(), 0LL);                   // sum (long long)
accumulate(v.begin(), v.end(), 1, multiplies<int>());  // product

// ── COUNT / FIND ──
count(v.begin(), v.end(), x);
count_if(v.begin(), v.end(), [](int x){ return x > 0; });
find(v.begin(), v.end(), x);                           // check != v.end()

// ── MODIFY ──
reverse(v.begin(), v.end());
fill(v.begin(), v.end(), 0);
rotate(v.begin(), v.begin() + k, v.end());             // left rotate by k
sort(v.begin(), v.end());
v.erase(unique(v.begin(), v.end()), v.end());          // remove all duplicates

// ── PERMUTATIONS ──
sort(v.begin(), v.end());                              // sort before
next_permutation(v.begin(), v.end());
prev_permutation(v.begin(), v.end());

// ── CONDITIONS ──
all_of(v.begin(), v.end(), pred);
any_of(v.begin(), v.end(), pred);
none_of(v.begin(), v.end(), pred);

// ── GCD / LCM ──
__gcd(a, b);    // all C++ versions
gcd(a, b);      // C++17
lcm(a, b);      // C++17
```