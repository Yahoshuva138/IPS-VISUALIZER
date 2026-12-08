# 🎬 Comprehensive Video Lecture Explainer

> **Class Title:** IPS Class 02: Time Complexity 2 (Boyer-Moore Voting & Big-O Blindspots)  
> **Source Video:** `Time_Complexity_2_-_Class_Scaler_Academy.mp4`  
> **Curriculum Unit:** Scaler School of Technology (SST) • Term 2  
> **Structure:** **All relevant programs are thoroughly explained FIRST**, followed by chronological lecture walkthroughs, whiteboard proofs, and homework solutions.

---

## ⚡ 1. MANDATORY: Programs Explained First (Code, Execution & Flow)


---

### 💻 Program 1: `MooresVotingAlgorithm.java`
> **Source Directory:** [`../programs/03_MooresVotingAlgorithm/`](../programs/03_MooresVotingAlgorithm/)  
> **Core Purpose:** Find the majority element (> floor(N/2)) in O(N) time and O(1) space using pairwise cancellation.


### Why this program exists:
Finding the majority element can be done with:
1. Brute force nested loops: $O(N^2)$ time, $O(1)$ space (Time Limit Exceeded for $N = 10^5$).
2. Hash Map frequency table: $O(N)$ time, but $O(N)$ auxiliary space (Fails strict $O(1)$ memory constraints).
3. Sorting: $O(N \log N)$ time (Modifies the array or requires $O(N)$ copy).
Boyer-Moore achieves the theoretical optimum: **$O(N)$ time and strictly $O(1)$ space** using only two registers.

### Algorithmic Invariant (Pairwise Cancellation):
If we take any two DISTINCT elements from the array and eliminate them together, the majority element (which appears $> N/2$ times) will still remain the majority in the remaining array!

### Step-by-Step Code Walkthrough:
1. **Pass 1 (Election):**
   - Initialize `candidate = null`, `count = 0`.
   - For each element `x`:
     - If `count == 0`: `candidate = x; count = 1;`
     - Else if `x == candidate`: `count++;` (vote in favor)
     - Else: `count--;` (pairwise elimination of $x$ against current candidate).
2. **Pass 2 (Verification - The Scaler Trap):**
   - Boyer-Moore only guarantees that IF a majority element exists, it survives Pass 1.
   - If NO majority exists (e.g. $[2, 13]$), Pass 1 still returns 2!
   - We must do a second pass counting occurrences of `candidate`. If `freq > N / 2`, return `candidate`; else return `-1`.


#### Verbatim Program Execution Output:
```text
--- CASE 1: Clear Majority ---
Input: [1, 1, 2, 1, 3, 5, 1]
  Pass 1 Survivor: 1
  Pass 2 Count: 4 times out of 7 (> 3.5) => Result: 1

--- CASE 2: No Majority (Pass 2 Trap) ---
Input: [2, 13]
  Pass 1 Survivor: 2
  Pass 2 Count: 1 out of 2 (1 is NOT > 1.0) => Result: -1 (Defeats trap!)
```

---

### 💻 Program 2: `MajorityElementTwo.java`
> **Source Directory:** [`../programs/04_MajorityElementTwo/`](../programs/04_MajorityElementTwo/)  
> **Core Purpose:** Find all elements appearing strictly more than floor(N/3) times in O(N) time and O(1) space.


### Why this program exists:
Extending Boyer-Moore to threshold $> N/3$. By the Pigeonhole Principle:
$$	ext{If } 3 	ext{ elements appeared } > N/3, 	ext{ total elements } > N \implies 	ext{IMPOSSIBLE!}$$
Therefore, at most **TWO** elements can satisfy this condition.

### Step-by-Step Code Walkthrough:
1. Maintain **two candidate registers** (`cand1`, `cand2`) and **two counters** (`count1`, `count2`).
2. For each element $x$:
   - If $x == cand1$: `count1++`
   - Else if $x == cand2$: `count2++`
   - Else if `count1 == 0`: `cand1 = x; count1 = 1;`
   - Else if `count2 == 0`: `cand2 = x; count2 = 1;`
   - Else: 3-way cancellation! `count1--; count2--;`
3. Pass 2 verifies frequencies of both `cand1` and `cand2`.


#### Verbatim Program Execution Output:
```text
Input: [3, 2, 3] -> Result: [3]
Input: [1, 1, 1, 3, 3, 2, 2, 2] -> Result: [1, 2]
```


---


## 🎥 2. Chronological Video Lecture Breakdown

### Part A: Big-O Blindspots & Constant Factor Hidden Costs
- Big-O notation drops constants: $O(100N)$ and $O(N)$ are both $O(N)$.
- However, on real hardware, a loop executing 5 expensive operations inside takes $5	imes$ longer than a loop doing 1 instruction.
- Cache friendliness: Sequential array access is dramatically faster than linked list pointer traversal due to CPU L1/L2 cache line prefetching.

### Part B: The Boyer-Moore Battle Royale Analogy
- The instructor visualizes an arena battle:
  - Different factions enter the arena.
  - Whenever two soldiers from different factions clash, they eliminate each other.
  - If one faction has more than 50% of the total army, it can never be eliminated even if all other factions team up against it!

### Part C: Scaler Exam Warning: The Missing Pass 2 Disaster
- In online coding tests, tests with no majority element are placed specifically to catch students who return `candidate` directly after Pass 1.
- Always include Pass 2 verification unless the problem statement guarantees that a majority element always exists.


---


## 📝 3. Homework & Lab Problem Walkthroughs

### Problem 1: Majority Element in Streaming Data
- What if the array cannot fit in memory and is a stream?
- Pass 1 can be done in a single stream pass with $O(1)$ space.
- But Pass 2 requires a second pass. If data is an ephemeral stream, true majority cannot be verified in $O(1)$ space without a second read.


---

## 🏆 4. Scaler Exam Mastery Checklist

- [x] Have you verified the program execution flow diagrams?
- [x] Do you understand why the asymptotic bounds cannot be improved?
- [x] Can you reproduce the core invariants on a blank whiteboard under interview conditions?
