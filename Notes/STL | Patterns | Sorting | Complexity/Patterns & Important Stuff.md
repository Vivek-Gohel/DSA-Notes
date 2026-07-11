# ── POINTERS ──
> A **pointer** is a variable that stores the **memory address** of another variable
> Declared with `*`, address-of operator is `&`, dereference with `*`

```cpp
int num = 10;
int *ptr = &num;  // ptr stores the address of num

cout << num;   // 10     — value of num
cout << &num;  // 0x...  — address of num
cout << ptr;   // 0x...  — same address stored in ptr
cout << *ptr;  // 10     — dereference: value at that address

// Modify through pointer
*ptr = 20;
cout << num;   // 20 — num changed via pointer
```

---

# Pointer Arithmetic
> Incrementing a pointer moves the pointer to next stored value address 
> Works naturally with arrays since they are contiguous in memory

```cpp
int arr[5] = {1, 2, 3, 4, 5};
int *arrPtr = arr;  // points to arr[0]

for (int i = 0; i < 5; i++)
    cout << *(arrPtr + i) << " ";
// Output: 1 2 3 4 5

// arr[i] and *(arr + i) are exactly equivalent
```

---

# Dynamic Memory Allocation
> Allocate memory at **runtime** using `new` — stored on the **heap**
> Must free with `delete` / `delete[]` to avoid **memory leaks**
> Use when size is unknown at compile time, or data is too large for the stack

```cpp
// Single value
int *dynamicPtr = new int;
*dynamicPtr = 30;
cout << *dynamicPtr;  // 30
delete dynamicPtr;    // free memory — use delete (not delete[]) for single value

// Dynamic array with user-defined size
int size;
cin >> size;
int *dynamicArray = new int[size];

for (int i = 0; i < size; i++)
    cin >> dynamicArray[i];

for (int i = 0; i < size; i++)
    cout << dynamicArray[i] << " ";

delete[] dynamicArray;  // use delete[] for arrays
```

# Stack vs Heap 
> Stack memory is limited and auto-managed. Heap memory is larger, manually managed with `new` / `delete`

---

## Pattern 1 — Square Pattern

```cpp
for (int i = 0; i < 5; i++) {
    for (int j = 0; j < 5; j++)
        cout << "* ";
    cout << endl;
}
// * * * * *
// * * * * *
// * * * * *
// * * * * *
// * * * * *
```

---

## Pattern 2 — Right-Angled Triangle

```cpp
for (int i = 0; i < 5; i++) {
    for (int j = 0; j <= i; j++)
        cout << "* ";
    cout << endl;
}
// *
// * *
// * * *
// * * * *
// * * * * *
```

---

## Pattern 3 — Inverted Right-Angled Triangle (Numbers)

- Inner loop prints `j` — so each row prints `1, 2, 3 ... i`

```cpp
for (int i = 1; i <= 5; i++) {
    for (int j = 1; j <= i; j++)
        cout << j << " ";
    cout << endl;
}
// 1
// 1 2
// 1 2 3
// 1 2 3 4
// 1 2 3 4 5
```

---

## Pattern 4 — Right-Angled Triangle with Row Number

- Inner loop prints `i` — so each row is filled with its row number

```cpp
for (int i = 1; i <= 5; i++) {
    for (int j = 1; j <= i; j++)
        cout << i << " ";
    cout << endl;
}
// 1
// 2 2
// 3 3 3
// 4 4 4 4
// 5 5 5 5 5
```

---

## Pattern 5 — Inverted Triangle with Resetting Numbers

- Each row starts from 1 again — formula: `j - i + 1`

```cpp
for (int i = 1; i <= 5; i++) {
    for (int j = i; j <= 5; j++)
        cout << j - i + 1 << " ";
    cout << endl;
}
// 1 2 3 4 5
// 1 2 3 4
// 1 2 3
// 1 2
// 1
```

---

## Pattern 6 — Triangle with Stars (Pyramid)

- Spaces decrease as `i` grows, stars = `(i * 2) - 1`

