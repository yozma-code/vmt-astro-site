---
title: "As-Built vs Design Drawing: Finding the Differences"
seoDesc: "An as-built never matches the design exactly. Where the differences come from, why DWG diff and PDF overlay fail on them, and how to run the check on DXF."
lang: "en"
date: "2026-12-10T06:20:00Z"
---

# As-Built vs Design Drawing: Finding the Differences

An as-built drawing is a record of what was built, not a copy of what was designed. The moment a
drawing leaves the office it starts drifting: a wall moves for a duct, a door swings the other way,
a dimension is adjusted on site and never sent back. By the time someone asks "does the as-built
match the design", the two files usually differ in dozens of small places and a few large ones — and
the person asking wants to know which ones matter.

## Where the differences actually come from

As-built drift is not random. It arrives through a small number of channels, and knowing them tells
you where to look first.

| Source of drift | What it looks like in the file | Where it hurts |
|---|---|---|
| Site adjustment with no RFI | A wall or opening moved by a few hundred millimetres | Dimension chains no longer close |
| RFI answered verbally | A detail changed, no revision issued | The as-built contradicts the approved set |
| Clash resolved on site | Services rerouted around structure | Coordinated drawings no longer coordinate |
| Value engineering late in the job | Substituted material or assembly | Specifications and drawings disagree |
| Redrawn by a third party | Entire sheet reconstructed to a different convention | Layers, blocks and text styles all differ |

The last row is the one that breaks comparison tools. When a sheet has been redrawn rather than
edited, an entity-level diff reports almost every object as changed, which is technically true and
practically useless.

## Why the usual comparison routes struggle

**Native DWG diff.** Precision is not the problem — availability is. The diff needs both files as
DWGs and a seat that can open them. As-builts often arrive as PDFs from a site office, or as exports
from a different tool. And when the sheet was redrawn, the diff returns a wall of red that nobody
reads.

**PDF overlay.** Handles mixed sources, loses vector precision. It will show you that a region
changed but not which dimension moved, and a page overlay on a dense plan is close to unreadable at
print scale.

**Nothing at all.** In a lot of small studios the honest answer is that nobody compares as-builts
against design drawings systematically. The check happens when a client asks a question that
requires it, which is the worst possible time.

## What the check needs to answer

An as-built comparison is not asking "what changed" in the abstract. It is asking three narrower
questions:

1. **Did anything move that should not have?** Structural grids, party walls, egress routes.
2. **Did any dimension chain break?** A chain that no longer closes points at the change.
3. **Is anything missing that the design required?** A detail, a note, a revision cloud.

That framing changes the tool choice. You are not building a formal comparison report; you are
running a targeted check against a reference, and you want the output short enough to act on.

## Running it on DXF

This is exactly the case the comparison step was built for. Save both drawings as DXF — one command
in any CAD application — and load them as a pair: the as-built as the current drawing, the issued
design as the reference. The difference list comes back locally, nothing is uploaded, and the
drawing under NDA stays on your machine.

Two practical notes from running this on real sets:

- **Compare sheet by sheet, not set to set.** A whole-set comparison produces a list nobody finishes. One plan against its own reference takes seconds.
- **Do the design drawing second.** Compare the as-built against the issued set first; only then check the issued set against itself if the client asks what changed between revisions.

If you need an entity-level report for a formal submission, run DWG Compare afterwards on the DWG
pair. The two steps are sequential, not alternatives.

## FAQ

**What is the difference between as-built and design drawings?**
A design drawing states the intent; an as-built records what was constructed. They differ wherever
the site, the contractor or a late decision changed something after issue.

**Can I compare an as-built PDF against a design DWG?**
Not at geometry level. Convert both to the same format first — DXF if you want entity-level
comparison, or PDF if a visual overlay is enough.

**How often should as-builts be checked against the design?**
At each revision issue and before handover. Waiting until handover turns a set of small differences
into a reconstruction problem.

**Does the check tell me which difference matters?**
No. It reports what differs. Judging which difference is significant is the reviewer's job, and it
is the part that should not be automated away.

---

See [how the comparison step works](/compare-cad-drawings/), or read what a [drawing check before
issue](/check-cad-drawing/) catches that a diff does not.
