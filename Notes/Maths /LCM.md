# LCM (Lowest Common Multiple)

# Find LCM of two numbers

__Bruteforce__ Find the larger and smaller numbers, then repeatedly add the larger number to a candidate until it becomes divisible by the smaller number. Return the candidate as the LCM.

__Time:O(min(n1,n2)) & Space:O(1)__

__Dry Run__
![](lcm1.png)

```cpp
long long LCM(int n1, int n2) {
        long long larger = max(n1, n2);
        int smaller = min(n1, n2);
 
        long long candidate = larger;
 
        while (candidate % smaller != 0) {
            candidate += larger;
        }
 
        return candidate;
}
```

__Optimal__ Using GCD - First, calculate the GCD of both numbers using the Euclidean Algorithm. Then divide the first number by the GCD and multiply it by the second number to get the LCM.

__Time:O(log(min(n1,n2))) & Space:O(1)__ 

__Dry Run__
![](lcm2.png)

```cpp
class Solution {
    int gcd(int a, int b) {
        while (b != 0) {
            int remainder = a % b;
            a = b;
            b = remainder;
        }
        return a;
    }

    long long LCM(int n1, int n2) {
        int commonGcd = gcd(n1, n2);
        return 1LL * (n1 / commonGcd) * n2;
    }
}
```






