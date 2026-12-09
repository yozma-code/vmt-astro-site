---
title: "A Drawing Review Checklist for Work You Did Not Draft"
seoDesc: "A practical checklist for reviewing drawings you did not draft: intent, layers, dimension chains, and how to mark what you cannot verify."
lang: "en"
date: "2026-12-03T00:10:00Z"
---

# A Drawing Review Checklist for Work You Did Not Draft

Reviewing your own drawing is easy. You know what you meant. Reviewing someone else's drawing is a different job: you have to reconstruct the intent before you can judge the geometry, and you have to do it without the assumptions that made the drawing.

This checklist is for that second job. It is not a substitute for the project's own standards. It is a way to keep the review in a fixed order, so the things that are easy to see do not crowd out the things that matter.

## Start with what the drawing is supposed to do

Before you look at a single line, find the answer to one question: what is this drawing for? A construction set, a fabrication drawing, a permit submission and a coordination model are judged by different rules. A missing tolerance is a problem on a fabrication drawing and may be irrelevant on a concept plan.

Write the answer down. If the answer is not in the file, ask. A review that starts from the wrong purpose produces confident comments about the wrong things.

## Check the layers before the geometry

Layer problems are cheap to find and expensive to ignore. They also tell you whether the drawing was built with a system or assembled by hand.

| Check | Why it matters | What to record |
|---|---|---|
| Layer names and purpose | A drawing with mixed purposes is hard to edit and easy to misread | The layers that do not match the project standard |
| Locked or frozen layers | Hidden geometry is invisible in a review but present in the file | Any layer state that hides content unexpectedly |
| External references | A missing reference changes what the drawing appears to contain | Reference name, path and status |
| Line weights and colors | These carry meaning in most office standards | Any layer whose appearance contradicts its purpose |

You are not fixing the drawing. You are recording what a reviewer needs to know before the drawing is used.

## Read the dimensions as a chain, not as numbers

A dimension is not a number. It is a link in a chain that has to close. Read the chain from a fixed origin, and check three things in order:

- **First, the base**: does the chain start from a point that will not move?
- **Second, continuity**: is every segment accounted for, with no gaps and no double counting?
- **Third, closure**: does the chain add up to the overall dimension, and does the overall dimension agree with the geometry?

When a chain does not close, the error is often not in the dimension that looks wrong. It is in the segment that was measured from the wrong origin. Recording the chain, rather than the single number, lets the drafter find the break.

## Treat annotation as part of the drawing

Text, tags, leaders and title blocks are where a drawing explains itself. They are also where the most expensive misunderstandings start, because they are read quickly and trusted completely.

Check the title block against the file name and the revision history. Check that every tag has a leader that lands on the thing it names. Check that notes are attached to the correct view, not left floating at the edge of the sheet.

A note that is correct but attached to the wrong view is worse than a missing note, because it looks finished.

## Mark what you cannot verify

Some things cannot be judged from the drawing: site conditions, material behavior, structural assumptions, the intent of a detail that depends on a conversation you were not part of.

Do not turn those into silent assumptions. Mark them as open, name the person or discipline who can close them, and keep them in a separate list. A review that pretends to cover everything is less useful than one that says exactly where its coverage stops.

## Keep the output short enough to act on

A review that produces forty comments will be read once and filed. A review that produces five clear items, each tied to a location and a reason, will be fixed.

Group the findings by what the drafter has to do: fix, confirm, or supply missing information. Put the location first, the reason second, and the suggested action last. That order matches how the drafter will work through the list.

## Where a local review step fits

A checklist is only useful if it is actually run. The hard part is not knowing what to check; it is doing the same checks on every drawing, at the end of a long day, without skipping the boring ones.

Bindvor B12 pairs a 12-key pad with a review step that runs on your machine. The drawing does not have to be uploaded to a service to get a second pass. If you want to see how that step is set up, the [B12 specifications](/b12/) describe the hardware, and the availability form is the place to ask about your own workflow.

## The short version

Review intent first, layers second, dimension chains third, annotation fourth. Mark what you cannot verify instead of assuming it. Keep the output short enough that someone will act on it.

## FAQ

### Should I review in the order the drawing was built?

No. Review in the order that lets you catch the most expensive mistakes first: purpose, layers, dimension chains, annotation. The build order is useful context, not a review plan.

### What if the drawing has no layer standard?

Record that as a finding. A drawing without a layer standard is not automatically wrong, but it means every later edit depends on the person who made it. That is a risk the project should know about.

### How many comments is too many?

If the list is longer than the drafter can act on in one pass, split it: blocking issues first, then improvements. A short list that gets fixed beats a complete list that gets filed.
