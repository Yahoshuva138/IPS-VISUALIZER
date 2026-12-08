# Homework & Assignment Problem Set: Time Complexity 1
**Module**: Introduction to Problem Solving (IPS)  
**Track**: Data Structures & Algorithms  

---

## Assignment Problem 1: Check Primality in $O(\sqrt{N})$
### Problem Statement
Given an integer $N$ ($N \ge 1$), determine whether $N$ is a **Prime Number**.  
A prime number is a natural number strictly greater than $1$ that has no positive divisors other than $1$ and itself (i.e. exactly $2$ distinct positive factors).

### Input Format
A single integer $N$.

### Output Format
Return `true` if $N$ is prime, otherwise return `false`.

### Constraints
$1 \le N \le 10^{14}$

---

### Solution Walkthrough
Using the factor-counting property established in class:
1. If $N \le 1$, $N$ is not prime (0 and 1 are neither prime nor composite).
2. If $N \in \{2, 3\}$, return `true`.
3. If $N$ is divisible by 2 or 3, return `false`.
4. Scan all integers $i$ starting from $5$ up to $\sqrt{N}$ ($i \times i \le N$). If $N \pmod i == 0$ or $N \pmod{i + 2} == 0$, $N$ has a non-trivial factor and is composite.
5. If no divisor is found up to $\sqrt{N}$, $N$ must be prime.

```cpp
bool isPrime(long long N) {
    if (N <= 1) return false;
    if (N <= 3) return true;
    if (N % 2 == 0 || N % 3 == 0) return false;
    
    for (long long i = 5; i * i <= N; i += 6) {
        if (N % i == 0 || N % (i + 2) == 0) {
            return false;
        }
    }
    return true;
}
```

- **Time Complexity**: $O(\sqrt{N})$.
- **Space Complexity**: $O(1)$.

---

## Assignment Problem 2: Loop Complexity Evaluation
### Problem Statement
Evaluate the exact number of iterations and the Big-$O$ time complexity of the following code snippets:

#### Snippet A
```cpp
int sum = 0;
for (int i = 1; i <= N; i *= 2) {
    sum += i;
}
```
**Analysis**:
- Iteration values of $i$: $1, 2, 4, 8, 16, \dots, 2^k$.
- Termination condition: $2^k > N \implies k > \log_2 N$.
- **Iterations**: $\lfloor\log_2 N\rfloor + 1$.
- **Time Complexity**: $O(\log N)$.

#### Snippet B
```cpp
for (int i = 0; i < N; i++) {
    for (int j = i; j < N; j++) {
        print(i, j);
    }
}
```
**Analysis**:
- For $i = 0$, $j$ runs $N$ times.
- For $i = 1$, $j$ runs $N - 1$ times.
- For $i = N - 1$, $j$ runs $1$ time.
- Total iterations: $N + (N-1) + \dots + 1 = \frac{N(N+1)}{2}$.
- **Time Complexity**: $O(N^2)$.

#### Snippet C
```cpp
for (int i = 1; i * i <= N; i++) {
    for (int j = 1; j <= N; j *= 2) {
        // O(1) computation
    }
}
```
**Analysis**:
- Outer loop runs $\lfloor\sqrt{N}\rfloor$ times.
- Inner loop runs $\lfloor\log_2 N\rfloor + 1$ times.
- Loops are completely independent.
- Total operations: $\sqrt{N} \times \log_2 N$.
- **Time Complexity**: $O(\sqrt{N} \log N)$.
