# Exam Cheat Sheet: Time Complexity 2
**Module**: Introduction to Problem Solving (IPS)  

---

## ⚡ High-Yield Formula Sheet
| Concept | Key Property | Formula / Rule |
| :--- | :--- | :--- |
| **Big-$O$ Limitation 1** | Small $N$ vs Large $N$ | Constant factors dominate for small $N$; lower degree only wins asymptotically |
| **Big-$O$ Limitation 2** | Multiplicative Constants | $10000 N^2 = O(N^2)$, but causes TLE in online judges |
| **CPU Instruction Budget** | $1\text{ second}$ limit | $\approx 10^9$ cycles $\implies 10^8$ loop iterations |
| **Moore's Voting Alg** | Pairwise Cancellation | Finds majority ($> N/2$) in $O(N)$ time and $O(1)$ space |
| **Verification Rule** | Second pass mandatory | Pass 1 only yields a candidate; Pass 2 guarantees validity |

---

## ⚠️ Common Exam Traps & Pitfalls
1. **Skipping the Verification Pass in Moore's Algorithm**:
   - In arrays where **no majority element exists** (e.g., `[1, 2, 3, 4]`), Pass 1 will arbitrarily return `4`.
   - Without Pass 2 counting occurrences, your solution will output a wrong answer!
2. **Strictly Greater vs Greater-Than-Or-Equal**:
   - The majority element definition is **strictly** greater: `count > n / 2`.
   - For $N = 4$, $\lfloor 4 / 2 \rfloor = 2$. An element with count $2$ is **NOT** a majority element; it must appear at least $3$ times!
3. **Array Memory Cost**:
   - An array of $N$ integers consumes $4N$ bytes.
   - For $N = 10^7$ integers: $40\text{ MB}$.
   - For $N = 10^8$ integers: $400\text{ MB}$ (Exceeds standard $256\text{ MB}$ limit!).
