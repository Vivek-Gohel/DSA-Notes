### Print N to 1 in Linear form 
- Print value of N and call again with N-1 till N reaches 0

```cpp
void solve(int n)
{
    if (n < 1) // Base Case 
	    return;     
    
    cout << n << " ";  
    solve(n - 1);
}

int main()
{
    int n;
    cin >> n; 
    solve(n);
}

// Time: O(N)
// Space: O(N) Stack space used in recursive calls
```
### Print 1 to N using Backtracking  (without using `i+1`  or `i++`)
- Instead of printing while going down the recursive calls, print while returning (backtracking) 
- Recursive calls move towards the base case and printing happens after recursion returns

```cpp
void solve(int n)
{
    if (n < 1) // Base Case 
	    return;     
	    
    solve(n - 1);    
    cout << n << " ";  
}

int main()
{
    int n;
    cin >> n; 
    solve(n);
}
// Time: O(N) 
// Space: O(N) 
```

### Print Sum of N numbers using Parameter Way 
- The calculation happens on the way down. The answer is carried in the function argument as the calls push onto the stack
```cpp
int sum(int n, int currentSum)
{
    // Base Case 
    if (n == 0) 
        return currentSum;

    return sum(n - 1, currentSum + n);
}

int main()
{
    int n;
    cin >> n;
    cout << sum(n, 0);
}
// Time: O(N) 
// Space: O(N) 
```
### Print Sum of N numbers using  Functional Way 
- The calculation happens on the return trip. The answer is built as the function calls pop off the stack
```cpp
int sum(int n)
{
    // Base Case 
    if (n == 0) 
        return 0;

    return n + sum(n-1);
}

int main()
{
    int n;
    cin >> n;
    cout << sum(n);
}
// Time: O(N) 
// Space: O(N) 
```
### Print Reverse of Array 
```cpp
void reverse(int left, int right, int *arr)
{
    if(left > right)
        return;
        
    swap(arr[left], arr[right]);
    reverse(left + 1, right - 1, arr);
}
int main()
{
    int arr[5] = {1,3,6,2,4};
    reverse(0, 4, arr);
}
// Time: O(N) 
// Space: O(N) 
```
### Check Palindrome String without using left and right pointers
- Instead of reversing and than comparing, compare `left` and `right` value along the way till half
- We will use `n-index-1` instead `right` pointer 
```cpp
bool isPalindrome(int index, string &str)
{
    if(index >= str.size() / 2)
        return true;
        
    if(str[index] != str[str.size() - index - 1]) 
        return false;
    
    return isPalindrome(index + 1, str);
}
int main()
{
    string str = "madam";
    
    if (isPalindrome(0, str))
        cout << "YES";
    else
        cout << "NO";
}
// Time: O(N) 
// Space: O(N)
/*
Why used "string &str" while passing instead of only "string str" ?
- **The Problem:** Passing `string str` copies the entire string, making N/2 calls means your space complexity secretly balloons to O(N^2) due to copying overhead
- **The Fix:** Add an ampersand `&` to pass it by reference: `string &str`. Now it passes a pointer to the original string, keeping space complexity at O(N) stack depth

Why O(N) and not O(N/2) ?
- An algorithm that loops from `1` to `N`: O(N)
- An algorithm that loops from `1` to `N/2`: O(N)
- An algorithm that loops from `1` to `N/100`: O(N)
They are all linear. The only time the complexity shifts out of O(N) is if you are cutting the search space in half, which would make it O(log N) 
*/
```
### Give the nth value of Fibonacci Series 
- Each state splits into two independent recursive paths representing the previous two states. The final result is the sum of these branches evaluated sequentially as the stack unwinds
```cpp
int countFibonacci(int n)
{
    if(n==0) return 0; // first value of series
    if(n==1) return 1; // second value of series
    
    return countFibonacci(n-1) + countFibonacci(n-2);
}
int main()
{
    int n;
    cin >> n;
    cout << countFibonacci(n);
}
// Time: O(2^N) Two function calls further expands to 4 function calls and so on which makes worst-case time complexity to be exponential in nature
// Space: O(N) 
```