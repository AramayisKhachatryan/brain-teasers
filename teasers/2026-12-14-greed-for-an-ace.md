---
number: 26
date: 2026-12-14
title: "Greed for an ACE"
difficulty: 4
status: solved
solved_by: [armen]
solved_on: 2026-12-15
---

## Problem
What is the expected number of cards that need to be turned over in a regular 52-card deck in order to see the first ace?

## Solution
The answer is $\dfrac{53}{5} = 10.6$ cards.

**Gaps.** The 4 aces split the 48 other cards into 5 gaps: before the first ace, between aces, and after the last one. By symmetry each of the 48 non-aces is equally likely to land in any of the 5 gaps, so each one lies before the first ace with probability $\frac15$.

**Count.** The cards turned over are the non-aces before the first ace, plus the ace itself:

$$E = 1 + 48 \cdot \tfrac15 = \tfrac{53}{5}.$$

**Another way.** A fixed non-ace comes before all 4 aces exactly when it is first among those 5 cards, which has probability $\frac15$. That is the same indicator, by linearity of expectation.

**In general**, with $n$ cards of which $k$ are special, the first special card is at position $\dfrac{n+1}{k+1}$ on average.

## Notes
Armen solved it; Aramayis didn't. No hints.

A classic quant-interview question. Interviewers like the indicator-variable argument (one line, no sums); the slow way, summing $P(X > j)$, gives the same answer.

Source: [BrainStellar #209](https://brainstellar.com/puzzles/hard/209)
