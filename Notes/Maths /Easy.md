# CONCEPT
> Process digits from right to left using `% 10` to extract the last digit and `/ 10` to discard it from the number. The loop runs until the number hits 0

```cpp
while (number > 0)
{
    int lastDdigit = number % 10;
    number = number / 10;
}
```
__Time:O(log N) & Space:O(1)__ 

__Mistakes__ Modifying the original input variable directly when its initial value is required later in the problem

# Extra Problems

## Count Digits
> Keep a counter inside the loop of digit extraction 

## Reverse a Number
> Extracting the last digit and appending it in `reverseDigit` using `reverseDigit = reverseDigit * 10 + digit` and discard it from the number. Repeat until the number becomes `0`  

```cpp
int reverseDigit(int number)
{
	int rev = 0;
	while (number > 0)
	{
	    int lastDigit = number % 10;
	    rev = rev * 10 + digit;
	    number /= 10;
	}
	return rev;
}
``` 
__Time:O(log N) & Space:O(1)__ 

## Armstrong Check: Armstrong means sum of cubes of each digit == original number
> In digit extraction loop just take cube of each extracted digit and store in the sum and than compare the sum with original number

```cpp
bool isArmstrong(int number) {
    int original = number, sum = 0;
    while (number > 0) {
        int lastDigit = number % 10;
        sum += (lastDigit * lastDigit * lastDigit);
        number /= 10;
    }
    return original == sum;
}
```
__Time:O(log N) & Space:O(1)__  

