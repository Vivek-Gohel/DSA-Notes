# Time Complexity  

###  N (constraint) - Time Complexity  

| N (constraint)     | Time Complexity                 |
| ------------------ | ------------------------------- |
| N ≤ 10             | O(N!)                           |
| N ≤ 20             | O(2^N)                          |
| N ≤ 40             | O(2^(N/2)) / Meet in the Middle |
| N ≤ 10^2           | O(N^3)                          |
| N ≤ 10^3           | O(N^2)                          |
| N ≤ 10^5           | O(N log N)                      |
| N ≤ 10^6           | O(N)                            |
| N ≤ 10^9 or higher | O(log N), O(√N), O(1)           |

Ex:- If N ≤ 5000 
5000 = 5x10^3 = 5x1000 So Time Complexity `N ≤ 10^3 / 1000` and below all will work and ✅Accepted like,                     
O(N^2)                      
O(N log N)                      
O(N)                            
O(log N), O(√N), O(1)

**Note:-**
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





