# Return vowels from every row

**Session:**
Spiral Order Matrix II - Problem | Scaler Academy

**Question Number:**
03

**Question Type:**
Coding

**Exported using:**
Scaler++

**Export Date:**
November 18, 2026

---

## Problem Statement
Problem Description


You are given a list of strings, A. Your task is to extract all the vowels (both uppercase and lowercase) from each string and return them as a 2D character array.

Each row of the 2D array corresponds to the vowels extracted from a single string in the input list, maintaining the order in which they appear.

If a string has no vowels, the corresponding row will be an empty list [].



Problem Constraints


Input will consist of at least one string.
Each string will contain only alphabets (A-Z, a-z) and spaces.
Vowels to be considered are: a, e, i, o, u (case insensitive).



Input Format


A list of strings.



Output Format


A 2D character array where each row contains the vowels extracted from the corresponding string in the input list.

If a string is empty or has no vowels, the corresponding row will be an empty list [].



Example Input


Input 1:
[
    "Java Programming",
    "Array Data Structure",
    "Computer"
]

Input 2:
[
    "Rhythm",
    "Python"
]




Example Output


Output 1:
[
    ['a', 'a', 'o', 'a', 'i'],
    ['A', 'a', 'a', 'a', 'u', 'u', 'e'],
    ['o', 'u', 'e']
]

Output 2:
[
    [],
    ['o']
]





Example Explanation


Explanation 1:
For "Java Programming", the vowels are a, a, o, a, i.
For "Array Data Structure", the vowels are A, a, a, a, u, u, e.
For "Computer", the vowels are o, u, e.

Explanation 2:
For "Rhythm", no vowels exist, so return [].
For "Python", the vowel is o.

## Code
````
No code found in the editor.
````
