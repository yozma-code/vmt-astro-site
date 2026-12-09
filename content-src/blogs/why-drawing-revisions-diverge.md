---
title: "Why Drawing Revisions Diverge, and How to Catch It"
seoDesc: "Revision chaos is not carelessness. It comes from how files travel. A practical way to keep a comparison baseline and catch drift before the client does."
lang: "en"
date: "2026-12-10T06:30:00Z"
---

# Why Drawing Revisions Diverge, and How to Catch It

Every studio has at least one project where nobody can say with confidence which revision is current.
The problem is rarely that people are careless. It is that drawings travel through channels that
each keep their own copy: an email attachment, a shared folder, a USB stick handed to a contractor,
a PDF printed for a site meeting. Each copy is a fork. Nothing merges them back.

## The four ways a revision set forks

| Fork | How it happens | What it costs later |
|---|---|---|
| Email attachments | Revisions are sent as files, not as a controlled set | Two people work from two different attachments |
| Local copies | Someone saves "Rev C final" to their own disk | The next person cannot tell which is later |
| Consultant exchange | Each discipline manages its own numbering | Rev 3 on one set is not Rev 3 on another |
| Site prints | The printed sheet becomes the reference in the field | The field record drifts from the model |

None of these are process failures in the sense of discipline. They are the natural result of a
distribution model where the file is the message. The only defence is a comparison step that runs on
every inbound revision, so that "which one is current" is answered by evidence rather than memory.

## What "current" should mean

A revision is current when someone can show what changed between it and the previous issue. That
statement has three requirements, and most studios can only meet the first two:

1. **A named baseline.** One file per sheet, marked as the reference, stored where the team knows to look.
2. **A revision marker.** Cloud or delta note, applied consistently.
3. **A diff that someone actually runs.** Not a formal report — a check that takes seconds and produces a list.

The third is the one that quietly disappears under deadline pressure, and it is the one that
prevents the rework.

## Why the diff keeps not happening

Because the available tools ask too much of the moment. A DWG diff needs the previous DWG, a CAD seat
and the discipline to open it. A PDF overlay needs both files exported first. Both turn a ten-second
check into a five-minute context switch, and a five-minute context switch does not happen on a busy
Thursday.

The fix is to make the check smaller, not the process heavier. That means:

- **Keep the baseline as DXF.** It is the one format every CAD application writes, and it does not need a licence to read.
- **Compare one sheet against one baseline.** Whole-set comparison is a reporting task; per-sheet comparison is a working habit.
- **Do it on the way in, not on the way out.** The moment a revision arrives is the cheapest moment to find the fork.

## What the check produces

A list of what differs, item by item, with the drawing staying on your machine — which matters
because the drawings that fork most are usually the ones under NDA. No score is issued, deliberately:
a revision check is not a grading exercise, it is a question of whether the file you are about to
work from is the file you think it is.

When the answer is "no", the fix happens in CAD. The check only tells you where to look.

## A sequence that survives a deadline

1. Baseline saved as DXF, named for the sheet, in one known folder.
2. Every inbound revision saved as DXF on arrival, before anyone opens it.
3. Compare against the baseline, read the difference list, annotate what matters.
4. Update the baseline only when the revision is accepted — and record that decision.
5. Keep the previous baseline. The next question will be "what changed in this one too".

Step 5 is the one people skip. It makes the following revision impossible to check without
reconstructing history from email.

## FAQ

**Is this a version control system?**
No. It is the check that tells you whether you need one. Studios that run it usually find their
naming discipline improves on its own, because drift becomes visible.

**What if the previous revision only exists as a PDF?**
Compare the PDFs for a visual overlay, or ask for a DXF. If neither is possible, record that the
baseline is unverifiable — that is a finding, not a failure.

**How long should a per-sheet check take?**
Seconds, once the baseline exists. If it takes longer than that, the baseline is the problem, not
the comparison.

**Can the same check be used on work from a consultant?**
Yes, and it is the most useful case: their Rev C against your reference copy of their Rev B. The
difference list tells you what they actually changed, not what their transmittal says they changed.

---

See [how to compare two CAD drawings](/compare-cad-drawings/) without opening CAD, or read the
[pre-issue check](/check-cad-drawing/) that catches what a diff will not.
