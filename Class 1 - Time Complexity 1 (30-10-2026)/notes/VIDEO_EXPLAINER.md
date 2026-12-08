# 🎬 Comprehensive Video Lecture Explainer

> **Class Title:** IPS Class 01: Time Complexity 1 (Asymptotic Limits & Sqrt Decomposition)  
> **Source Video:** `Time_Complexity_1_-_Class_Scaler_Academy.mp4`  
> **Curriculum Unit:** Scaler School of Technology (SST) • Term 2  
> **Structure:** **All relevant programs are thoroughly explained FIRST**, followed by chronological lecture walkthroughs, whiteboard proofs, and homework solutions.

---

## ⚡ 1. MANDATORY: Programs Explained First (Code, Execution & Flow)


---

### 💻 Program 1: `CountFactors.java`
> **Source Directory:** [`../programs/01_CountFactors/`](../programs/01_CountFactors/)  
> **Core Purpose:** Count distinct positive factors of integer N up to 10^12 in O(sqrt(N)) time.


### Why this program exists:
The brute force approach loops `i = 1 to N`. If $N = 10^8$, that takes 100 million operations (around 163 milliseconds in Java). If $N = 10^{12}$, it takes $10^{12}$ operations (roughly 2.7 hours on a 3.0 GHz CPU!). In Scaler lab exams, the time limit per test case is strictly 1.0 second ($10^8$ operations rule).

### Algorithmic Invariant (Factor Pairing):
Any factor pair $(a, b)$ satisfies $a 	imes b = N$. If we order them such that $a \le b$, then:
$$a 	imes a \le a 	imes b = N \implies a^2 \le N \implies a \le \sqrt{N}$$
Therefore, **every single factor has a symmetric counterpart**, and the smaller factor $a$ is strictly bounded by $\sqrt{N}$.

### Step-by-Step Code Walkthrough:
1. **Loop Initialization:** Loop `i` starts at 1 and continues while `i * i <= N` (equivalently $i \le \sqrt{N}$).
2. **Divisibility Check:** If `N % i == 0`, we found a factor $a = i$.
3. **Center Square Symmetry Check:**
   - If `i == N / i` (e.g. $6 	imes 6 = 36$), it is a perfect square center. We increment `count += 1` to prevent counting 6 twice!
   - Otherwise, we increment `count += 2` because both $i$ and $N / i$ are valid distinct factors.
4. **Complexity:**
   - **Time:** $O(\sqrt{N})$. For $N = 10^{12}$, $\sqrt{N} = 10^6$ operations, which finishes in just **3.83 milliseconds** (over 700x speedup!).
   - **Auxiliary Space:** $O(1)$.


#### Verbatim Program Execution Output:
```text
Analyzing N = 36:
All Factors: [1, 2, 3, 4, 6, 9, 12, 18, 36] (9 total)
Optimal O(sqrt(N)) Time: 0.0011 ms vs Brute Force: 0.0020 ms

EXTREME TEST: N = 10^12 (1,000,000,000,000)
Optimal O(sqrt(N)) calculated 169 factors in 3.832 ms!
```

---

### 💻 Program 2: `PrimalityTest.java`
> **Source Directory:** [`../programs/02_PrimalityTest/`](../programs/02_PrimalityTest/)  
> **Core Purpose:** Determine whether an integer N is prime in strictly O(sqrt(N)) time with complete guardrails.


### Why this program exists:
A prime number is an integer strictly greater than 1 that has exactly two distinct factors: 1 and itself. Brute-force checking all numbers up to $N$ causes Time Limit Exceeded (TLE). Checking up to $N/2$ is still $O(N)$ and will also get TLE!

### Step-by-Step Code Walkthrough:
1. **Guardrail 1 ($N \le 1$):** If $N \le 1$, immediately return `false`. Note: 1 is NOT a prime number because it only has 1 factor. Negatives are not prime.
2. **Optimal Factor Trial Division:** Loop from `i = 2` while `i * i <= N`.
3. **Early Exit:** If `N % i == 0`, a factor exists other than 1 and $N$, so $N$ is composite. Return `false` immediately!
4. **Loop Exhaustion:** If the loop terminates without finding any divisor, return `true`. $N$ is guaranteed prime.
5. **Special Case $N = 2$:** When $N = 2$, loop condition `2 * 2 <= 2` ($4 \le 2$) is false immediately. Loop exits and returns `true`. 2 is correctly identified as prime!


#### Verbatim Program Execution Output:
```text
Number: 1               | Is Prime? false | Time:     1.30 us
Number: 2               | Is Prime? true  | Time:     0.90 us
Number: 17              | Is Prime? true  | Time:     0.50 us
Number: 1000000007      | Is Prime? true  | Time:   164.80 us
```


---


## 🎥 2. Chronological Video Lecture Breakdown

### Part A: The Hardware Limits of Computing ($10^8$ Operations Rule)
- The instructor introduces the physical clock limits of modern CPUs.
- A 3.0 GHz CPU executes approximately $3 	imes 10^9$ raw cycles per second. Accounting for memory latency, cache misses, branch mispredictions, and OS scheduling, a competitive programming environment guarantees roughly **$10^8$ basic operations per second**.
- **The Golden Table:**
  - $N \le 10$: $O(N!)$ or $O(2^N)$
  - $N \le 100$: $O(N^4)$
  - $N \le 500$: $O(N^3)$
  - $N \le 10^4$: $O(N^2)$ (Quadratic loops)
  - $N \le 10^6$: $O(N \log N)$ (Sorting, Heaps)
  - $N \le 10^8$: $O(N)$ (Linear scan)
  - $N \le 10^{16}$: $O(\sqrt{N})$ (Factor decomposition)
  - $N \le 10^{18}$: $O(\log N)$ (Binary search)

### Part B: Symmetrical Factor Pairing on the Hyperbola
- Why does the loop stop at $\sqrt{N}$?
- Visualized on the Cartesian plane $a 	imes b = N$, this equation forms a rectangular hyperbola.
- The diagonal line $a = b$ intersects this hyperbola at $(a, b) = (\sqrt{N}, \sqrt{N})$.
- Any point $(a, b)$ with $a < \sqrt{N}$ has a corresponding mirror reflection $(b, a)$ with $b > \sqrt{N}$. Finding $a$ automatically gives $b = N/a$. Doing any work beyond $\sqrt{N}$ is 100% redundant.

### Part C: Perfect Square Corner Cases & Sum of Factors
- For a perfect square like 36, factors are pairs $(1, 36), (2, 18), (3, 12), (4, 9)$ and $(6, 6)$.
- Notice that 6 pairs with itself! If not handled with `if (i == N / i)`, the algorithm outputs 10 factors instead of 9.
- **Scaler Exam Invariant:** A number has an ODD number of factors if and only if it is a PERFECT SQUARE!


---


## 📝 3. Homework & Lab Problem Walkthroughs

### Problem 1: Sum of Factors of N
- **Statement:** Given $N$, return the sum of all its distinct factors.
- **Optimal Algorithm:**
  ```java
  long sum = 0;
  for (long i = 1; i * i <= n; i++) {
      if (n % i == 0) {
          sum += i;
          if (i != n / i) {
              sum += (n / i);
          }
      }
  }
  return sum;
  ```
- **Complexity:** $O(\sqrt{N})$ time, $O(1)$ space.


---

## 🏆 4. Scaler Exam Mastery Checklist

- [x] Have you verified the program execution flow diagrams?
- [x] Do you understand why the asymptotic bounds cannot be improved?
- [x] Can you reproduce the core invariants on a blank whiteboard under interview conditions?
