# NESTED_CMPL2

**Session:**
NESTED_CMPL2 - Problem | Scaler Academy

**Question Number:**
01

**Question Type:**
Single Correct MCQ

**Exported using:**
Scaler++

**Export Date:**
November 17, 2026

---

## Problem Statement
What is the time complexity of the following code :

C++
Java
Python
int a = 0;
for (i = 0; i < N; i++) {
    for (j = N; j > i; j--) {
        a = a + i + j;
    }
}

int a = 0;
for (int i = 0; i < N; i++) {
    for (int j = N; j > i; --j) {
        a += i + j;
    }
}

a = 0
for i in range(N):
    for j in range(N):
        a = a + i + j


## Options
- [ ] **A)** O(N)
- [ ] **B)** O(N*log(N))
- [ ] **C)** O(N * Sqrt(N))
- [ ] **D)** O(N*N)
