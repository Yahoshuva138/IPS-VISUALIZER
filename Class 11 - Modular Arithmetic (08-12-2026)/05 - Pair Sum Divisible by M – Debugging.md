# Pair Sum Divisible by M – Debugging

**Session:**
Pair Sum divisible by M - Problem | Scaler Academy

**Question Number:**
05

**Question Type:**
Multiple Correct MCQ

**Exported using:**
Scaler++

**Export Date:**
December 8, 2026

---

## Problem Statement
A student wants to count pairs (i, j) such that:

i < j
(A.get(i) + A.get(j)) % M == 0 They write:
ArrayList<Integer> A = new ArrayList<>(
    Arrays.asList(2, 8, 12, 3, 7, 5)
);

int M = 10;
int count = 0;

for (int i = 0; i < A.size(); i++) {
    for (int j = i + 1; j < A.size(); j++) {

        if ((A.get(i) + A.get(j)) % M == 0) {
            count++;
        }
    }
}

System.out.println(count);


## Options
- [ ] **A)** The output is 4.
- [ ] **B)** The output is 8
- [ ] **C)** The pair (5, 5) is not counted because both elements have the same remainder.
- [ ] **D)** Replacing j = i + 1 with j = 0 will produce correct output
- [ ] **E)** The time complexity is O(N^2), and auxiliary space complexity is (O(1).
