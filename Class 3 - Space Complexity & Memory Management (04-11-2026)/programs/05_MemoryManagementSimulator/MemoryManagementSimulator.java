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
