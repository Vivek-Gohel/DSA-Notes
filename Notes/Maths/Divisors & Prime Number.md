# DIVISORS & PRIME NUMBERS
> Divisors of a number `N` are numbers that divides `N` exactly (without leaving any remainder)

## Finding all Divisors

__Bruteforce__ Check every number from `1` to `N` . If `N % i == 0`, then `i` is a divisor

__Optimal__ For any number `N`: If `i` is a divisor of `N`, then `N/i` is also a divisor like 4 is divisor of 8 than 8/4 = 2 is also a divisor of 8. So, divisors always come in pairs like (1, N) , (2, N/2) , (3, N/3) ...... And these pairs repeat till √N, so we only check up to `sqrt(N)` or `i*i <= N`

__Time:O(√N) & Space:O(k)__ 

```cpp
vector<int> getDivisors(int N) 
{
    vector<int> divisors;

    for (int i = 1; i * i <= N; i++) 
    {
        if (N % i == 0) 
        {
            divisors.push_back(i);  // Add i to the result  
                      
            if (i != N/i)	// Avoid duplicates when (i == N / i) like (4 == 16/4) (perfect square case) as already added i
                divisors.push_back(N/i);  
        }
    }
    return divisors;
}
```

## Check Prime Number  
__Optimal__ Count the number of divisors. If the total number of divisors is exactly 2, then the number is prime else not.

__Time:O(√N) & Space:O(1)__