```cpp
for (int i = 1; i <= 5; i++) {
    for (int spaces = 5 - i; spaces > 0; spaces--)
        cout << "  ";
    for (int stars = 1; stars < (i * 2); stars++)
        cout << "* ";
    cout << endl;
}
//         *
//       * * *
//     * * * * *
//   * * * * * * *
// * * * * * * * * *
```

---

## Pattern 7 — Inverted Triangle with Stars

- Spaces increase as `i` grows; formula produces odd descending star counts: 9, 7, 5, 3, 1

```cpp
for (int i = 1; i <= 5; i++) {
    for (int spaces = 1; spaces < i; spaces++)
        cout << "  ";
    // Formula produces odd counts of descending stars: 9, 7, 5, 3, 1
    for (int stars = (10 - i); stars >= i; stars--)
        cout << "* ";
    cout << endl;
}
// * * * * * * * * *
//   * * * * * * *
//     * * * * *
//       * * *
//         *
```

---

## Pattern 8 — Diamond Pattern

- Top half = Pattern 6, Bottom half = Pattern 7

```cpp
// Top Half
for (int i = 1; i <= 5; i++) {
    for (int spaces = 5 - i; spaces > 0; spaces--)
        cout << "  ";
    for (int stars = 1; stars < (i * 2); stars++)
        cout << "* ";
    cout << endl;
}
// Bottom Half
for (int i = 1; i <= 5; i++) {
    for (int spaces = 1; spaces < i; spaces++)
        cout << "  ";
    for (int stars = (10 - i); stars >= i; stars--)
        cout << "* ";
    cout << endl;
}
//         *
//       * * *
//     * * * * *
//   * * * * * * *
// * * * * * * * * *
// * * * * * * * * *
//   * * * * * * *
//     * * * * *
//       * * *
//         *
```

---

## Pattern 9 — Hourglass Pattern

- Top: growing triangle, Bottom: shrinking triangle

```cpp
// Top — growing
for (int i = 0; i < 5; i++) {
    for (int j = 0; j <= i; j++)
        cout << "* ";
    cout << endl;
}
// Bottom — shrinking
for (int i = 5; i > 0; i--) {
    for (int j = 1; j < i; j++)
        cout << "* ";
    cout << endl;
}
// *
// * *
// * * *
// * * * *
// * * * * *
// * * * *
// * * *
// * *
// *
```

---

## Pattern 10 — Binary Triangle Pattern

- Odd rows start with `1`, even rows start with `0`
- `val = 1 - val` flips between 0 and 1 each column

```cpp
for (int i = 1; i <= 7; i++) {
    int val = (i % 2 == 0) ? 0 : 1;  // even row starts 0, odd starts 1
    for (int j = 0; j < i; j++) {
        cout << val;
        val = 1 - val;  // flip between 0 and 1
    }
    cout << endl;
}
// 1
// 01
// 101
// 0101
// 10101
// 010101
// 1010101
```

---

## Pattern 11 — Number Crown Pattern

- Left side: `1 to i`, Middle: spaces, Right side: `i down to 1`

```cpp
int totalColumns = 8;
for (int i = 1; i <= 4; i++) {
    // Left numbers
    for (int j = 1; j <= i; j++)
        cout << j << " ";
    // Middle spaces
    for (int spaces = i + 1; spaces <= totalColumns - i; spaces++)
        cout << "  ";
    // Right numbers (mirror)
    for (int j = i; j >= 1; j--)
        cout << j << " ";
    cout << endl;
}
// 1             1
// 1 2         2 1
// 1 2 3     3 2 1
// 1 2 3 4 4 3 2 1
```

---

## Pattern 12 — Alphabet Triangle

- Each row prints letters A, B, C ... up to the current row count

```cpp
for (int i = 1; i <= 5; i++) {
    for (int j = 0; j < i; j++)
        cout << char('A' + j) << " ";
    cout << endl;
}
// A
// A B
// A B C
// A B C D
// A B C D E
```

