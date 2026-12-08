# 📁 Program: `CountFactors`

> **Curriculum Mapping:** IPS Class 01: Time Complexity 1 (Asymptotics & Factor Pairing)  
> **Source Language:** `JAVA`  
> **Source File:** [`CountFactors.java`](./CountFactors.java)  
> **Visual Execution Image:** [`execution_flow.png`](./execution_flow.png)

---

## 🎯 1. Problem Statement & Scaler Context
Given an integer N (up to 10^12), return the total count of distinct positive divisors/factors.

This program represents a core curricular milestone in **Term 2**. Master this implementation from first principles to ensure complete fluency for Scaler lab assessments, competitive benchmarks, and technical interviews.

---

## 🔄 2. Step-by-Step Execution Flow


```mermaid
graph TD
    A["Start: Read integer N"] --> B{"Is i * i <= N?"}
    B -- Yes --> C{"Does N % i == 0?"}
    C -- Yes --> D{"Is i == N / i? (Square Center)"}
    D -- Yes --> E["count += 1 (Count single center square factor)"]
    D -- No --> F["count += 2 (Count symmetric pair: i and N/i)"]
    C -- No --> G["i++"]
    E --> G
    F --> G
    G --> B
    B -- No --> H["Return total factor count"]
```


### Execution Invariants:
- **Time Complexity:** `O(sqrt(N)) time vs O(N) brute force`
- **Auxiliary Space Complexity:** `O(1) auxiliary space`

---

## 📊 3. High-Resolution Visual Execution Diagram

Below is the verified 300 DPI execution trace and performance analysis for this program:

![Execution Flow & Output Visualization](execution_flow.png)

---

## 💻 4. Complete Annotated Source Code

```java
package ips;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

/**
 * Class 01: Time Complexity 1
 * Demonstrates:
 * 1. Brute-Force Factor Counting: O(N)
 * 2. Optimal Factor Counting via Sqrt Decomposition & Factor Pairing: O(sqrt(N))
 * 3. Handling the Perfect Square Edge Case (i == N / i)
 * 4. Benchmarking execution time differences
 */
public class CountFactors {

    /**
     * Brute-Force Factor Counter
     * Scans every integer from 1 to N.
     * Time Complexity: O(N)
     * Space Complexity: O(1)
     */
    public static int countFactorsBruteForce(long n) {
        int count = 0;
        for (long i = 1; i <= n; i++) {
            if (n % i == 0) {
                count++;
            }
        }
        return count;
    }

    /**
     * Optimal Factor Counter using Factor Pairing
     * If a * b = N with a <= b, then a <= sqrt(N).
     * Time Complexity: O(sqrt(N))
     * Space Complexity: O(1)
     */
    public static int countFactorsOptimal(long n) {
        int count = 0;
        // Condition i * i <= n avoids floating-point inaccuracies of Math.sqrt(n)
        for (long i = 1; i * i <= n; i++) {
            if (n % i == 0) {
                if (i == n / i) {
                    // Perfect square edge case (e.g., 6 * 6 = 36): count once!
                    count += 1;
                } else {
                    // Pair of distinct factors (i and n / i)
                    count += 2;
                }
            }
        }
        return count;
    }

    /**
     * Retrieves all sorted factors of N using O(sqrt(N)) scan
     */
    public static List<Long> getFactorsList(long n) {
        List<Long> factors = new ArrayList<>();
        for (long i = 1; i * i <= n; i++) {
            if (n % i == 0) {
                factors.add(i);
                if (i != n / i) {
                    factors.add(n / i);
                }
            }
        }
        Collections.sort(factors);
        return factors;
    }

    public static void main(String[] args) {
        System.out.println("======================================================");
        System.out.println("  SST IPS MODULE - CLASS 01: FACTOR COUNTING DEMO     ");
        System.out.println("======================================================");

        long[] testCases = {24L, 36L, 100L, 100000000L};

        for (long n : testCases) {
            System.out.println("\n------------------------------------------------------");
            System.out.println("Analyzing N = " + n);
            
            // Factor Listing
            List<Long> factors = getFactorsList(n);
            System.out.println("All Factors (" + factors.size() + " total): " + factors);

            // Optimal execution
            long startOptimal = System.nanoTime();
            int optCount = countFactorsOptimal(n);
            long endOptimal = System.nanoTime();
            double optDurationMs = (endOptimal - startOptimal) / 1e6;

            System.out.printf("Optimal O(sqrt(N)) Result: %d factors | Time: %.4f ms%n", optCount, optDurationMs);

            // Brute force execution (only for N <= 10^8 to avoid excessive wait)
            if (n <= 100000000L) {
                long startBrute = System.nanoTime();
                int bruteCount = countFactorsBruteForce(n);
                long endBrute = System.nanoTime();
                double bruteDurationMs = (endBrute - startBrute) / 1e6;

                System.out.printf("Brute Force O(N)   Result: %d factors | Time: %.4f ms%n", bruteCount, bruteDurationMs);
                if (bruteDurationMs > 0 && optDurationMs > 0) {
                    System.out.printf("=> Sqrt Optimization Speedup: %.1fx faster!%n", bruteDurationMs / optDurationMs);
                }
            }
        }

        // Extremely large number demonstration
        long largeN = 1000000000000L; // 10^12
        System.out.println("\n------------------------------------------------------");
        System.out.println("EXTREME TEST: N = 10^12 (1,000,000,000,000)");
        System.out.println("Brute force O(N) would require ~10,000 seconds (~2.7 hours)!");
        long t0 = System.nanoTime();
        int countLarge = countFactorsOptimal(largeN);
        long t1 = System.nanoTime();
        System.out.printf("Optimal O(sqrt(N)) calculated %d factors in %.3f ms!%n", countLarge, (t1 - t0) / 1e6);
        System.out.println("======================================================");
    }
}

```

---

## ⚠️ 5. Scaler Exam Traps & Interview Gotchas

- **Trap 1:** Perfect square double-counting trap: For N = 36, at i = 6, counting both 6 and 36/6 gives 10 factors instead of 9! Must check `if (i == N / i)`.
- **Trap 2:** Integer overflow on `i * i`: When N is up to 10^12, `i` reaches 10^6. If `i` is an `int`, `i * i` can overflow! Use `long i`.
- **Trap 3:** 10^8 operations CPU rule: For N = 10^8, brute force takes 100ms. For N = 10^12, brute force takes 2.7 hours! O(sqrt(N)) takes under 4 milliseconds.

---

## 🚀 6. How to Run Locally

### Compile & Execute:
```bash
javac -d bin CountFactors.java && java -cp bin ips.CountFactors
```
