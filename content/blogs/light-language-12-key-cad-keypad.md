---
title: "Light Language: Why a 12-Key CAD Keypad Needs It"
seoDesc: "Twelve keys and no screen. Here is how we designed a light language that guides the next command, signals right or wrong, and tests every LED on boot."
date: "2026-11-29T23:40:00Z"
lang: "en"
---

# Light Language: Why a 12-Key CAD Keypad Needs It

A 12-key pad has no screen. That single constraint decides everything else about the product.

On a full keyboard you can afford to be vague: 104 keys, printed legends, and the user's eyes do the work. On 12 keys, vagueness is fatal. If the user cannot tell which key to press next, or whether the last command succeeded, the device is just a smaller keyboard with fewer options — and a smaller keyboard is a worse keyboard.

So we stopped treating the LEDs as decoration and designed them as the device's **only output channel**. We call it a light language, and it has grammar.

## One channel means every light must mean something

The rule we set early: **if a light pattern appears and the user cannot say what it means, that pattern does not ship.**

That sounds obvious. It is not, because decorative lighting is easy and functional lighting is hard. A gradient sweep costs an afternoon. Deciding whether a failed command should flash twice or pulse once — and then holding that decision across every feature for years — costs a design system.

We kept five layers. Nothing else is allowed to emit light.

| Layer | When | What the user sees | Duration |
|---|---|---|---|
| **L0 Self-test** | Power on | Keys light in sequence, then all on 300 ms, then off | ≤ 2 s |
| **L1 Idle** | Nothing happening | Current profile's keys at low brightness (≤ 15%) | Continuous |
| **L2 Guide** | A command is triggered | **Only the next key lights**, full brightness | Until pressed, or 3 s timeout |
| **L3 Verdict** | Training mode | Correct: green, one pulse. Wrong: red, two pulses | 800 ms |
| **L4 Alert** | Fault | Amber, three slow flashes | Until resolved |

Five layers is a deliberate ceiling. Every new feature request has to justify itself as one of these five, or it does not get a light.

## Why the guide lights exactly one key

L2 is the layer that defines the product, and it has one non-negotiable rule: **only one key is lit at a time.**

The temptation is to light the whole candidate set — "these four keys are relevant right now." It looks helpful and it destroys the mechanism. Four lit keys is a menu. One lit key is an instruction. A menu puts the decision back on the user; an instruction removes it.

This is also why the pattern is proprietary. Key remapping is open — we support VIA, so you can reassign anything — but the guiding sequence is not exposed to third-party tools. The moment the sequence becomes configurable, it stops being an instruction and becomes another thing to configure.

## Color alone fails, so the verdict is encoded twice

L3 tells a trainee whether a drawing step was right. Our first version used green and red. Then we tested it with the two conditions that break single-channel encoding:

- **Color vision deficiency.** Roughly 1 in 12 men has some form of it. Red and green are the worst pair to rely on.
- **Ambient light.** A workshop with daylight on the desk washes out low-saturation color differences long before it washes out timing.

So the verdict carries two channels: **hue and rhythm.** Correct is one pulse. Wrong is two pulses. If you cannot see the color, you can still count the flashes. That redundancy is not accessibility polish bolted on afterward — it is the reason the layer works at all.

## The boot sequence is a hardware test wearing a costume

L0 lights all twelve keys in sequence at power-on. It reads as a personality moment — twelve keys, twelve colors, a short ritual before work.

It is also a diagnostic. The sequence is driven key by key. If one LED, or one driver channel, or one solder joint is bad, **the sequence breaks at that key.** The user notices immediately, before they trust the device with a drawing.

We did not add a separate self-test mode. We made the ritual do the work. A boot animation that ships for personality reasons is decoration; one that fails visibly when hardware fails is instrumentation.

## What we deliberately did not publish

This article explains the layers and the reasoning behind them. It does not contain the mapping data — which command lights which key, in which software, in what order.

That data is the actual asset. Twelve LEDs can be copied in a week. The mapping across AutoCAD, SolidWorks, SketchUp and Revit takes a trained corpus and years of iteration, and it cannot be reverse-engineered from a photograph of the hardware.

If you want to see how the layers behave on a real drawing, that is what the training build is for — see [the product page](/products/) for what ships first.

## FAQ

**Why only 12 keys?**
Because the pad is for commands, not typing. Twelve is enough for the high-frequency set once the device can guide the next step; more keys would push us back toward "smaller keyboard."

**Can I remap the keys?**
Yes. The pad ships with four CAD profiles and supports VIA, so key assignments, macros and layers are yours to change. The guiding sequence stays fixed.

**Do the lights work in daylight?**
That is why the verdict layer uses timing as well as color. Brightness tops out at 60% by default and can be turned down or off entirely if you work in a dark room.

---

*BindVor builds a 12-key pad and training software for people who draw for a living. Drawings are graded on your own machine, never uploaded.*

*Related: [why CAD shortcuts break when you switch software](/blog/) · [all writing](/blog/)*
