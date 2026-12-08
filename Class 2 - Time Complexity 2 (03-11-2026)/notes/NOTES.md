# Comprehensive Lecture Notes: Time Complexity 2
**Module**: Introduction to Problem Solving (IPS)  
**Track**: Data Structures & Algorithms  
**Topic**: Limitations of Asymptotic Notation, Machine Instruction Counting, and Moore's Voting Algorithm  
**Reference Video**: `Time_Complexity_2_-_Class_Scaler_Academy.mp4`  

---

## 1. The Blind Spots & Limitations of Big-$O$ Notation
Big-$O$ describes the rate of growth as $N \to \infty$. In practical software development, however, input sizes $N$ are bounded.

### Limitation 1: Asymptotic Superiority Does Not Guarantee Real-World Superiority
Consider two competing algorithms:
- **Algorithm A**: $f_A(N) = N^3 \implies O(N^3)$
- **Algorithm B**: $f_B(N) = 10^4 \cdot N^2 \sqrt{N} = 10^4 \cdot N^{2.5} \implies O(N^{2.5})$

Asymptotically, $O(N^{2.5})$ has a slower growth rate than $O(N^3)$. However, look at empirical execution for realistic inputs:

| Input Size ($N$) | Operations in Algorithm A ($N^3$) | Operations in Algorithm B ($10^4 N^{2.5}$) | Faster Algorithm |
| :--- | :--- | :--- | :--- |
| $N = 10$ | $10^3 = 1,000$ | $10^4 \times 10^2 \times \sqrt{10} \approx 316,227$ | **Algorithm A is $316\times$ faster!** |
| $N = 100$ | $100^3 = 1,000,000$ | $10^4 \times 10^4 \times 10 = 1,000,000,000$ | **Algorithm A is $1,000\times$ faster!** |
| $N = 1,000$ | $1,000^3 = 10^9$ | $10^4 \times 10^6 \times 31.62 \approx 3.16 \times 10^8$ | **Algorithm B finally wins!** |

> **Crucial Takeaway**: Algorithm A is dramatically faster for all $N < 1000$ because the huge constant factor ($10^4$) of Algorithm B dominates until the crossover point. Big-$O$ notation completely ignores this!

---

### Limitation 2: Indifference to Multiplicative Constants
Consider three algorithms with identical Big-$O$:
1. $f_1(N) = N^2 + 5N + 100 \implies O(N^2)$
2. $f_2(N) = 100 N^2 + 30 N \sqrt{N} \implies O(N^2)$
3. $f_3(N) = 10000 N^2 + 10 \log N + 3000 \implies O(N^2)$

All three are categorized as $O(N^2)$. Yet for $N = 10^4$:
- $f_1(10^4) \approx 10^8$ operations $\implies 1.0\text{ second}$ (Accepted).
- $f_3(10^4) \approx 10^{12}$ operations $\implies 10,000\text{ seconds}$ (**Massive TLE**)!

---

## 2. Why TLE Happens: Hardware & Instruction-Level Counting
When online platforms evaluate your code:
- The cloud server assigns a sandbox process limited to 1 CPU thread running at $\approx 1\text{ GHz}$.
- $1\text{ GHz} = 10^9\text{ machine cycles/second}$.

### Detailed Assembly Instruction Breakdown
Consider the count-of-factors loop:
```cpp
int count = 0;                  // Inst 1: mov [count], 0
for (int i = 1; i <= N; i++) {  // Inst 2: mov [i], 1; Inst 3: cmp [i], [N]; Inst 4: jg exit
    if (N % i == 0)             // Inst 5: mov eax, [N]; Inst 6: idiv [i]; Inst 7: cmp edx, 0; Inst 8: jne skip
        count++;                // Inst 9: inc [count]
}                               // Inst 10: inc [i]; Inst 11: jmp loop_start
return count;                   // Inst 12: mov eax, [count]; Inst 13: ret
```

- Each iteration executes $\approx 5$ to $10$ low-level machine instructions.
- Therefore:
  $$\text{Max Iterations in } 1\text{ second} = \frac{10^9\text{ CPU instructions/sec}}{10\text{ instructions/iteration}} = \mathbf{10^8\text{ iterations/second}}$$

---

## 3. Data Structure Review: Arrays
An array is a contiguous, fixed-size sequence of elements of the same data type.
- Memory allocation:
  $$\text{Memory Allocated} = N \times \text{sizeof}(\text{type})$$
  For an `int` array of size $N$: $4 \times N\text{ bytes}$.
