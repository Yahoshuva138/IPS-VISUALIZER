# NESTED_CMPL

**Session:**
Algorithm Complexity Classification - Problem | Scaler Academy

**Question Number:**
02

**Question Type:**
Single Correct MCQ

**Exported using:**
Scaler++

**Export Date:**
November 3, 2026

---

## Problem Statement
What is the time complexity of following code :

C++
Java
Swift
Python
int a = 0, b = 0;    
for (i = 0; i < N; i++) {
    for (j = 0; j < N; j++) {
        a = a + j;
    }
}
for (k = 0; k < N; k++) {
    b = b + k;
} 

int a = 0, b = 0;    
for (i = 0; i < N; i++) {
    for (j = 0; j < N; j++) {
        a = a + j;
    }
}
for (k = 0; k < N; k++) {
    b = b + k;
}

var a = 0
var b = 0

for i in 0..&ltN {
    for j in 0..&ltN {
        a = a + j
    }
}

for k in 0..&ltN {
    b = b + k
}

a = 0
b = 0
for i in range(N):
    for j in range(N):
        a = a + j
for k in range(N):
    b = b + k


## Options
- [ ] **A)** O(N * N)
- [ ] **B)** O(1)
- [ ] **C)** O(N)
- [ ] **D)** O(N * N * N)
