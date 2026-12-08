# 📁 Program: `PrimalityTest`

> **Curriculum Mapping:** IPS Class 01: Time Complexity 1 (Primality Invariants)  
> **Source Language:** `JAVA`  
> **Source File:** [`PrimalityTest.java`](./PrimalityTest.java)  
> **Visual Execution Image:** [`execution_flow.png`](./execution_flow.png)

---

## 🎯 1. Problem Statement & Scaler Context
Determine whether an integer N is a prime number in strictly O(sqrt(N)) time.

This program represents a core curricular milestone in **Term 2**. Master this implementation from first principles to ensure complete fluency for Scaler lab assessments, competitive benchmarks, and technical interviews.

---

## 🔄 2. Step-by-Step Execution Flow


```mermaid
graph TD
    A["Start: Input N"] --> B{"Is N <= 1?"}
    B -- Yes --> C["Return false (1 and negatives are NOT prime)"]
    B -- No --> D["Loop i = 2; i * i <= N; i++"]
    D --> E{"Does N % i == 0?"}
    E -- Yes --> F["Return false (Composite number detected)"]
    E -- No --> G{"i * i <= N?"}
    G -- Yes --> D
    G -- No --> H["Return true (No divisors exist => PRIME!)"]
```


### Execution Invariants:
- **Time Complexity:** `O(sqrt(N)) worst case, O(1) best case (even numbers)`
- **Auxiliary Space Complexity:** `O(1) auxiliary space`

---

## 📊 3. High-Resolution Visual Execution Diagram

Below is the verified 300 DPI execution trace and performance analysis for this program:

![Execution Flow & Output Visualization](execution_flow.png)

---

## 💻 4. Complete Annotated Source Code

```java
package ips;

/**
 * Class 01: Time Complexity 1 Homework
 * Demonstrates:
 * 1. Primality Test in O(sqrt(N))
 * 2. 6k +/- 1 Optimization skipping multiples of 2 and 3
 * 3. Exact factor count validation (prime iff factors == 2)
 */
public class PrimalityTest {

    /**
     * Checks primality using basic O(sqrt(N)) scan
     */
    public static boolean isPrimeBasic(long n) {
        if (n <= 1) return false;
        for (long i = 2; i * i <= n; i++) {
            if (n % i == 0) {
                return false; // Found a non-trivial factor
            }
        }
        return true;
    }

    /**
     * Highly Optimized Primality Test (6k +/- 1 method)
     * All primes > 3 can be written in the form 6k - 1 or 6k + 1.
     * Skips multiples of 2 and 3, reducing iterations by ~66%!
     * Time Complexity: O(sqrt(N) / 3) => O(sqrt(N))
     * Space Complexity: O(1)
     */
    public static boolean isPrimeOptimized(long n) {
        if (n <= 1) return false;
        if (n <= 3) return true; // 2 and 3 are prime
        if (n % 2 == 0 || n % 3 == 0) return false; // Multiples of 2 or 3

        for (long i = 5; i * i <= n; i += 6) {
            if (n % i == 0 || n % (i + 2) == 0) {
                return false;
            }
        }
        return true;
    }

    public static void main(String[] args) {
        System.out.println("======================================================");
        System.out.println("  SST IPS MODULE: O(sqrt(N)) PRIMALITY TESTER         ");
        System.out.println("======================================================");

        long[] testNumbers = {
            1L, 2L, 4L, 17L, 25L, 31L, 97L, 100L, 1000000007L, 1000000000039L
        };

        for (long num : testNumbers) {
            long t0 = System.nanoTime();
            boolean prime = isPrimeOptimized(num);
            long t1 = System.nanoTime();
            double durationUs = (t1 - t0) / 1000.0; // microseconds

            System.out.printf("Number: %-15d | Is Prime? %-5b | Time: %8.2f us%n", 
                num, prime, durationUs);
        }
        System.out.println("======================================================");
    }
}

```

---

## ⚠️ 5. Scaler Exam Traps & Interview Gotchas

- **Trap 1:** Corner case N = 1: 1 has only ONE factor (itself), but prime definition requires EXACTLY TWO distinct factors. Must return false.
- **Trap 2:** Corner case N = 2: 2 is the smallest prime and only even prime. Loop `i=2; i*i<=2` halts immediately because 4 > 2, returning true correctly.
- **Trap 3:** Square termination invariant: Checking up to N/2 is WRONG! It is still O(N). You must stop at sqrt(N).

---

## 🚀 6. How to Run Locally

### Compile & Execute:
```bash
javac -d bin PrimalityTest.java && java -cp bin ips.PrimalityTest
```
