# Class 03 Summary: Space Complexity & Memory Management
**Module**: Introduction to Problem Solving (IPS)  
**Track**: Data Structures & Algorithms  
**Topic**: Space Complexity, Call Stack Execution, Heap Memory & Pass-by-Value  
**Reference Video**: `Space_Complexity_&_Memory_Management_-_Class_Scaler_Academy.mp4`  

---

## 1. Executive Summary & The Core Narrative
Programs do not execute in an abstract void; they reside in physical RAM. Understanding space complexity requires peeling back the runtime abstraction to see how memory is partitioned and managed:

1. **Space Complexity Definition**: The maximum auxiliary (extra) memory allocated at **any single point in time** during the program's lifecycle (Worst Case). It is **not** the sum of all allocations over all time!
2. **Online Judge Memory Limits**: The standard boundary is **256 MB** (or 512 MB). Exceeding this triggers a **Memory Limit Exceeded (MLE)** verdict.
3. **The Dual Memory Architecture**:
   - **Stack Memory**: Fast, fixed LIFO structure storing function activation frames, primitive variables, and references.
   - **Heap Memory**: Dynamic memory arena storing actual objects, arrays, and complex data structures (`new`).
4. **Call Stack Lifecycle**: When a function is called, its stack frame is pushed. When it returns, its frame is immediately destroyed, freeing its memory.
5. **Java's Memory Model Trap**: Java is strictly **pass-by-value**. For objects and arrays, the *value of the reference (pointer address)* is copied. Modifying an array element inside a function alters heap memory; reassigning the reference variable inside a function only rebinds the local copy, leaving the caller unaffected.

---

## 2. Memory Architecture & Stack vs. Heap Diagram
```mermaid
graph LR
    subgraph STACK ["STACK MEMORY (LIFO)"]
        direction TB
        F3["Stack Frame: add()<br/>int x = 10, y = 20<br/>return 30 (Popped!)"]
        F2["Stack Frame: fun()<br/>int[] a = #4k (reference)<br/>sum = 30"]
        F1["Stack Frame: main()<br/>int x = 10, y = 20<br/>int[] ar = #4k (reference)"]
    end
    
    subgraph HEAP ["HEAP MEMORY (Dynamic Storage)"]
        direction TB
        Obj1["Array Object at #4k<br/>[90, 50, 0]<br/>Contiguous 12 Bytes"]
        Obj2["Array Object at #7k<br/>[0, 0, 0, 0, 0]<br/>Contiguous 20 Bytes"]
    end

    F1 -->|Points to| Obj1
    F2 -->|Points to| Obj1
```

---

## 3. High-Yield Takeaways
- **Auxiliary Space vs Input Space**: Space complexity refers to Auxiliary Space (extra memory used by the algorithm, excluding the input data).
- **MLE Thresholds**:
  - `long arr[10^8]` $\implies 800\text{ MB} > 256\text{ MB} \implies$ **MLE**.
  - `int arr[10^7]` $\implies 40\text{ MB} < 256\text{ MB} \implies$ **Safe**.
- **Stack Depth**: Non-recursive sequential function calls take $O(1)$ stack space because frames are popped before the next call begins.
