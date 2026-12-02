---
number: 24
date: 2026-11-26
title: "Spinning Switches"
difficulty: 6
days: 6
status: solved
solved_by: []
solved_on: 2026-12-01
---

## Problem
Four identical, unlabeled switches are wired in series to a light bulb. The switches are simple buttons whose state cannot be directly observed, but can be changed by pushing; they are mounted on the corners of a rotatable square. At any point, you may push, simultaneously, any subset of the buttons, but then an adversary spins the square. (The bulb lights only when all four switches are on, and you see the bulb at once.) Is there an algorithm that will enable you to turn on the bulb in at most a fixed number of spins?

## Hints
1. First solve a smaller version: just two switches at the ends of a stick, which the adversary may flip end-for-end after each push. Then look at the square's four corners as two diagonal pairs. *(asked by Aramayis)*
2. Don't aim straight for "all on". First aim for a position where the two switches on each diagonal are in the same state: then the square behaves exactly like the 2-switch problem. Pushing a whole diagonal at once is a safe move along the way. *(asked by Aramayis)*

## Solution
**Yes: at most 15 pushes (14 spins) always turn the bulb on.**

Write the moves as **F** (push all four), **D** (push one diagonal pair), **A** (push two adjacent switches) and **S** (push one switch). The sequence is
$$
\text{FDF A FDF S FDF A FDF}.
$$
The bulb lights the moment all four are on, and the sequence stops there.

**Two switches.** They are either the same or different. If the same (both off), push both. If different, pushing either one makes them the same, then push both. So "both, one, both" always works, whatever the spins do.

**Four switches, symmetric case.** Call a position *symmetric* if the two switches on each diagonal agree. A spin then just swaps the diagonals, so each diagonal acts like one switch of a 2-switch problem: F pushes both "switches", D pushes one. So F, D, F lights the bulb from any symmetric position.

**Getting to symmetric.** For each diagonal, record whether its two switches *differ*. That is again a pair of yes/no values, and it's symmetric exactly when both are "no".
- F and D flip both switches of a diagonal or neither, so they never change the differences. The FDF test therefore leaves them alone.
- A (two adjacent) pushes one switch from each diagonal, so it flips both differences.
- S flips the difference of one diagonal.

So the differences form their own 2-switch problem, with A as "push both" and S as "push one". Its solution is A, S, A. Before the first move and after each one, run FDF to try whether you're symmetric yet:
$$
(\text{FDF})\ \text{A}\ (\text{FDF})\ \text{S}\ (\text{FDF})\ \text{A}\ (\text{FDF}).
$$
At some stage the differences reach "both no", and the FDF right after it lights the bulb. That's $4 \cdot 3 + 3 = 15$ pushes. A check of all 15 starting positions against every choice of spins confirms it.

## Notes
Nobody solved it, in 6 days (4 at first, then two more at Aramayis's request), after two hints, both asked by Aramayis. Aramayis worked out the 2-switch case on their own, but couldn't get from there to four switches with the diagonals.

The idea is to nest the 2-switch solution inside itself: an outer level (A, S, A) fixes the *differences* on the diagonals, and an inner level (F, D, F) tries all-on after each outer step. The same trick works for $n$ switches on a rotating regular $n$-gon whenever $n$ is a power of 2, with $2^n - 1$ pushes; for any other $n$ no strategy can guarantee it.

Source: Winkler, *Mathematical Puzzles*, puzzle #63
