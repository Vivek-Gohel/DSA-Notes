## [Count Digits]()

__Optimal__ **DIGIT EXTRACTION** Initialize a counter to 0. Repeatedly extract the last digit using n % 10 and increment the counter. Remove the last digit using n /= 10 and continue until n becomes 0. Finally, return the counter.

__Time:O(log N) & Space:O(1)__ 

```cpp
class Solution {
public:
    int countDigits(int n) {
        int count = 0;
        while(n > 0)
        {
            int digit = n % 10;
            count++;
            n /= 10;
        }
        return count;
    }
};
```

---

## [Reverse a Number]()

__Optimal__ **DIGIT EXTRACTION** Initialize rev to 0. Repeatedly extract the last digit using number % 10 and append it to the reversed number by multiplying rev by 10 and adding the extracted digit. Remove the last digit from the original number using number /= 10 and continue until number becomes 0. Finally, return rev.

__Time:O(log N) & Space:O(1)__ 

```cpp
int reverseDigit(int number)
{
	int rev = 0;
	while (number > 0)
	{
	    int lastDigit = number % 10;
	    rev = rev * 10 + lastDigit;
	    number /= 10;
	}
	return rev;
}
``` 

---

## [Finding all Divisors]()

__Bruteforce__ Check every number from `1` to `N` . If `N % i == 0`, then `i` is a divisor

__Time:O(N) & Space:O(1)__ 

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

---

## [Check Prime Number]()
__Optimal__ Count the number of divisors. If the total number of divisors is exactly 2, then the number is prime else not.

__Time:O(√N) & Space:O(1)__

---

## [Find GCD of two numbers]()

__Bruteforce__ Check every number from 1 to the smaller of the two given numbers and find the largest number that divides both numbers completely. Store and return the largest common divisor found.

__Time:O(min(n1,n2)) & Space:O(1)__ 

```cpp
int bruteForceApproachFindGCD(int n1, int n2)
{
	int gcd = 1; 
    for (int i = 1; i <= min(n1, n2); i++) 
    { 
		if(n1 % i == 0 && n2 % i == 0)  
			gcd = i;  
    }
	return gcd;
}
```

__Better__ Instead of checking from `1` to `min(A, B)`, Start checking from the smaller of the two numbers and move backwards towards 1. The first number that divides both numbers completely is the GCD, so return it immediately.

__Time:O(min(n1,n2)) & Space:O(1)__ 

```cpp
int betterApproachFindGCD(int n1, int n2)
{
    for (int i = min(n1, n2); i >= 1 ; i++) 
    { 
		if(n1 % i == 0 && n2 % i == 0)  
			return i; 
    }
	return 1;
}
```

__Optimal__ **EUCLIDEAN ALGORITHM** Repeatedly replace the larger number with the remainder obtained by dividing it by the smaller number. Continue until one of the numbers becomes 0. The other non-zero number is the GCD.

__Time:O(log(min(n1,n2))) & Space:O(1)__ 

```cpp
int optimalApproachfindGcd(int a, int b) {

    while(a > 0 && b > 0)  
    {    
        if(a > b) 
            a = a % b; 
            
        else 
            b = b % a;    
    }
    if(a == 0) 
        return b;

    return a;
}

/*
Q) Why Time Complexity: O(log(min(a, b))) has "min(a, b)" and not "max(a, b)" in Optimal Approach ?
A) Suppose a = 1000000000, b = 5. The algorithm never performs work proportional to 1000000000. Instead, after the first modulo: 1000000000 % 5 = 0 . And the problem becomes: gcd(0, 5) . So the running time depends on the smaller number, because the larger one is reduced very quickly
*/
```

---

## [Find LCM of two numbers]()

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

__Optimal__ **EUCLIDEAN ALOGORITHM** Using GCD - First, calculate the GCD of both numbers using the Euclidean Algorithm. Then divide the first number by the GCD and multiply it by the second number to get the LCM.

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

---













