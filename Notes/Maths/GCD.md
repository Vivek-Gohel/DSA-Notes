# GCD (Greatest Common Divisor)
> Largest divisor of two numbers

# Find GCD 
> Bruteforce: We iterate through all numbers from 1 to the minimum of the two input numbers, checking if each number is a common factor of both input numbers. If a number is a common factor, we update our gcd variable to that number. gcd will hold the greatest common divisor of the two input numbers at the end

## Dry Run:- 

![alt text](images/image.png)

```cpp
int bruteForceApproachFindGCD(int n1, int n2)
{
	int gcd = 1; // We start from 1 because the GCD of any two numbers is at least 1
    for (int i = 1; i <= min(n1, n2); i++) 
    { 
		if(n1 % i == 0 && n2 % i == 0)  // Check if i is a common factor of both n1 and n2
			gcd = i;  
    }
	return gcd;
}
```
__Time:O(min(n1,n2)) & Space:O(1)__ 

> Better: Instead of checking from `1` to `min(A, B)`, start from `min(A, B)` and move backwards to `1`. The first common divisor found is automatically the greatest common divisor, so we can return immediately

```cpp
int betterApproachFindGCD(int n1, int n2)
{
    for (int i = min(n1, n2); i >= 1 ; i++) 
    { 
		if(n1 % i == 0 && n2 % i == 0)  // Check if i is a common factor of both n1 and n2
			return i; 
    }
	// return 1 if no greatest common divisor (gcd) found as the GCD of any two numbers is at least 1
	return 1;
}
```
__Time:O(min(n1,n2)) & Space:O(1)__ 

> Optimal: Euclidean Algorithm - Repeatedly modulo the smaller number from the larger number until one of them becomes 0. Once one becomes 0, the other is the GCD of the original numbers

```cpp
int optimalApproachfindGcd(int a, int b) {

    while(a > 0 && b > 0)  // Continue loop as long as both a and b are greater than 0
    {    
        if(a > b) 
            a = a % b; 
            
        else 
            b = b % a;    
    }
    // If a becomes 0 return b as the GCD
    if(a == 0) 
        return b;
    
    // If b becomes 0 return a as the GCD
    return a;
}
```
__Time:O(log(min(n1,n2))) & Space:O(1)__ 

## Why Time Complexity: O(log(min(a, b))) has "min(a, b)" and not "max(a, b)" in Optimal Approach ?
> Suppose a = 1000000000, b = 5. The algorithm never performs work proportional to 1000000000. Instead, after the first modulo: 1000000000 % 5 = 0 . And the problem becomes: gcd(0, 5) . So the running time depends on the smaller number, because the larger one is reduced very quickly






