# Exam Cheat Sheet: Space Complexity & Memory Management
**Module**: Introduction to Problem Solving (IPS)  

---

## ⚡ High-Yield Memory Sizes & Formulas
| Type | Bits | Bytes | Quick Sizing Rule |
| :--- | :--- | :--- | :--- |
| `boolean` / `byte` | 8 | 1 | $10^8$ booleans $\approx 100\text{ MB}$ |
| `char` | 16 | 2 | $10^7$ chars $\approx 20\text{ MB}$ |
| `int` / `float` | 32 | 4 | **$10^7$ ints $\approx 40\text{ MB}$, $10^8$ ints $\approx 400\text{ MB}$** |
| `long` / `double` | 64 | 8 | **$10^7$ longs $\approx 80\text{ MB}$, $10^8$ longs $\approx 800\text{ MB}$ (MLE!)** |
| `Pointer / Ref` | 32/64 | 4 / 8 | Heap reference addresses |

---

## 🧠 Peak Space Rule
$$\text{Space Complexity} = \max_{t} \{\text{Auxiliary Memory In Use at time } t\}$$
- Deallocated memory does **not** accumulate toward peak space complexity.
- A loop running $N$ times that creates and drops a 10-element array per iteration uses **$O(1)$** auxiliary space, not $O(N)$!

---

## ⚠️ Top 3 Exam Traps
1. **The Reassignment Illusion**:
   - `void f(int[] a) { a = new int[5]; }`
   - Reassigning parameter `a` modifies ONLY the local pointer in the stack frame. The caller's array reference remains completely unchanged!
2. **Confusing Input Space with Auxiliary Space**:
   - If an algorithm scans an existing $N$-element array and uses 3 integer pointers, its auxiliary space is **$O(1)$**, NOT $O(N)$!
3. **Recursive Stack Overhead**:
   - Even if a recursive function allocates no local arrays, each recursive call consumes 1 stack frame. A recursive depth of $N$ costs **$O(N)$ auxiliary space**!
