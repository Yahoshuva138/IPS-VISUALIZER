# Comprehensive Lecture Notes: Space Complexity & Memory Management
**Module**: Introduction to Problem Solving (IPS)  
**Track**: Data Structures & Algorithms  
**Topic**: Space Complexity, Call Stack Execution, Heap Allocation, and Java Reference Semantics  
**Reference Video**: `Space_Complexity_&_Memory_Management_-_Class_Scaler_Academy.mp4`  

---

## 1. Defining Space Complexity
### 1.1 The Formal Definition
**Space Complexity** is the **maximum extra (auxiliary) memory space** utilized by an algorithm at **any single instant in time** during its execution.

### 1.2 The Three Components of Memory
When analyzing a program, memory is divided into three distinct buckets:
1. **Input Space**: Memory consumed by the problem inputs (e.g., an input array of size $N$ provided to the function).
2. **Algorithm / Auxiliary Space**: Extra memory explicitly allocated by the algorithm to solve the problem (e.g., helper arrays, hash maps, call stack frames).
3. **Output Space**: Memory required to store the returned answer.

> **Crucial Rule**: When interviewers and competitive platforms ask for "Space Complexity", they strictly refer to **Auxiliary Space** (Extra Space) unless explicitly stated otherwise.

#### Example: Finding Maximum Element in Array
```java
public int maxArr(int[] arr, int N) {
    int ans = arr[0];                    // 4 bytes
    for (int i = 1; i < N; i++) {       // 4 bytes (loop index)
        ans = Math.max(ans, arr[i]);
    }
    return ans;
}
```
- **Input Space**: $O(N)$ (the input array `arr` of size $N$).
- **Auxiliary Space**: $O(1)$ (only primitive variables `ans` and `i`).
- **Verdict**: The Space Complexity is **$O(1)$**.

---

## 2. Primitive Data Types & Physical RAM Footprints
In 32-bit and 64-bit systems, the fundamental data type sizes are standardized:

| Data Type | Bit Width | Size in Bytes | Range / Value Representation |
| :--- | :--- | :--- | :--- |
| `boolean` | 8 bits | **1 byte** | `true` or `false` |
| `byte` | 8 bits | **1 byte** | $-128$ to $127$ |
| `char` | 16 bits (Java) | **2 bytes** | Unicode characters ($0$ to $65,535$) |
| `int` | 32 bits | **4 bytes** | $-2 \times 10^9$ to $2 \times 10^9$ ($-2^{31}$ to $2^{31}-1$) |
| `float` | 32 bits | **4 bytes** | IEEE 754 single-precision float |
| `long` | 64 bits | **8 bytes** | $-9 \times 10^{18}$ to $9 \times 10^{18}$ ($-2^{63}$ to $2^{63}-1$) |
| `double` | 64 bits | **8 bytes** | IEEE 754 double-precision float |
| `Reference / Pointer` | 32/64 bits | **4 / 8 bytes** | Heap memory address pointer |

---

## 3. Memory Limit Exceeded (MLE) Mathematics
Competitive programming platforms impose a strict RAM cap: **$256\text{ MB}$** (sometimes $512\text{ MB}$).

### Unit Conversion Reference:
- $1\text{ Byte} = 8\text{ bits}$
- $1\text{ Kilobyte (KB)} \approx 10^3\text{ Bytes}$ (or $1024\text{ Bytes}$)
- $1\text{ Megabyte (MB)} \approx 10^6\text{ Bytes}$ (or $1024 \times 1024\text{ Bytes}$)
- $1\text{ Gigabyte (GB)} \approx 10^9\text{ Bytes}$

### Sizing Examples:
#### Case A: Long Array of Size $10^8$
$$\text{Memory} = 10^8 \times 8\text{ bytes} = 800 \times 10^6\text{ bytes} \approx 800\text{ MB}$$
- Comparison: $800\text{ MB} > 256\text{ MB}$ limit.
- Result: **Memory Limit Exceeded (MLE)**!

#### Case B: Int Array of Size $10^7$
$$\text{Memory} = 10^7 \times 4\text{ bytes} = 40 \times 10^6\text{ bytes} \approx 40\text{ MB}$$
- Comparison: $40\text{ MB} < 256\text{ MB}$ limit.
- Result: **Fits safely in memory**.

#### Case C: 2D Matrix of Size $1000 \times 1000$ (`int`)
$$\text{Memory} = 10^3 \times 10^3 \times 4\text{ bytes} = 4 \times 10^6\text{ bytes} = 4\text{ MB}$$
- Result: **Extremely safe**.

---

