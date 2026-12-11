# GCD (Greatest Common Divisor)

# Find GCD of two numbers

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

__Optimal__ EUCLIDEAN ALGORITHM - Repeatedly replace the larger number with the remainder obtained by dividing it by the smaller number. Continue until one of the numbers becomes 0. The other non-zero number is the GCD.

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
```

## Why Time Complexity: O(log(min(a, b))) has "min(a, b)" and not "max(a, b)" in Optimal Approach ?
> Suppose a = 1000000000, b = 5. The algorithm never performs work proportional to 1000000000. Instead, after the first modulo: 1000000000 % 5 = 0 . And the problem becomes: gcd(0, 5) . So the running time depends on the smaller number, because the larger one is reduced very quickly






