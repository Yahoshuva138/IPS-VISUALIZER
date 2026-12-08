# 📁 Program: `MemoryManagementSimulator`

> **Curriculum Mapping:** IPS Class 03: Space Complexity & Memory Management  
> **Source Language:** `JAVA`  
> **Source File:** [`MemoryManagementSimulator.java`](./MemoryManagementSimulator.java)  
> **Visual Execution Image:** [`execution_flow.png`](./execution_flow.png)

---

## 🎯 1. Problem Statement & Scaler Context
Demonstrate Call Stack activation record allocation, Heap shared references, Java pass-by-value pointer semantics, and 256MB MLE memory calculations.

This program represents a core curricular milestone in **Term 2**. Master this implementation from first principles to ensure complete fluency for Scaler lab assessments, competitive benchmarks, and technical interviews.

---

## 🔄 2. Step-by-Step Execution Flow


```mermaid
sequenceDiagram
    participant OS as OS / JVM Memory
    participant Stack as Call Stack (Threads)
    participant Heap as Heap Memory (Objects)

    Note over Stack: main() invoked
    Stack->>Stack: Push main() Activation Frame
    Stack->>Heap: new int[]{10, 20, 30}
    Heap-->>Stack: Returns address 0x7344699f

    Note over Stack: Call modifyElement(originalArray)
    Stack->>Stack: Push modifyElement() Frame
    Note over Stack: Param 'a' gets copy of pointer 0x7344699f
    Stack->>Heap: Mutate a[1] = 999 at 0x7344699f
    Stack->>Stack: Pop modifyElement() Frame

    Note over Stack: Call reassignReference(originalArray)
    Stack->>Stack: Push reassignReference() Frame
    Stack->>Heap: new int[]{100, 200, 300} at 0x6b95977
    Note over Stack: Local param 'a' rebound to 0x6b95977
    Stack->>Stack: Pop reassignReference() Frame
    Note over Stack: main's originalArray is STILL 0x7344699f!
```


### Execution Invariants:
- **Time Complexity:** `O(1) per stack push/pop operation`
- **Auxiliary Space Complexity:** `Sequential helper calls consume peak O(1) auxiliary stack space!`

---

## 📊 3. High-Resolution Visual Execution Diagram

Below is the verified 300 DPI execution trace and performance analysis for this program:

![Execution Flow & Output Visualization](execution_flow.png)

---

## 💻 4. Complete Annotated Source Code

