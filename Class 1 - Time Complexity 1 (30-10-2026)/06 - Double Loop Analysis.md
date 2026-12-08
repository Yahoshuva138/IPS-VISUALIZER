# Double Loop Analysis

**Session:**
Complexity of Single Loop - Problem | Scaler Academy

**Question Number:**
06

**Question Type:**
Single Correct MCQ

**Exported using:**
Scaler++

**Export Date:**
November 3, 2026

---

## Problem Statement
What is the time complexity of the following code :

C++
Java
Python
for (int i = 0; i < n; i++) {
    for (int j = 0; j <= i; j++) {
        cout << i + j << " ";
    }
    cout << endl;
}

for (int i = 0; i < n; i++) {
    for (int j = 0; j <= i; j++) {
        System.out.print(i + j + " ");
    }
    System.out.println();
}

for i in range(n):
    for j in range(i + 1):
        print(i + j, end=' ')
    print()


## Options
- [ ] **A)** O(n^2)
- [ ] **B)** O(n)
- [ ] **C)** O(nlogn)
- [ ] **D)** O(n^3)