- **Direct Memory Addressing**:
  $$\text{Address}(arr[i]) = \text{Base Address} + i \times \text{sizeof}(\text{type})$$
  Because calculation of address is purely arithmetic, accessing any element $arr[i]$ is strictly $O(1)$ time.

---

## 4. The Majority Element Problem
**Problem**: Given an array `arr` of size $N$, find the majority element. A majority element is an element that appears strictly more than $\lfloor N/2 \rfloor$ times. If no such element exists, return $-1$.

### Example Walkthroughs:
- `arr = [1, 1, 2, 1, 3, 5, 1]` ($N = 7$):
  - Frequencies: $1 \to 4, 2 \to 1, 3 \to 1, 5 \to 1$.
  - Threshold: $\lfloor 7/2 \rfloor = 3$.
  - Frequency of $1$ is $4 > 3 \implies$ **Majority is 1**.
- `arr = [2, 13]` ($N = 2$):
  - Frequencies: $2 \to 1, 13 \to 1$.
  - Threshold: $\lfloor 2/2 \rfloor = 1$.
  - Neither frequency $> 1 \implies$ **Return -1**.

---

### 4.1 Approach 1: Brute Force Nested Scan
```java
public int majorityElementBruteForce(int[] nums) {
    int n = nums.length;
    for (int i = 0; i < n; i++) {
        int cnt = 0;
        for (int j = 0; j < n; j++) {
            if (nums[j] == nums[i]) {
                cnt++;
            }
        }
        if (cnt > n / 2) {
            return nums[i];
        }
    }
    return -1;
}
```
- **Time Complexity**: $O(N^2)$.
- **Space Complexity**: $O(1)$.
- **TLE Analysis**: For $N = 10^5$, operations $= (10^5)^2 = 10^{10} > 10^8 \implies$ Time required $\approx 100\text{ seconds}$ (**TLE**).

---

### 4.2 Approach 2: Frequency Hash Map
```java
public int majorityElementHashMap(int[] nums) {
    int n = nums.length;
    Map<Integer, Integer> freq = new HashMap<>();
    for (int x : nums) {
        freq.put(x, freq.getOrDefault(x, 0) + 1);
        if (freq.get(x) > n / 2) {
            return x;
        }
    }
    return -1;
}
```
- **Time Complexity**: $O(N)$ average time.
- **Space Complexity**: $O(N)$ auxiliary memory (storing up to $N$ keys).

---

### 4.3 Approach 3: Boyer-Moore Voting Algorithm (Optimal)
#### Intuition: The Battle of Cancellation
Imagine an arena where every element votes for itself. Whenever two distinct elements meet, they destroy/cancel each other.  
Because the majority element appears strictly more than $N/2$ times ($> 50\%$ of the population), even if all non-majority elements combine forces and cancel out majority elements on a $1$-to-$1$ basis, the majority element will still have at least one survivor standing!

#### Step-by-Step Algorithm:
1. **Pass 1: Elect Candidate**:
   - Maintain `candidate` and `count = 0`.
   - Iterate through array:
     - If `count == 0`: set `candidate = nums[i]` and `count = 1`.
     - Else if `nums[i] == candidate`: `count++`.
     - Else: `count--` (cancel one pair).
2. **Pass 2: Verify Candidate**:
   - Re-iterate through the array to count the actual occurrences of `candidate`.
   - If `actualCount > n / 2`, return `candidate`.
   - Else return `-1`.

#### Complete Implementation:
```java
public int majorityElement(int[] nums) {
    int n = nums.length;
    int count = 0;
    int candidate = 0;
    
    // Pass 1: Find candidate
    for (int i = 0; i < n; i++) {
        if (count == 0) {
            candidate = nums[i];
            count = 1;
        } else if (nums[i] == candidate) {
            count++;
        } else {
            count--;
        }
    }
    
    // Pass 2: Verify candidate
    int actualCount = 0;
    for (int i = 0; i < n; i++) {
        if (nums[i] == candidate) {
            actualCount++;
        }
    }
    
    if (actualCount > n / 2) {
        return candidate;
    }
    return -1;
}
```

#### Complexity Analysis:
- **Time Complexity**: $O(N) + O(N) = O(N)$.
- **Space Complexity**: $O(1)$ auxiliary space.
- For $N = 10^5$: Operations $\approx 2 \times 10^5 \ll 10^8 \implies$ Runs in $\approx 2\text{ ms}$!
