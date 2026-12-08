# Find Time Complexity - 4

**Session:**
Find Time Complexity - 4 - Problem | Scaler Academy

**Question Number:**
04

**Question Type:**
Single Correct MCQ

**Exported using:**
Scaler++

**Export Date:**
November 17, 2026

---

## Problem Statement
What is the Time Complexity of the following code

C++
Java
Python
int func(int n) {
    int s = 0;

    for (int i = 1; i * i * i <= n; i++) {
        s = s + i;
    }

    return s;
}

int func(int n) {
    int s = 0;

    for (int i = 1; i * i * i <= n; i++) {
        s = s + i;
    }

    return s;
}

def func(n):
    s = 0
    i = 1
    while i * i * i <= n:
        s = s + i
        i += 1
    return s


## Options
- [ ] **A)** O(n^(1/4))
- [ ] **B)** O(n^(1/3))
- [ ] **C)** O(n^(1/2))
- [ ] **D)** O(n)
