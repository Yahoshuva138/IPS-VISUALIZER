# Comprehensive Lecture Notes: Time Complexity 1
**Module**: Introduction to Problem Solving (IPS)  
**Track**: Data Structures & Algorithms  
**Topic**: Time Complexity Fundamentals, Asymptotic Analysis, and Factor Counting  
**Reference Video**: `Time_Complexity_1_-_Class_Scaler_Academy.mp4`  

---

## 1. Introduction: Why Asymptotic Analysis?
When analyzing the computational efficiency of computer programs, measuring wall-clock time in seconds is flawed because real-world execution time is subject to multiple confounding variables:

1. **Hardware Discrepancies**:
   - Processor clock frequency (e.g., $1.8\text{ GHz}$ mobile CPU vs $4.5\text{ GHz}$ desktop workstation).
   - Cache architectures ($L1$, $L2$, $L3$ cache sizes and memory bandwidth).
   - Core counts and instruction pipeline depth.
2. **Execution Environment**:
   - Background operating system daemons and interrupt handling.
   - Thermal throttling under sustained load.
3. **Software & Runtime Differences**:
   - Compiled languages (C, C++, Rust) translate directly to native machine code.
   - Bytecode-interpreted / JIT languages (Java, C#) incur VM management overhead.
   - Dynamic interpreted languages (Python, JavaScript) have significant dynamic type checking and boxing/unboxing overhead.

### The Asymptotic Solution
Instead of seconds, computer scientists measure the **order of growth** of the number of fundamental operations executed by an algorithm as the input size $N$ approaches infinity ($N \to \infty$).

---

## 2. Big-$O$ Notation ($O$)
### 2.1 Formal Mathematical Definition
Let $f(N)$ and $g(N)$ be positive functions mapping from the natural numbers to positive real numbers. We write:
$$f(N) = O(g(N))$$
if and only if there exist positive constants $c > 0$ and $N_0 \ge 1$ such that:
$$f(N) \le c \cdot g(N) \quad \forall N \ge N_0$$

- **Intuition**: $g(N)$ represents an **asymptotic upper bound** on $f(N)$. In the worst-case scenario, as the input size $N$ becomes arbitrarily large, the growth of $f(N)$ will never exceed $c \cdot g(N)$.

### 2.2 Operational Rules for Calculating Big-$O$
1. **Rule 1: Eliminate Lower-Order Terms**
   As $N$ becomes very large, the highest-power term dominates the growth of the function.
   $$\lim_{N \to \infty} \frac{N^k}{N^{k+1}} = 0$$
   Example:
   $$f(N) = 3N^3 + 400N^2 + 10^5N + 999999 \implies O(N^3)$$
2. **Rule 2: Eliminate Constant Multipliers**
   Multiplicative constants reflect constant-factor execution costs (e.g., instruction count per iteration), which do not alter the curvature / growth rate of the function.
   $$f(N) = 500 N^2 \implies O(N^2)$$
   $10N^2$ and $500N^2$ are both strictly quadratic.

---

## 3. The Benchmark: Online Judge Performance Mechanics
Modern online judging systems (Codeforces, LeetCode, AtCoder, Scaler Academy) provide standard server profiles:
- **Processor**: Dedicated single virtual thread clocked at $\approx 1.0\text{--}2.0\text{ GHz}$.
- **Cycle Rate**: $1\text{ GHz} = 10^9\text{ cycles/second}$.
- **Instructions per Iteration**: A simple loop body with index increments, boundary checks, and a basic condition consumes $\approx 5\text{ to } 10$ machine instructions.
- **Fundamental Rule of Thumb**:
  $$\mathbf{1\text{ second}} \approx \mathbf{10^8\text{ iterations}}$$

### Time Limit Exceeded (TLE) Analysis
If an algorithm requires $f(N)$ operations:
- If $f(N) \le 10^8 \implies$ Executes in $\le 1.0\text{ s}$ (Accepted).
- If $f(N) > 10^8 \implies$ Exceeds standard $1.0\text{ s}$ time limit $\implies$ **TLE**.

---

## 4. Deep-Dive Problem: Count of Factors of $N$
**Problem Statement**: Given a positive integer $N$ ($N \ge 1$), find the total count of distinct positive integers $i$ that divide $N$ without remainder ($N \pmod i = 0$).

### 4.1 Approach 1: Brute Force Linear Scan
```cpp
int countFactorsBruteForce(long long N) {
    int count = 0;
    for (long long i = 1; i <= N; i++) {
        if (N % i == 0) {
            count++;
        }
    }
    return count;
}
```

#### Complexity Analysis:
- **Number of loop iterations**: $N$.
- **Time Complexity**: $O(N)$.
- **Space Complexity**: $O(1)$ auxiliary space.

#### The Failure on Large Inputs:
- For $N = 24 \implies 24$ iterations $\implies \approx 0.00000024\text{ s}$ (Instant).
- For $N = 10^8 \implies 10^8$ iterations $\implies \frac{10^8}{10^8} = 1\text{ s}$ (Borderline).
- For $N = 10^9 \implies 10^9$ iterations $\implies \frac{10^9}{10^8} = 10\text{ s}$ (**TLE**).
- For $N = 10^{18} \implies 10^{18}$ iterations:
  $$\text{Time} = \frac{10^{18}}{10^8} = 10^{10}\text{ seconds}$$
  $$\text{In years} = \frac{10^{10}}{60 \times 60 \times 24 \times 365.25} \approx \mathbf{316.88\text{ years!}}$$

---

### 4.2 Approach 2: Sqrt Decomposition via Factor Pairing (Optimal)
#### Mathematical Derivation & Proof:
1. Every factor $i$ of $N$ has a unique co-factor $j = \frac{N}{i}$ such that:
   $$i \times j = N$$
2. Without loss of generality, order the pair such that $i \le j$.
3. Substitute $j = \frac{N}{i}$ into the inequality $i \le j$:
   $$i \le \frac{N}{i} \implies i^2 \le N \implies i \le \sqrt{N}$$
4. **Theorem**: For any positive integer $N$, every factor $j > \sqrt{N}$ has a corresponding factor $i \le \sqrt{N}$ such that $i \times j = N$.
5. **Corollary**: Iterating $i$ from $1$ up to $\lfloor\sqrt{N}\rfloor$ is strictly sufficient to discover all factor pairs.

#### The Perfect Square Edge Case:
- If $N$ is a perfect square (e.g., $N = 36$), then when $i = 6$:
  $$j = \frac{36}{6} = 6$$
  Here, $i = j$. If we count both $i$ and $j$, factor $6$ would be double counted!
- **Resolution**:
  - If $i == N / i$, increment count by $1$.
  - If $i \ne N / i$, increment count by $2$ ($i$ and $N / i$).

#### Optimal Implementation:
```cpp
int countFactorsOptimal(long long N) {
    int count = 0;
    // Condition: i * i <= N prevents floating point inaccuracy
    for (long long i = 1; i * i <= N; i++) {
        if (N % i == 0) {
            if (i == N / i) {
                count += 1; // Perfect square: distinct root
            } else {
                count += 2; // Distinct factor pair (i, N/i)
            }
        }
    }
    return count;
}
```

#### Performance Comparison:
- **Number of loop iterations**: $\lfloor\sqrt{N}\rfloor$.
- **Time Complexity**: $O(\sqrt{N})$.
- **Space Complexity**: $O(1)$.
- For $N = 10^{18}$:
  $$\text{Iterations} = \sqrt{10^{18}} = 10^9 \text{ ops} \approx 10\text{ seconds}$$
- For $N = 10^{12}$:
  $$\text{Iterations} = \sqrt{10^{12}} = 10^6 \text{ ops} \approx 0.01\text{ seconds (Blazing fast!)}$$

---

## 5. Loop Iteration Analysis & Recurrence Patterns
To compute the exact time complexity of code constructs, follow these fundamental loop patterns:

### Pattern 1: Linear Closed Interval $[a, b]$ with Step $1$
```cpp
for (int i = a; i <= b; i++) {
    // O(1) body
}
```
- Total iterations $= b - a + 1$.
- If $a = 0, b = 100 \implies 100 - 0 + 1 = 101$ iterations $\implies O(1)$ (independent of $N$).
- If $a = 1, b = N \implies N - 1 + 1 = N$ iterations $\implies O(N)$.

### Pattern 2: Independent Nested Loops
```cpp
for (int i = 1; i <= N; i++) {
    for (int j = 1; j <= N; j++) {
        // O(1) body
    }
}
```
- Outer loop runs $N$ times.
- For each outer iteration, inner loop runs $N$ times.
- Total operations $= N \times N = N^2 \implies O(N^2)$.

### Pattern 3: Dependent Triangular Nested Loops
```cpp
for (int i = 0; i < N; i++) {
    for (int j = 0; j <= i; j++) {
        // O(1) body
    }
}
```
- When $i = 0$, inner loop runs $1$ time ($j = 0$).
- When $i = 1$, inner loop runs $2$ times ($j = 0, 1$).
- When $i = N - 1$, inner loop runs $N$ times ($j = 0 \dots N - 1$).
- Total iterations:
  $$S = 1 + 2 + 3 + \dots + N = \sum_{k=1}^N k = \frac{N(N+1)}{2} = \frac{1}{2}N^2 + \frac{1}{2}N$$
- Asymptotically: Ignore lower-order term $\frac{1}{2}N$ and constant coefficient $\frac{1}{2} \implies O(N^2)$.

### Pattern 4: Geometric Division Loops (Logarithmic Growth)
```cpp
int i = N;
while (i > 1) {
    i = i / 2;
}
```
- Trace the sequence of $i$ values:
  $$N, \frac{N}{2}, \frac{N}{4}, \frac{N}{8}, \dots, \frac{N}{2^k}$$
- Loop terminates when $\frac{N}{2^k} \le 1 \implies 2^k \ge N \implies k = \lceil\log_2 N\rceil$.
- Total iterations $= \lceil\log_2 N\rceil \implies O(\log N)$.
