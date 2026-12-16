---
number: 28
date: 2026-12-16
title: "Ping-pong Progression"
difficulty: 6
status: solved
solved_by: [aramayis, armen]
solved_on: 2026-12-16
---

## Problem
Alice and Bob play table tennis, with Bob’s probability of winning any given point being 30%. They play until someone reaches a score of 21. What, approximately, is the expected number of points played?

## Solution
About **30 points** (slightly less).

**If only Alice could win.** The game would end at Alice's 21st point. Each point is hers with probability $0.7$, so each of her points costs on average $1/0.7$ points played, and the length has mean
$$\frac{21}{0.7} = 30$$
(a negative binomial). Equivalently, by Wald's identity: Alice's points at the end $= 21$, and on average they equal $0.7\,E[N]$.

**Bob winning.** The game also stops if Bob reaches 21 first. He would need at least 21 of the first 41 points, while he expects $0.3 \cdot 41 \approx 12.3$ with standard deviation $\sqrt{41 \cdot 0.21} \approx 2.9$: about 3 standard deviations up, a chance of roughly $0.3\%$. Then the game ends a little early, so $E[N]$ is just under 30.

## Notes
Both solved it the same day, no hints. The first idea was "$0.7N = 21$"; afterwards Claude explained what makes it a full answer: why it holds on average (Wald's identity, or the negative binomial mean) and why Bob's rare wins only lower it slightly.

Source: Winkler, *Mathematical Puzzles*, puzzle #104
