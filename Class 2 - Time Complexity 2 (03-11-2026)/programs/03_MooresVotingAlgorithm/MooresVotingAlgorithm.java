package ips;

import java.util.Arrays;
import java.util.HashMap;
import java.util.Map;

/**
 * Class 02: Time Complexity 2
 * Demonstrates:
 * 1. Brute-Force Majority Element: O(N^2) (Causes TLE for N = 10^5)
 * 2. Frequency Map Approach: O(N) Time, O(N) Space
 * 3. Boyer-Moore Majority Voting Algorithm: O(N) Time, O(1) Space
 * 4. Proof of Pairwise Cancellation
 * 5. The Critical Importance of Pass 2 Verification
 */
public class MooresVotingAlgorithm {

    /**
     * Brute Force O(N^2) Approach
     * Nested loops count frequencies.
     */
    public static int majorityElementBruteForce(int[] nums) {
        int n = nums.length;
        for (int i = 0; i < n; i++) {
            int count = 0;
            for (int j = 0; j < n; j++) {
                if (nums[j] == nums[i]) {
                    count++;
                }
            }
            if (count > n / 2) {
                return nums[i];
            }
        }
        return -1;
    }

    /**
     * HashMap Approach: O(N) Time, O(N) Space
     */
    public static int majorityElementHashMap(int[] nums) {
        int n = nums.length;
        Map<Integer, Integer> freq = new HashMap<>();
        for (int x : nums) {
            int newCount = freq.getOrDefault(x, 0) + 1;
            freq.put(x, newCount);
            if (newCount > n / 2) {
                return x;
            }
        }
        return -1;
    }

    /**
     * Optimal Boyer-Moore Voting Algorithm
     * Time Complexity: O(N)
     * Space Complexity: O(1) Auxiliary Space
     */
    public static int majorityElementOptimal(int[] nums, boolean printTrace) {
        int n = nums.length;
        int candidate = 0;
        int count = 0;

        if (printTrace) {
            System.out.println("  [PASS 1: Candidate Election via Pairwise Cancellation]");
        }

        // Pass 1: Find candidate
        for (int i = 0; i < n; i++) {
            int current = nums[i];
            if (count == 0) {
                candidate = current;
                count = 1;
                if (printTrace) {
                    System.out.printf("    Index %d: Count was 0 -> New Candidate = %d, Balance = 1%n", i, candidate);
                }
            } else if (current == candidate) {
                count++;
                if (printTrace) {
                    System.out.printf("    Index %d: Matched candidate %d -> Balance incremented to %d%n", i, candidate, count);
                }
            } else {
                count--;
                if (printTrace) {
                    System.out.printf("    Index %d: Diff element %d cancelled against candidate %d -> Balance decremented to %d%n", 
                        i, current, candidate, count);
                }
            }
        }

        if (printTrace) {
            System.out.println("  Surviving Candidate after Pass 1: " + candidate);
            System.out.println("  [PASS 2: Mandatory Verification Count]");
        }

        // Pass 2: Verify candidate
        int actualCount = 0;
        for (int x : nums) {
            if (x == candidate) {
                actualCount++;
            }
        }

        if (printTrace) {
            System.out.printf("    Candidate %d appeared %d times out of %d elements (Threshold: > %d)%n", 
                candidate, actualCount, n, n / 2);
        }

        if (actualCount > n / 2) {
            return candidate;
        } else {
            return -1; // No majority exists!
        }
    }

    public static void main(String[] args) {
        System.out.println("================================================================");
        System.out.println("  SST IPS MODULE - CLASS 02: MOORE'S VOTING ALGORITHM           ");
        System.out.println("================================================================");

        // Case 1: Standard case with majority element
        int[] arr1 = {1, 1, 2, 1, 3, 5, 1};
        System.out.println("\n--- CASE 1: Array with Clear Majority ---");
        System.out.println("Input: " + Arrays.toString(arr1));
        int ans1 = majorityElementOptimal(arr1, true);
        System.out.println(">> Result Majority Element: " + ans1);

        // Case 2: Array with NO majority element (Why Pass 2 is mandatory!)
        int[] arr2 = {2, 13};
        System.out.println("\n--- CASE 2: Array with NO Majority (Pass 2 Trap) ---");
        System.out.println("Input: " + Arrays.toString(arr2));
        int ans2 = majorityElementOptimal(arr2, true);
        System.out.println(">> Result (Expected -1): " + ans2);

        // Case 3: Performance Benchmark on N = 100,000
        int N = 100000;
        int[] largeArr = new int[N];
        // Populate with majority element 42 appearing 60,000 times (> 50%)
        for (int i = 0; i < 60000; i++) largeArr[i] = 42;
        for (int i = 60000; i < N; i++) largeArr[i] = i;

        System.out.println("\n--- CASE 3: Benchmark on N = 100,000 ---");
        System.out.println("Brute-Force O(N^2) would require 10^10 operations (~100 seconds)!");
        
        long t0 = System.nanoTime();
        int ansLarge = majorityElementOptimal(largeArr, false);
        long t1 = System.nanoTime();
        double ms = (t1 - t0) / 1e6;
        
        System.out.printf("Moore's Algorithm O(N) found majority %d in %.3f ms!%n", ansLarge, ms);
        System.out.println("================================================================");
    }
}
