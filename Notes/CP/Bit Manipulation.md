# BASIC BIT TRICKS
> Use bitwise operators to check, set, clear, or toggle individual bits directly, avoiding slower arithmetic operations

__Algorithm__ Check `w & 1` — if it equals `1`, the number is odd, so print `NO`. If `w` is even, also check `w > 2` (since splitting `2` would require a zero part). If both conditions pass, print `YES`

```cpp
void solve() 
{
    int w; cin >> w;

    if ((w & 1) || w <= 2) 
        cout << "NO\n";
    else 
        cout << "YES\n";
}
```

# COUNTING SET BITS
> The number of `1` bits in a number's binary representation often reveals structural properties useful for parity or subset problems

__Algorithm__ Initialize `count = 0`. While `n != 0`, do `n = n & (n - 1)` and increment `count`. Return `count` as the number of set bits

```cpp
int countSetBits(int n) 
{
    int count = 0;

    while (n != 0) 
    {
        n = n & (n - 1);
        count++;
    }

    return count;
}
```


