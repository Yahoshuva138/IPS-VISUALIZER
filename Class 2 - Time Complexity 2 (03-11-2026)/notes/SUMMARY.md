# Class 02 Summary: Time Complexity 2
**Module**: Introduction to Problem Solving (IPS)  
**Track**: Data Structures & Algorithms  
**Topic**: Limitations of Big-$O$, Instruction Counts, and Moore's Voting Algorithm  
**Reference Video**: `Time_Complexity_2_-_Class_Scaler_Academy.mp4`  

---

## 1. Executive Summary & The Core Narrative
While Big-$O$ provides an asymptotic measure of algorithm scaling as $N \to \infty$, it has critical limitations in real-world engineering. This class bridges the gap between theoretical computer science and hardware reality:

1. **Big-$O$ can be deceptive for practical ranges**: An algorithm with a lower asymptotic complexity (e.g. $O(N^2 \sqrt{N})$) can be significantly slower than an $O(N^3)$ algorithm for small to medium $N$ due to massive constant factors.
2. **Big-$O$ is indifferent to constant multipliers**: $N^2$ and $10,000 N^2$ are both $O(N^2)$, but one executes in milliseconds while the other times out.
3. **Anatomy of CPU execution**: Servers execute individual machine instructions (load, add, cmp, jmp). 1 high-level loop iteration equates to $5\text{--}10$ machine instructions.
4. **The Majority Element Breakthrough**: Demonstrating how an $O(N^2)$ brute-force solution (which suffers TLE on $N=10^5$) can be re-imagined into an optimal $O(N)$ time and $O(1)$ space solution using **Boyer-Moore's Voting Algorithm**.

---

## 2. Moore's Voting Algorithm at a Glance
```mermaid
flowchart TD
    Start([Input Array of Size N]) --> Pass1["Pass 1: Find Candidate<br/>el = 0, count = 0"]
    Pass1 --> Loop1{"Iterate i from 0 to N-1"}
    Loop1 --> CheckZero{"Is count == 0?"}
    CheckZero -->|Yes| SetCand["el = arr[i]<br/>count = 1"]
    CheckZero -->|No| CheckMatch{"Is arr[i] == el?"}
    CheckMatch -->|Yes| Inc["count++"]
    CheckMatch -->|No| Dec["count-- (Pair Cancellation)"]
    SetCand --> Loop1
    Inc --> Loop1
    Dec --> Loop1
    
    Loop1 -->|End of Array| Pass2["Pass 2: Verification<br/>Count actual occurrences of el"]
    Pass2 --> VerifyCheck{"Is actual count > N / 2?"}
    VerifyCheck -->|Yes| Found([Return el as Majority])
    VerifyCheck -->|No| None([Return -1: No Majority])
```

---

## 3. Key Takeaways
- **The $N/2$ Dominance**: A majority element must strictly appear $> \lfloor N/2 \rfloor$ times.
- **Pairwise Cancellation**: If every distinct pair of non-matching elements cancels out, only an element appearing $> N/2$ times can survive.
- **Why Pass 2 is mandatory**: Pass 1 will *always* produce a surviving candidate, even when no majority element exists (e.g., `[2, 13]`). Pass 2 verifies whether that candidate actually holds the majority.
