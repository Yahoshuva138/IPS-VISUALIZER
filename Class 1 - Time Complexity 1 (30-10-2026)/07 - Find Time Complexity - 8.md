# Find Time Complexity - 8

**Session:**
Complexity of Single Loop - Problem | Scaler Academy

**Question Number:**
07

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
for (int i = 1; i <= n; i *= 2) {
    for (int j = 1; j <= n; j++) {
        cout << i + j << " ";
    }
    cout << endl;
}

for (int i = 1; i <= n; i *= 2) {
    for (int j = 1; j <= n; j++) {
        System.out.print(i + j + " ");
    }
    System.out.println();
}

for i in range(1, n + 1, i * 2):
    for j in range(1, n + 1):
        print(i + j, end=' ')
    print()


## Options
- [ ] **A)** O(n^2)
- [ ] **B)** O(nlogn)
- [ ] **C)** O(n)
- [ ] **D)** O(1)
