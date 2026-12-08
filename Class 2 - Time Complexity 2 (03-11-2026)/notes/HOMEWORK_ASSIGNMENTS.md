# Homework & Assignment Problem Set: Time Complexity 2
**Module**: Introduction to Problem Solving (IPS)  
**Track**: Data Structures & Algorithms  

---

## Assignment Problem 1: Majority Element II (Strictly $> \lfloor N/3 \rfloor$)
### Problem Statement
Given an integer array of size $N$, find all elements that appear strictly more than $\lfloor N/3 \rfloor$ times.  
The algorithm must run in $O(N)$ time and $O(1)$ auxiliary space.

### Mathematical Insight
- How many elements can appear strictly more than $\lfloor N/3 \rfloor$ times?
  At most **two** elements! (If three elements appeared $> N/3$ times, total elements $> 3 \times \frac{N}{3} = N$, which is impossible).
- Generalization of Moore's Algorithm: Maintain **two candidates** and **two counters**!

```java
import java.util.*;

public class Solution {
    public List<Integer> majorityElement2(int[] nums) {
        int n = nums.length;
        int cand1 = 0, cand2 = 0;
        int count1 = 0, count2 = 0;
        
        // Pass 1: Find up to two candidates
        for (int x : nums) {
            if (count1 > 0 && x == cand1) {
                count1++;
            } else if (count2 > 0 && x == cand2) {
                count2++;
            } else if (count1 == 0) {
                cand1 = x;
                count1 = 1;
            } else if (count2 == 0) {
                cand2 = x;
                count2 = 1;
            } else {
                // Cancel group of 3 distinct elements
                count1--;
                count2--;
            }
        }
        
        // Pass 2: Verify candidates
        count1 = 0;
        count2 = 0;
        for (int x : nums) {
            if (x == cand1) count1++;
            else if (x == cand2) count2++;
        }
        
        List<Integer> result = new ArrayList<>();
        if (count1 > n / 3) result.add(cand1);
        if (count2 > n / 3) result.add(cand2);
        
        return result;
    }
}
```

- **Time Complexity**: $O(N)$.
- **Space Complexity**: $O(1)$.

---

## Assignment Problem 2: Instruction Counting Practice
Given the following loop, compute the total instruction count in terms of $N$:
```cpp
int ans = 0;
for (int i = 0; i < N; i += 2) {
    if (i % 3 == 0) {
        ans += i;
    }
}
```
**Step-by-step Counting**:
- Number of iterations $K = \lceil N / 2 \rceil$.
- Initializations: `int ans = 0` (1), `int i = 0` (1).
- Per iteration:
  - Loop condition `i < N` (1)
  - Modulo `i % 3` (1)
  - Comparison `== 0` (1)
  - Potential addition `ans += i` (1 in worst-case)
  - Increment `i += 2` (1)
  - Jump back (1)
- Total instructions $\approx 2 + 6 \times \lceil N / 2 \rceil \approx 3N + 5$ instructions.
- Asymptotic Complexity: $O(N)$.
