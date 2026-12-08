# Exam Cheat Sheet: Time Complexity 1
**Module**: Introduction to Problem Solving (IPS)  

---

## ⚡ High-Yield Formula Sheet
| Concept | Mathematical Formula / Rule | Notes |
| :--- | :--- | :--- |
| **Online Judge Benchmark** | $1\text{ s} \approx 10^8\text{ iterations}$ | Assume 1 GHz effective sandbox clock |
| **Interval Iteration Count** | $\text{Count} = b - a + 1$ | For `for(i = a; i <= b; i++)` |
| **Sum of Natural Numbers** | $\sum_{i=1}^N i = \frac{N(N+1)}{2} = \frac{1}{2}N^2 + \frac{1}{2}N$ | Triangles of nested loops $\implies O(N^2)$ |
| **Factor Pair Boundary** | $i \le \sqrt{N}$ | Because $i \times j = N$ and $i \le j$ |
| **Doubling Loop** | $i = 1; i \le N; i *= 2$ | Total iterations $= \lfloor\log_2 N\rfloor + 1 \implies O(\log N)$ |
| **Halving Loop** | $i = N; i > 1; i /= 2$ | Total iterations $= \lceil\log_2 N\rceil \implies O(\log N)$ |

---

## ⚠️ Common Exam Traps & Pitfalls
1. **The Floating Point Trap in Sqrt**:
   - ❌ WRONG: `for(int i = 1; i <= sqrt(N); i++)`
     - Calling `sqrt()` each iteration incurs floating-point conversion and runtime penalty. Also, precision errors for large $N$ (e.g. `(double)10^14`) can truncate or overshoot.
   - ✅ CORRECT: `for(long long i = 1; i * i <= N; i++)`
2. **The Integer Overflow Trap in `i * i`**:
   - If $N \approx 10^{18}$, then when $i \approx 10^9$, $i \times i \approx 10^{18}$, which overflows a standard 32-bit `int`!
   - Always declare `i` as `long long` in C++ / `long` in Java.
   - Or write `for(int i = 1; i <= N / i; i++)` to avoid overflow completely!
3. **Double Counting Perfect Squares**:
   - For $N = 36$, when $i = 6$, $N / i = 6$.
   - Must check `if (i == N / i) count += 1; else count += 2;`.
4. **Ignoring Constant Limits**:
   - A loop running from $0$ to $10^6$ with no input parameter is $O(1)$ with respect to $N$ because its execution count does not scale with input size.
