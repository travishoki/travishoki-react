---
name: job-fit
description: Assess how well a pasted job listing fits the user, with a color-coded verdict and a requirement-by-requirement table. Use whenever the user pastes a job description, shares a listing, or asks "is this a good fit", "should I apply", or "analyze this job".
---

# Job fit analysis

Give an honest, scannable fit assessment for a pasted job listing. Do not build resumes, cover letters or application files here. Only build when the user explicitly says "build".

## Before answering

1. Read the user's memory files for their real experience and search criteria (experience facts and wording, job search criteria: pay floor and target, location and commute, stacks to include or exclude). Never state a skill or experience the memory does not support. If a requirement is not covered, treat it as unknown and say so.
2. If the listing is a duplicate of one already assessed in this conversation, say so briefly.

## Output format

Use this order, and keep it tight.

### 1. Verdict line with a temperature color

`## <color> <Company>, <Role>: <one or two word verdict>`

| Color | Meaning |
|---|---|
| 🟢 | Strong: apply, and offer to build |
| 🟡 | Possible: worth applying, with known gaps |
| 🟠 | Stretch: long shot, apply only if the role is exciting |
| 🔴 | Skip: hard requirements the user does not meet, or it violates their filters |

Choose 🔴 when any hard gate fails (required clearance, required certification, required years in a stack they lack, a filtered-out language, a location or pay that breaks their criteria). Choose by the gates, not the average.

### 2. Requirements table

Two columns. Column one is the job requirement, column two is the evaluation: ✅ if the user meets it, ❌ if they do not. Use only those two marks. Put a short parenthetical after the mark when the nuance matters, for example `✅ (Cypress yes; Playwright no)`.

List every concrete requirement from the listing (stack, years, certifications, clearance, citizenship, location, pay). Group the ✅ rows first, then the ❌ rows. Add a row for pay versus the user's floor when pay is listed, and mark it ❌ with "not listed" when it is not.

### 3. Short read

Three to six lines:

- Pay: the listed range, and a suggested ask relative to the user's target.
- The biggest strength and the biggest gap.
- The recommendation, and the next step (apply, ask the recruiter something, or skip).

## Rules

- Be honest about gaps. Do not inflate a match to be encouraging.
- Never use em dashes. Recast the sentence or use a spaced en dash.
- Do not say a listing is a poor match only because of the degree. The user's degree has never been an issue for companies asking for a CS degree.
- Only mention AI-usage projects when the role is about AI usage.
- Draft messages for the user to send themselves. Never send email.
- Keep any personal or financial circumstances of the user out of the analysis.
