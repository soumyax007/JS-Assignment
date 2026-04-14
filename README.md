# JS-Assignment 


## Q1 – Digit Gatekeeper
**Approach:** Loop through every integer from L to R. For each, check three conditions:
divisible by K, no digit is 0, and the digit sum is prime. Used a helper isPrime() and
a digitSum() function.
**Complexity:** O((R-L) × log(x)) — log(x) for digit extraction.

## Q2 – Roll-Seed Lock
**Approach:** Apply the even/odd transformation exactly 3 times starting from N.
Then check if result is in [100, 999] and middle digit equals seed.
**Complexity:** O(1) — fixed 3 steps.

## Q3 – Mirror Corridor
**Approach:** Starting from X=0, check each candidate N+X for being a palindrome
(by reversing its string) and divisible by K. Stop at first match or return -1 after 100000.
**Complexity:** O(100000 × d) where d = number of digits.

## Q4 – Fare Calculator
**Approach:** Follow the fare rules in order: base formula, late penalty, distance surcharge,
seed adjustment, then round up to nearest 5 using modulo arithmetic.
**Complexity:** O(1) — all arithmetic.

## Q5 – Skipping Numbers
**Approach:** Iterate m from 1 upward, add m to sum only if m % (seed+2) != 0.
Stop when sum >= N.
**Complexity:** O(m) where m is the answer — grows roughly as O(sqrt(N)).

## Q6 – Contest Score Judge
**Approach:** Compute score = 3a + b - 2c, clamp to 0 if negative, subtract 10 if
total questions > 50, then check PASS (>=60) or FAIL.
**Complexity:** O(1) — all arithmetic.
