---
number: 27
date: 2026-12-16
title: "Domino covering"
difficulty: 2
status: solved
solved_by: [aramayis, armen]
solved_on: 2026-12-16
---

## Problem
An 8x8 chessboard can be entirely covered by 32 dominoes of size 2x1. Suppose we cut off two opposite corners of chess (i.e. two white blocks or two black blocks). Prove that now it is impossible to cover the remaining chessboard with 31 dominoes.

## Solution
Colour the board like a chessboard. Every domino covers two neighbouring squares, and neighbours always have different colours, so **each domino covers exactly one white and one black square**.

The full board has 32 white and 32 black squares. Opposite corners have the same colour, so cutting them off leaves 30 of one colour and 32 of the other.

31 dominoes would cover 31 white and 31 black squares, but the board doesn't have 31 of each. So no covering exists.

## Notes
Both solved it, no hints.

The classic colouring (invariant) argument: find a quantity each piece changes in a fixed way, then show the target can't match it. The same idea answers the follow-up: remove *any* one white and one black square, and a covering always exists (Gomory's theorem).

Source: [BrainStellar #123](https://brainstellar.com/puzzles/medium/123)
