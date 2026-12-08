# Time Complexity - M4

**Session:**
Find Time Complexity - 4 - Problem | Scaler Academy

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
Evaluate the following code:

C++
Java
Swift
Python
C#
void solve(int N) {
    for(int i = 0; i < pow(2, N); i++) {
        int j = i;
        while(j > 0){
            j -= 1;
        }
    }
}

public void solve(int N) {
    for(int i = 0; i < Math.pow(2,N); i++) {
        int j = i;
        while(j > 0){
            j -= 1;
        }
    }
}

func solve(_ N: Int) {
    for i in 0 < Int(pow(2.0, Double(N))) {
        var j = i
        while j >t 0 {
            j -= 1
        }
    }
}

def solve(N):
    for i in range(2 ** N):
        j = i
        while j > 0:
            j -= 1

public void solve(int N) {
    for(int i = 0; i < Math.Pow(2, N); i++) {
        int j = i;
        while(j > 0){
            j -= 1;
        }
    }
}


Which statement(s) is/are TRUE? (Multiple correct)


## Options
- [ ] **A)** Time Complexity: O(N * N)
- [ ] **B)** Time Complexity: O(4^N)
- [ ] **C)** Time Complexity: O(N * (2^N))
- [ ] **D)** Time Complexity: O(2^N)
