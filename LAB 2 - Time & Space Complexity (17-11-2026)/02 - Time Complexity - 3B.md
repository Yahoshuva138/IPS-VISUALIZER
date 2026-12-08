# Time Complexity - 3B

**Session:**
NESTED_CMPL2 - Problem | Scaler Academy

**Question Number:**
02

**Question Type:**
Single Correct MCQ

**Exported using:**
Scaler++

**Export Date:**
November 17, 2026

---

## Problem Statement
What will be the Time Complexity of the given code?

C++
Java
Python
void solve() {
    int i = 1;
    while (i < n) {
        int x = i;
        while (x--) {
            //O(1) operation
        }
        i++;
    }
}

public void solve() {
    int i = 1;
    while (i < n) {
        int x = i;
        while (x--> 0) {
            //O(1) operation
        }
        i++;
    }
}

def solve():
    i = 1
    while (i < n):
        x = i
        while (x > 0):
            #O(1) operation
            x -= 1
        i += 1


## Options
- [ ] **A)** O(nlogn)
- [ ] **B)** O(n)
- [ ] **C)** O(n sqrt(n))
- [ ] **D)** O(n^2)
- [ ] **E)** None of the above
