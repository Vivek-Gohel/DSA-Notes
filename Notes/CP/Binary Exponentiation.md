# BINARY EXPONENTIATION
> Instead of multiplying the base N times, repeatedly square it and use the binary representation of the exponent to reduce multiplication count to O(log N)

__Algorithm__ Initialize `result = 1`. While `n > 0`, check if the last bit of `n` is `1` — if so, multiply `result` by `a` (mod `MOD`). Then square `a` (mod `MOD`) and right-shift `n` by `1`. Repeat until `n` becomes `0`

```cpp
const int MOD = 1e9 + 7;

long long power(long long a, long long n) 
{
    long long result = 1;
    a %= MOD;

    while (n > 0) 
    {
        if (n & 1) 
            result = (result * a) % MOD;

        a = (a * a) % MOD;
        n >>= 1;
    }

    return result;
}
```

# MODULAR INVERSE VIA FERMAT'S LITTLE THEOREM
> When MOD is prime, `a^(MOD-1) ≡ 1 (mod MOD)`, so the modular inverse of `a` is simply `a^(MOD-2) mod MOD`, computed using binary exponentiation

__Algorithm__ Compute the modular inverse of `a` as `power(a, MOD - 2)` using the binary exponentiation function. Multiply the numerator by this inverse and take mod `MOD` to get the result of the division

```cpp
long long modInverse(long long a) 
{
    return power(a, MOD - 2);
}

long long modDivide(long long numerator, long long denominator) 
{
    return (numerator % MOD * modInverse(denominator)) % MOD;
}
```

