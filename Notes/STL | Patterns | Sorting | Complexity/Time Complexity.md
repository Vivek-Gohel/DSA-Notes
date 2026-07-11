# Time Complexity  

**Note 1:-**
If a loop divides or modulo the number by a constant `k` every iteration, then Time Complexity = O(logₖN)

*EXAMPLES:-*

```cpp
while (n > 0)
{
    n /= 2;
}
```
> Time Complexity: O(log₂N)

```cpp
while (n > 0)
{
    n /= 5;
}
```
> Time Complexity: O(log₅N)

```cpp
while (n > 0)
{
    n /= 10;
}
```
> Time Complexity: O(log₁₀N)

**Note 2:-**
On most coding platforms, your code runs on the platform's servers
A common rule of thumb is: 1 second ≈ O(10⁸) basic operations
So, if the time limit is:
1 second → Aim for O(10⁸) operations or less
2 seconds → Aim for O(2 × 10⁸) operations or less
5 seconds → Aim for O(5 × 10⁸) operations or less

###  N (constraint) - Time Complexity  

| N (constraint)     | Time Complexity                 |
| ------------------ | ------------------------------- |
| N ≤ 10             | O(N!)                           |
| N ≤ 20             | O(2^N)                          |
| N ≤ 40             | O(2^(N/2)) / Meet in the Middle |
| N ≤ 10^2 / 100     | O(N^3)                          |
| N ≤ 10^3 / 1000    | O(N^2)                          |
| N ≤ 10^5 / 100000  | O(N log N)                      |
| N ≤ 10^6 / 1000000 | O(N)                            |
| N ≤ 10^9 or higher | O(log N), O(√N), O(1)           |

Ex:- If N ≤ 5000 
5000 = 5x10^3 = 5x1000 So Time Complexity `N ≤ 10^3 / 1000` and below all will work and ✅Accepted like,                     
O(N^2)                      
O(N log N)                      
O(N)                            
O(log N), O(√N), O(1)


**Golden Rule:** 
Never start coding before checking whether your complexity can fit within the given constraints
Read Constraints( Also look at Time Limit(1s vs 5s) ) → Estimate Complexity → Choose Algorithm → Code