```java
package ips;

import java.util.Arrays;

/**
 * Class 03: Space Complexity & Memory Management
 * Demonstrates:
 * 1. Stack Activation Records (Function call frames, LIFO lifecycles)
 * 2. Heap Dynamic Allocation (Objects and arrays instantiated via 'new')
 * 3. Java's Pass-by-Value Reference Semantics:
 *    - Mutating elements alters the shared heap object.
 *    - Reassigning the pointer rebinds the local copy only, leaving caller unaffected!
 * 4. Memory Limit Exceeded (MLE) calculation formulas
 */
public class MemoryManagementSimulator {

    // Helper functions simulating sequential call stack frames
    static int add(int x, int y) {
        System.out.println("    [PUSH Frame: add()] calculating " + x + " + " + y);
        int res = x + y;
        System.out.println("    [POP Frame: add()] returning " + res);
        return res;
    }

    static int product(int x, int y) {
        System.out.println("    [PUSH Frame: product()] calculating " + x + " * " + y);
        int res = x * y;
        System.out.println("    [POP Frame: product()] returning " + res);
        return res;
    }

    static int subtract(int x, int y) {
        System.out.println("    [PUSH Frame: subtract()] calculating " + x + " - " + y);
        int res = x - y;
        System.out.println("    [POP Frame: subtract()] returning " + res);
        return res;
    }

    /**
     * Case 1: Modifying array element through reference
     */
    static void modifyElement(int[] a) {
        System.out.println("  -> Inside modifyElement: a points to heap object: " + a);
        a[1] = 999; // Mutates heap memory directly!
        System.out.println("  -> Inside modifyElement: set a[1] = 999");
    }

    /**
     * Case 2: Reassigning reference parameter (The Classic Exam Trap)
     */
    static void reassignReference(int[] a) {
        System.out.println("  -> Inside reassignReference: a initially points to: " + a);
        a = new int[]{777, 888}; // Rebinds local variable 'a' to a new heap object!
        System.out.println("  -> Inside reassignReference: a rebound to new heap object: " + a);
        a[0] = 555;
    }

    public static void main(String[] args) {
        System.out.println("================================================================");
        System.out.println("  SST IPS MODULE - CLASS 03: MEMORY & CALL STACK SIMULATOR       ");
        System.out.println("================================================================");

        // DEMO 1: Sequential Call Stack Execution
        System.out.println("\n[DEMO 1: Sequential Call Stack Lifecycle]");
        System.out.println("Notice: Each function frame is popped BEFORE the next function is invoked.");
        System.out.println("Therefore, peak stack depth = 2 frames => O(1) auxiliary stack space!\n");

        int a = 10, b = 20;
        int t1 = add(a, b);
        int t2 = product(a, b);
        int t3 = subtract(a, b);
        System.out.println("Final Combined Result: " + (t1 + t2 + t3));

        // DEMO 2: Element Mutation vs Reference Reassignment
        System.out.println("\n----------------------------------------------------------------");
        System.out.println("[DEMO 2: Java Pass-by-Value Reference Semantics]");
        int[] originalArray = {10, 20, 30};
        System.out.println("Initial array in main: " + Arrays.toString(originalArray));
        System.out.println("main's reference address: " + originalArray);

        System.out.println("\n1. Calling modifyElement(originalArray)...");
        modifyElement(originalArray);
        System.out.println("After modifyElement, main's array is: " + Arrays.toString(originalArray));
        System.out.println("=> RESULT: originalArray[1] changed to 999 because both references shared heap object!");

        System.out.println("\n2. Calling reassignReference(originalArray)...");
        reassignReference(originalArray);
        System.out.println("After reassignReference, main's array is: " + Arrays.toString(originalArray));
        System.out.println("=> RESULT: main's array is UNTOUCHED! Reassigning pointer inside helper only affected local copy!");

        // DEMO 3: MLE Mathematics
        System.out.println("\n----------------------------------------------------------------");
        System.out.println("[DEMO 3: Memory Limit Exceeded (MLE) Calculations]");
        double mleLimitMB = 256.0;
        
        long sizeN1 = 10_000_000L; // 10^7
        double memIntN1 = (sizeN1 * 4.0) / (1024 * 1024);
        System.out.printf("1. int array of size 10^7:    %7.2f MB  (< %.0f MB => SAFE)%n", memIntN1, mleLimitMB);

        long sizeN2 = 100_000_000L; // 10^8
        double memLongN2 = (sizeN2 * 8.0) / (1024 * 1024);
        System.out.printf("2. long array of size 10^8:   %7.2f MB  (> %.0f MB => MLE TRIGGERED!)%n", memLongN2, mleLimitMB);

        System.out.println("================================================================");
    }
}

```

---

## ⚠️ 5. Scaler Exam Traps & Interview Gotchas

- **Trap 1:** Sequential calls vs Nested calls: If func1() finishes and returns before func2() starts, their stack frames reuse the SAME memory! Peak stack depth is 2, NOT additive.
- **Trap 2:** Java is ALWAYS Pass-by-Value: When passing an array, Java copies the POINTER value. Mutating fields changes heap state, but reassigning the parameter variable `a = new int[...]` NEVER affects the caller!
- **Trap 3:** 256MB MLE Math: 1 Integer = 4 Bytes. 10^7 ints = 40,000,000 Bytes = 38.15 MB (SAFE). 10^8 longs = 800,000,000 Bytes = 762.94 MB (> 256 MB => MLE CRASH!).

---

## 🚀 6. How to Run Locally

### Compile & Execute:
```bash
javac -d bin MemoryManagementSimulator.java && java -cp bin ips.MemoryManagementSimulator
```