---

## Pattern 13 — Alphabet Row Triangle

- Each row is filled with a single letter that changes per row

```cpp
for (int i = 0; i < 5; i++) {
    for (int j = 0; j <= i; j++)
        cout << char('A' + i) << " ";
    cout << endl;
}
// A
// B B
// C C C
// D D D D
// E E E E E
```

---

## Pattern 14 — Alpha-Hill Pattern

- Increasing letters up to the middle, then decreasing — mirrored pyramid
- Spaces align it to a triangle shape

```cpp
for (int i = 1; i <= 4; i++) {
    for (int spaces = 5 - i; spaces > 0; spaces--)
        cout << " ";
    // Increasing: A B C...
    for (int j = 0; j < i; j++)
        cout << char('A' + j);
    // Decreasing: ...C B A (mirror, skip center)
    for (int j = 1; j < i; j++)
        cout << char('A' + i - j - 1);
    cout << endl;
}
//    A
//   ABA
//  ABCBA
// ABCDCBA
```

---

## Pattern 15 — Symmetric Void Pattern

- Top: inverted pyramid with hollow middle (void grows)
- Bottom: upright pyramid with hollow middle (void shrinks)

```cpp
// Top inverted pyramid void
for (int i = 0; i < 5; i++) {
    for (int stars = 5 - i; stars > 0; stars--)
        cout << "* ";
    for (int spaces = 0; spaces < i * 2; spaces++)
        cout << "  ";
    for (int stars = 5 - i; stars > 0; stars--)
        cout << "* ";
    cout << endl;
}
// Bottom upright pyramid void
for (int i = 0; i < 5; i++) {
    for (int j = 0; j <= i; j++)
        cout << "* ";
    for (int spaces = 0; spaces < (5 - i) * 2 - 2; spaces++)
        cout << "  ";
    for (int j = 0; j <= i; j++)
        cout << "* ";
    cout << endl;
}
// * * * * * * * * * 
// * * * *   * * * *
// * * *       * * *
// * *           * *
// *               *
// * *           * *
// * * *       * * *
// * * * *   * * * *
// * * * * * * * * * 
```

---

## Pattern 16 — Number Grid Pattern (Min Distance)

- Each cell shows its **minimum distance** from any border edge
- `gridSize = n * 2 - 1`

```cpp
int gridSize = 7; // 4 * 2 - 1
for (int i = 0; i < gridSize; i++) {
    for (int j = 0; j < gridSize; j++) {
        int distTop    = i;
        int distLeft   = j;
        int distBottom = (gridSize - 1) - i;
        int distRight  = (gridSize - 1) - j;
        int minDist    = min(min(distTop, distLeft), min(distBottom, distRight));
        cout << minDist << " ";
    }
    cout << endl;
}
// 0 0 0 0 0 0 0
// 0 1 1 1 1 1 0
// 0 1 2 2 2 1 0
// 0 1 2 3 2 1 0
// 0 1 2 2 2 1 0
// 0 1 1 1 1 1 0
// 0 0 0 0 0 0 0
```

---

## Pattern 17 — Concentric Square Pattern

- Same logic as Pattern 16 but prints `n - minDist` instead
- Creates a square that counts down from the outermost ring inward

```cpp
int n = 4;
int targetSize = 7; // n * 2 - 1
for (int i = 0; i < targetSize; i++) {
    for (int j = 0; j < targetSize; j++) {
        int distTop    = i;
        int distLeft   = j;
        int distBottom = (targetSize - 1) - i;
        int distRight  = (targetSize - 1) - j;
        int minDist    = min(min(distTop, distLeft), min(distBottom, distRight));
        cout << (n - minDist) << " ";
    }
    cout << endl;
}
// 4 4 4 4 4 4 4
// 4 3 3 3 3 3 4
// 4 3 2 2 2 3 4
// 4 3 2 1 2 3 4
// 4 3 2 2 2 3 4
// 4 3 3 3 3 3 4
// 4 4 4 4 4 4 4
```

