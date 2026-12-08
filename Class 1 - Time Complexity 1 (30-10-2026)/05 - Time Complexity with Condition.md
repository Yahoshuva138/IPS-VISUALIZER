# Time Complexity with Condition

**Session:**
Complexity of Single Loop - Problem | Scaler Academy

**Question Number:**
05

**Question Type:**
Single Correct MCQ

**Exported using:**
Scaler++

**Export Date:**
November 3, 2026

---

## Problem Statement
What is the time complexity of the following code:

C++
Java
Python
int func(int n) {
    int s = 0;
    for (int i = 0; i < n; i = i * 2) {
        s = s + i;
    }
    return s;
}

static int func(int n) {
    int s = 0;
    for (int i = 0; i < n; i = i * 2) {
        s += i;
    }
    return s;
}

def func(n):
    s = 0
    i = 0
    while i < n:
        s = s + i
        i = i * 2
    return s


## Options
- [ ] **A)** O(n)
- [ ] **B)** O(n^(1/2))
- [ ] **C)** O(logn)
- [ ] **D)** Infinite Loop
