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
