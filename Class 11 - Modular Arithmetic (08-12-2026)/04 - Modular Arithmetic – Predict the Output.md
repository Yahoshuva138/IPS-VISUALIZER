# Modular Arithmetic – Predict the Output

**Session:**
Pair Sum divisible by M - Problem | Scaler Academy

**Question Number:**
04

**Question Type:**
Multiple Correct MCQ

**Exported using:**
Scaler++

**Export Date:**
December 8, 2026

---

## Problem Statement
Modular Arithmetic – Predict the Output

int a = 1000000007;
int m = 1000000007;
int x = 1;

for (int i = 1; i <= 3; i++) {
    x = (int)((1L * x * a) % m);
}

System.out.println(x);

int p = (a + 5) % m;
int q = ((a % m) + (5 % m)) % m;

System.out.println(p == q);

int r = (-5) % 3;
System.out.println(r);


Which of the following statements are correct?


## Options
- [ ] **A)** The first output is 0 because a is divisible by m.
- [ ] **B)** The second output is true because addition can be performed before or after taking modulo, provided the final result is reduced modulo m.
- [ ] **C)** The third output is 1 because modulo always returns a non-negative remainder.
- [ ] **D)** Replacing 1L * x * a with x * a can produce an incorrect result for sufficiently large values of x and a due to integer overflow.
- [ ] **E)** The expression (a * a) % m is always equivalent to ((a % m) * (a % m)) % m, even when integer overflow occurs during multiplication.
