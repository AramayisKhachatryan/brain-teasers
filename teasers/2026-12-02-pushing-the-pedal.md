---
number: 25
date: 2026-12-02
title: "Pushing the Pedal"
difficulty: 4
status: solved
solved_by: [aramayis, armen]
solved_on: 2026-12-02
---

## Problem
You are standing to the right of your bicycle, steadying it with your left hand on the seat. The right pedal is in its down (6 o’clock) position. With your right hand, you push the pedal leftward (clockwise, toward 7 o’clock).

Does the bike go forward or backward?

## Solution
**The bike goes backward.**

Seen from your side (the right side), the front of the bike is on your right. So pushing the bottom pedal leftward, toward 7 o'clock, means pushing it toward the back of the bike, with a backward force on it.

Suppose the bike rolled forward. The cranks would then turn forward (clockwise from where you stand), and the bottom pedal would move backward *relative to the frame*. But the frame itself moves forward much more: one turn of the cranks moves the bike by the gear ratio times the wheel's circumference, far more than the pedal's own circle. So in the ground's frame the bottom pedal would move **forward**, against your push. A push can't do that from rest, because it would be doing negative work.

So the bike rolls backward. A wheel turning backward drags the chain and cranks backward too (the freewheel only lets the wheel overrun forward), and the bottom pedal moves leftward over the ground, along with your hand. The surprise is that relative to the bike, the cranks turn the *other* way, counterclockwise, opposite to the direction you pushed.

## Notes
Both of us solved it on the day it was given, with no hints.

The argument only needs the bike to move more per crank turn than the pedal's circle does, which is true in any normal gear: about 2 m or more per turn against a crank of about 17 cm. With an absurdly low gear (a wheel that moves less than the pedal's circle) the answer would flip.

Source: Winkler, *Mathematical Puzzles*, puzzle #105
