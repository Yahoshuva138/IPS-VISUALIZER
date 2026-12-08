# Good Contest

**Session:**
N/3 Repeat Number - Problem | Scaler Academy

**Question Number:**
05

**Question Type:**
Coding

**Exported using:**
Scaler++

**Export Date:**
November 3, 2026

---

## Problem Statement
Problem Description


A programming contest has three problems and A participants. Problem 1 is easy, problem 2 is medium, and problem 3 is hard.

A participant is called weak if they did not solve all three problems.
The scoreboard was lost. The only remaining information is an integer array B of length 3, where its elements represent the number of participants who solved problems 1, 2, and 3, respectively.

Among all scoreboards consistent with this information, return the minimum possible number of weak participants.



Problem Constraints


1 <= A <= 109
B.length == 3
0 <= B[i] <= A, for every valid index i



Input Format


The first argument is an integer A, the number of participants.
The second argument is an integer array B of length 3, where B[0], B[1], and B[2] are the numbers of participants who solved problems 1, 2, and 3, respectively.



Output Format


Return an integer representing the minimum possible number of weak participants.



Example Input


Input 1:
A = 3
B = [3, 3, 3]
Input 2:
A = 4
B = [4, 4, 3]
Input 3:
A = 1000000000
B = [1000000000, 999999999, 1000000000]



Example Output


Output 1:
0
Output 2:
1
Output 3:
1



Example Explanation


Explanation 1:
All 3 participants can have solved all three problems. Therefore, no participant needs to be weak.

Result: 0
Explanation 2:
Three participants can have solved all three problems. The remaining participant can have solved
problems 1 and 2 but not problem 3, so exactly 1 participant is weak.

Result: 1
Explanation 3:
There are 1000000000 participants, and 999999999 of them solved problem 2. Those 999999999
participants can have solved all three problems, while the remaining participant did not solve
problem 2 and is therefore weak.

Result: 1

## Code
````
No code found in the editor.
````
