# Find Time Complexity - 2

**Session:**
Complexity of Single Loop - Problem | Scaler Academy

**Question Number:**
03

**Question Type:**
Single Correct MCQ

**Exported using:**
Scaler++

**Export Date:**
November 3, 2026

---

## Problem Statement
What is the time complexity of the following code snippet

C++
Java
Python
void solve(int N, int M) {
    for (int i = 1; i <= N; i++) {
        if (N % i == 0)
            cout << i << endl;
    }
    for (int i = 1; i <= M; i++) {
        if (M % i == 0)
            cout << i << endl;
    }
}

static void solve(int N, int M) {
    for (int i = 1; i <= N; i++) {
        if (N % i == 0)
            System.out.println(i);
    }
    for (int i = 1; i <= M; i++) {
        if (M % i == 0)
            System.out.println(i);
    }
}

def solve(N, M):
    for i in range(1, N + 1):
        if N % i == 0:
            print(i)
    for i in range(1, M + 1):
        if M % i == 0:
            print(i)


## Options
- [ ] **A)** O(N)
- [ ] **B)** O(M)
- [ ] **C)** O(N+M)
- [ ] **D)** O(NM)
