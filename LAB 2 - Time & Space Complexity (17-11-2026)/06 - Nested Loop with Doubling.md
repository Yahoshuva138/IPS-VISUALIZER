# Nested Loop with Doubling

**Session:**
NESTED_CMPL2 - Problem | Scaler Academy

**Question Number:**
06

**Question Type:**
Single Correct MCQ

**Exported using:**
Scaler++

**Export Date:**
November 17, 2026

---

## Problem Statement
What is the time complexity of the following code:

C++
Java
Python
for (int i = 1; i <= 100; i *= 2) {
    for (int j = 1; j <= n; j++) {
        cout << i + j << " ";
    }
    cout << endl;
}

for (int i = 1; i <= 100; i *= 2) {
    for (int j = 1; j <= n; j++) {
        System.out.print(i + j + " ");
    }
    System.out.println();
}

i = 1
while i <= 100:
    for j in range(1, n + 1):
        print(i + j, end=' ')
    print()
    i *= 2


## Options
- [ ] **A)** O(n^2)
- [ ] **B)** O(n)
- [ ] **C)** 0(nlogn)
- [ ] **D)** O(1)