## 4. The Stack Data Structure & The Call Stack
### 4.1 The Stack Data Structure
A Stack is a linear data structure following the **LIFO (Last In, First Out)** principle:
- **Push**: Add an element to the top.
- **Pop**: Remove the element currently at the top.
- Real-life analogies: A spring-loaded stack of cafeteria trays, a stack of books, a stack of plates.

### 4.2 The Runtime Call Stack
Whenever a function is invoked, the operating system / runtime allocates an **Activation Record (Stack Frame)** on the Call Stack.

#### Stack Frame Contents:
1. Return address (where execution should resume in the caller after return).
2. Function input arguments.
3. Local primitive variables.
4. Local reference variables.

### 4.3 Sequential Function Calls vs Nested Calls
Consider this sequential execution:
```java
static int add(int x, int y) { return x + y; }
static int product(int x, int y) { return x * y; }
static int subtract(int x, int y) { return x - y; }

public static void main() {
    int x = 10, y = 20;
    int temp1 = add(x, y);
    int temp2 = product(x, y);
    int temp3 = subtract(x, y);
    System.out.println(temp1 + temp2 + temp3);
}
```

#### Step-by-Step Call Stack Lifecycle:
1. `main()` frame is pushed: holds `x = 10, y = 20, temp1, temp2, temp3`.
2. `add(x, y)` is invoked: `add()` frame is pushed above `main()`. Stack depth = 2.
3. `add()` computes `10 + 20 = 30`, returns to `main()`. **`add()` frame is popped and destroyed!** Stack depth drops to 1.
4. `product(x, y)` is invoked: `product()` frame is pushed above `main()`. Stack depth = 2.
5. Returns `200`. **`product()` frame is popped and destroyed!** Stack depth drops to 1.
6. `subtract(x, y)` is invoked: `subtract()` frame is pushed. Stack depth = 2.
7. Returns `-10`. **`subtract()` frame is popped!** Stack depth drops to 1.
8. `main()` prints $30 + 200 + (-10) = 220$ and terminates.

> **Key Rule**: Because sequential function calls pop their frames before the next function is invoked, the peak stack depth never exceeds 2 frames. The auxiliary space for sequential calls is **$O(1)$**!

---

## 5. Memory Architecture: Stack vs. Heap
In managed environments (Java, C#, Go):

| Feature | Stack Memory | Heap Memory |
| :--- | :--- | :--- |
| **Storage** | Primitive values, reference variables, call frames | Actual objects, arrays, instance fields |
| **Allocation** | Automatically handled by CPU stack pointer | Explicitly allocated at runtime via `new` |
| **Deallocation** | Instantaneous when function frame returns | Asynchronous Garbage Collection (GC) |
| **Speed** | Blazing fast (contiguous L1/L2 cache locality) | Slower (requires pointer dereference) |
| **Sharing** | Thread-private (isolated per thread) | Thread-shared (accessible by all threads) |

---

## 6. The Java Parameter Passing Model: Pass-by-Value Traps

### Case 1: Mutating Array Elements Inside Function
```java
static void modifyArray(int[] a) {
    System.out.println("Inside modifyArray: " + a); // Prints #9k
    a[1] = 5; // Modifies the object in the Heap!
}

public static void main(String[] args) {
    int[] ar = new int[3];
    ar[0] = 90;
    ar[1] = 50;
    System.out.println("Before: " + ar[1]); // 50
    modifyArray(ar);
    System.out.println("After: " + ar[1]);  // 5!
}
```
- **Why it changes**: The reference address (`#9k`) is copied by value. Both `ar` (in `main`) and `a` (in `modifyArray`) point to the **same heap memory block**. Mutating `a[1]` modifies the shared object.

---

### Case 2: Reassigning the Reference Variable (The Classic Exam Trap!)
```java
static void reassignArray(int[] a) {
    a = new int[1]; // Allocated new block at #5k in Heap!
    a[0] = 100;
}

public static void main(String[] args) {
    int[] a = {10, 20, 30}; // Allocated at #7k in Heap
    reassignArray(a);
    System.out.println("Value of a[0]: " + a[0]); // Prints 10, NOT 100!
}
```
- **Why it DOES NOT change**:
  1. `main()` has a local variable `a` pointing to address `#7k`.
  2. When calling `reassignArray(a)`, the address `#7k` is copied into the function parameter `a`.
  3. Inside `reassignArray`, executing `a = new int[1]` changes the **local copy** of the reference variable to point to `#5k`.
  4. The caller's variable `a` in `main()` continues to point to `#7k`.
  5. Therefore, `a[0]` in `main` remains untouched: **$10$**!
