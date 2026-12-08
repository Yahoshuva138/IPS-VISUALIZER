# Homework & Assignment Problem Set: Space Complexity & Memory Management
**Module**: Introduction to Problem Solving (IPS)  
**Track**: Data Structures & Algorithms  

---

## Assignment Problem 1: Memory Budget Calculator
### Problem Statement
A competitive programming contest problem specifies:
- Input: An array of $N$ integers ($1 \le N \le 2 \times 10^7$).
- System Memory Limit: $128\text{ MB}$.
- System Time Limit: $1.0\text{ s}$.

An engineer submits two solutions:
1. **Solution A**: Instantiates an auxiliary integer frequency array of size $2 \times 10^7$: `int[] count = new int[N];`.
2. **Solution B**: Instantiates a 2D boolean grid: `boolean[][] visited = new boolean[10000][10000];`.

Will either solution trigger **Memory Limit Exceeded (MLE)**? Justify with exact byte calculations.

### Solution Analysis:
#### Solution A:
- Array of $2 \times 10^7$ `int` values.
- Size per `int` $= 4\text{ bytes}$.
- Total Memory $= 2 \times 10^7 \times 4\text{ bytes} = 8 \times 10^7\text{ bytes} = 80\text{ MB}$.
- Comparison: $80\text{ MB} < 128\text{ MB}$.
- **Verdict**: Solution A **passes** within memory limits.

#### Solution B:
- 2D grid of size $10,000 \times 10,000 = 10^8$ boolean entries.
- In Java, a `boolean` in an array occupies $1\text{ byte}$.
- Total Memory $\approx 10^8 \times 1\text{ byte} = 100\text{ MB}$.
- Plus overhead of $10,000$ row object references ($10,000 \times 8\text{ bytes} \approx 80\text{ KB}$).
- Total Memory $\approx 100.1\text{ MB} < 128\text{ MB}$.
- **Verdict**: Solution B passes memory, but its quadratic initialization time ($10^8$ ops) may run close to the $1.0\text{ s}$ time limit!

---

## Assignment Problem 2: Call Stack Trace & Output Prediction
Predict the exact console output of the following Java program and trace the maximum call stack depth:

```java
public class MemoryTrace {
    public static void modify(int[] arr, int val) {
        val = 999;
        arr[0] = 500;
        arr = new int[]{1, 2, 3};
        arr[0] = 888;
    }
    
    public static void main(String[] args) {
        int x = 10;
        int[] data = {100, 200};
        modify(data, x);
        System.out.println("x = " + x);
        System.out.println("data[0] = " + data[0]);
    }
}
```

### Trace & Output:
1. `x = 10` is a primitive. When passed to `modify`, its value `10` is copied into local variable `val`. Changing `val = 999` has **zero** effect on `x`.
2. `data` points to heap address `#arr1` (`[100, 200]`).
3. `arr[0] = 500` modifies heap object `#arr1` $\implies$ `#arr1[0]` becomes `500`.
4. `arr = new int[]{1, 2, 3}` allocates a brand new object `#arr2` in heap and points local variable `arr` to `#arr2`.
5. `arr[0] = 888` modifies `#arr2[0]`. `#arr1` is untouched!
6. Output:
   ```text
   x = 10
   data[0] = 500
   ```
7. **Maximum Stack Depth**: 2 frames (`main` + `modify`).
