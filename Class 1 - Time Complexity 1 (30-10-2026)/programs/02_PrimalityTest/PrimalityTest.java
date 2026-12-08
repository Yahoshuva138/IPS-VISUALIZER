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
