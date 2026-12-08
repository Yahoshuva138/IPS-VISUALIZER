# Class 01 Summary: Time Complexity 1
**Module**: Introduction to Problem Solving (IPS)  
**Track**: Data Structures & Algorithms  
**Topic**: Foundations of Time Complexity & Factor Counting  
**Reference Video**: `Time_Complexity_1_-_Class_Scaler_Academy.mp4`  

---

## 1. Executive Summary & The Core Narrative
Why do we need asymptotic analysis? In software engineering and competitive programming, when two engineers propose different solutions, comparing their wall-clock execution time (e.g., "Algorithm A took 15 seconds, Algorithm B took 10 seconds") is fundamentally flawed. Wall-clock execution time depends on:
1. **Hardware Differences**: CPU clock speed, RAM bandwidth, CPU architecture (e.g., Intel x86 vs. Apple Silicon M4 vs. AMD).
2. **System Load**: Operating system scheduling, concurrent background tasks, thermal throttling.
3. **Software Stack**: Compiler optimization flags (`-O2`, `-O3`), language runtime overhead (C++ vs Java vs Python bytecode interpretation).

To evaluate an algorithm scientifically, computer science abstracts away physical hardware and measures the **rate of growth of operations as a function of input size ($N \to \infty$)**. This is **Asymptotic Analysis**, formalized via **Big-$O$ notation**.

---

## 2. The $10^8$ Operations Rule of Thumb
Online evaluation platforms (LeetCode, CodeChef, Codeforces, HackerRank, Scaler) allocate server execution environments with a baseline standard:
- **CPU Clock Rate**: Approximately $1\text{ GHz}$ to $2\text{ GHz}$ per virtual core.
- **Operations Capacity**: $\approx 10^9$ raw CPU clock cycles/instructions per second.
- **Instruction Ratio**: A typical high-level loop iteration consists of $5\text{--}10$ low-level machine instructions (comparison, increment, modulo, jump).
- **The Benchmark**:
  $$\mathbf{1\text{ second}} \approx \mathbf{10^8\text{ loop iterations}}$$

| Input Constraint ($N$) | Maximum Acceptable Time Complexity | Feasible Operations ($1\text{ s}$) |
| :--- | :--- | :--- |
| $N \le 10\text{--}12$ | $O(N!)$ or $O(2^N \cdot N)$ | Brute-force permutations / Backtracking |
| $N \le 20\text{--}25$ | $O(2^N)$ | Subset generation / Bitmask DP |
| $N \le 500$ | $O(N^3)$ | Floyd-Warshall / 3-nested loops |
| $N \le 5 \times 10^3$ | $O(N^2)$ | Bubble/Selection sort, quadratic checks |
| $N \le 10^5\text{--}10^6$ | $O(N \log N)$ or $O(N)$ | Sorting, Segment Trees, Two Pointers |
| $N \le 10^8$ | $O(N)$ | Single linear scan |
| $N \le 10^{12}\text{--}10^{18}$ | $O(\sqrt{N})$ or $O(\log N)$ or $O(1)$ | Factor counting, Binary Search, Math |

---

## 3. The Factor Counting Case Study
The lecture builds the mathematical intuition of optimization using the **Count of Factors** problem ($Q$: Given $N$, find count of factors of $N$).

```mermaid
flowchart TD
    Start([Given N]) --> Approach{Choose Strategy}
    Approach -->|Brute Force| ScanAll["Iterate i from 1 to N<br/>Time: O(N)"]
    Approach -->|Pair Property| FactorPairs["Factors exist in pairs (a, b) where a * b = N<br/>Constraint: a <= b => a <= sqrt(N)"]
    
    ScanAll --> CheckTLE{"N = 10^18?<br/>Operations = 10^18"}
    CheckTLE -->|10^18 / 10^8 = 10^10 sec| TLE["TLE! ~317 Years!"]
    
    FactorPairs --> ScanSqrt["Iterate i from 1 to sqrt(N)<br/>Condition: i * i <= N"]
    ScanSqrt --> CheckSquare{"Is i == N / i ?<br/>(Perfect Square)"}
    CheckSquare -->|Yes| CountOne["fac += 1"]
    CheckSquare -->|No| CountTwo["fac += 2"]
    CountOne --> Finish([Total Factors Found])
    CountTwo --> Finish
    Finish --> SpeedCheck["N = 10^18 => sqrt(N) = 10^9 ops (~10s)<br/>N = 10^12 => 10^6 ops (0.01s)!"]
```

---

## 4. Key Takeaways & Exam Highlights
1. **Factors exist in pairs**: If $a \times b = N$ with $a \le b$, then $a \le \sqrt{N}$. Searching up to $\sqrt{N}$ guarantees discovering all factors.
2. **Floating-point hazard**: Never write `i <= sqrt(N)` due to floating-point precision errors and repeated math function call overhead. Always write `i * i <= N` (or `i <= N / i` to avoid integer overflow).
3. **The Perfect Square Trap**: For perfect squares ($N = 36, i = 6$), $i$ and $N/i$ are identical; increment factor count by $1$, not $2$.
4. **Loop iteration formula**: For an incrementing loop from lower bound $a$ to upper bound $b$ inclusive, total iterations equal:
   $$\text{Iterations} = b - a + 1$$
5. **Big-$O$ Rules**:
   - Drop all lower-order terms ($N^2 + N \implies O(N^2)$).
   - Drop all constant coefficients ($50N^2 \implies O(N^2)$).
