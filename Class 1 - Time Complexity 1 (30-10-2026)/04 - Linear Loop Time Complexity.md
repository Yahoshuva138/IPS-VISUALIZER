# Linear Loop Time Complexity

**Session:**
Complexity of Single Loop - Problem | Scaler Academy

**Question Number:**
04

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
    for (int i = 1; i <= 100; i++) {
        s = s + i;
    }
    return s;
}

static int func(int n) {
    int s = 0;
    for (int i = 1; i <= 100; i++) {
        s += i;
    }
    return s;
}

def func(n):
    s = 0
    for i in range(1, 101):
        s = s + i
    return s


## Options
- [ ] **A)** O(n)
- [ ] **B)** O(n^2)
- [ ] **C)** O(s)
- [ ] **D)** O(1)
