# 📁 Program: `MajorityElementTwo`

> **Curriculum Mapping:** IPS Class 02: Time Complexity 2 (Majority Element II > N/3)  
> **Source Language:** `JAVA`  
> **Source File:** [`MajorityElementTwo.java`](./MajorityElementTwo.java)  
> **Visual Execution Image:** [`execution_flow.png`](./execution_flow.png)

---

## 🎯 1. Problem Statement & Scaler Context
Find all elements in an array of size N that appear strictly more than floor(N/3) times.

This program represents a core curricular milestone in **Term 2**. Master this implementation from first principles to ensure complete fluency for Scaler lab assessments, competitive benchmarks, and technical interviews.

---

## 🔄 2. Step-by-Step Execution Flow


```mermaid
graph TD
    A["Start: Array of size N"] --> B["Initialize cand1=0, count1=0, cand2=0, count2=0"]
    B --> C{"Loop element x in array"}
    C --> D{"x == cand1?"}
    D -- Yes --> E["count1++"]
    D -- No --> F{"x == cand2?"}
    F -- Yes --> G["count2++"]
    F -- No --> H{"count1 == 0?"}
    H -- Yes --> I["cand1 = x, count1 = 1"]
    H -- No --> J{"count2 == 0?"}
    J -- Yes --> K["cand2 = x, count2 = 1"]
    J -- No --> L["count1--; count2-- (3-way cancellation)"]
    C -- Done --> M["Pass 2: Count frequencies of cand1 and cand2"]
    M --> N["Add candidates with count > N/3 to result list"]
```


### Execution Invariants:
- **Time Complexity:** `O(N) time (Pass 1 + Pass 2)`
- **Auxiliary Space Complexity:** `O(1) auxiliary space (at most 2 candidates)`

---

## 📊 3. High-Resolution Visual Execution Diagram

Below is the verified 300 DPI execution trace and performance analysis for this program:

![Execution Flow & Output Visualization](execution_flow.png)

---

## 💻 4. Complete Annotated Source Code

```java
package ips;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

/**
 * Class 02: Time Complexity 2 Homework
 * Majority Element II: Find all elements appearing strictly more than floor(N / 3) times.
 * Principle: At most 2 elements can appear > N/3 times.
 * Generalizes Moore's Voting Algorithm to 2 candidates and 2 counters.
 * Time Complexity: O(N)
 * Space Complexity: O(1) Auxiliary Space
 */
public class MajorityElementTwo {

    public static List<Integer> majorityElement2(int[] nums) {
        int n = nums.length;
        int cand1 = 0, cand2 = 0;
        int count1 = 0, count2 = 0;

        // Pass 1: Elect up to 2 candidates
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
                // Triplet cancellation: cancel 1 of each of the 3 distinct elements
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

    public static void main(String[] args) {
        System.out.println("================================================================");
        System.out.println("  SST IPS MODULE: MAJORITY ELEMENT II (> N/3)                   ");
        System.out.println("================================================================");

        int[][] testCases = {
            {3, 2, 3},
            {1},
            {1, 2},
            {1, 1, 1, 3, 3, 2, 2, 2}
        };

        for (int[] arr : testCases) {
            List<Integer> res = majorityElement2(arr);
            System.out.println("Input: " + Arrays.toString(arr));
            System.out.println("Elements appearing > " + (arr.length / 3) + " times: " + res + "\n");
        }
        System.out.println("================================================================");
    }
}

```

---

## ⚠️ 5. Scaler Exam Traps & Interview Gotchas

- **Trap 1:** Pigeonhole bound: At most TWO elements can appear > N/3 times. If there were three, total occurrences would be > N, impossible!
- **Trap 2:** Check matches BEFORE checking count == 0: If candidate 2 already matches x, you must NOT reassign candidate 1 just because count1 is 0! Order of if-else is critical.
- **Trap 3:** Distinct initial candidates: If cand1 and cand2 are initialized to 0, arrays containing 0 can corrupt balance unless null/Integer objects or distinct sentinel values are maintained.

---

## 🚀 6. How to Run Locally

### Compile & Execute:
```bash
javac -d bin MajorityElementTwo.java && java -cp bin ips.MajorityElementTwo
```
