# Icon recognition test: protocol

**Problem statement:** determine how many people correctly guess what a Glazed tile does when
they see it **without a label**, so each icon page can say honestly whether the icon needs one.

Nothing from this test is published until a real round has been run and reviewed. The site
shows a score only for icons that have an entry in `results.json`; every other icon shows
nothing. Never estimate, extrapolate or fill in a score.

## Research questions

1. What share of people name the intended action of a tile from the tile alone (free recall)?
2. When given four labels, how often do they pick the right one (recognition)?
3. Which wrong meanings come up most, so labels and glyphs can be fixed?
4. Does recognition differ between the 16 px and 32 px renderings? (optional second round)

## Method

An unmoderated, between-subjects recognition test. Each participant sees up to 15 icons, in a
random order, drawn at random from the icons in the round. No participant sees the same icon
twice, and no participant is shown icon names, the site or the labels before the test.

For each icon:

1. **Free recall.** Show the tile alone, centred on a plain light ground (`#fbfafc`) at
   32 × 32 CSS px, at 1× device scaling where possible, rendered with
   `glaze(name, { size: 32 })` and nothing else on screen. Ask:
   > What would happen if you clicked this?

   Free-text answer, required, no time limit. Record the time to first keystroke.
2. **Label pick.** Keep the tile on screen and show four labels in random order: the
   recommended label (`labelFor(name)`) and three distractors. Ask:
   > Which of these is it most likely to do?

   Single choice. Distractors are labels of other icons in the same category where possible
   (the plausible confusions), never nonsense words. Record the distractor set with the result.
3. **Confidence.** "How sure are you?" on a 1–5 scale (optional, used only for analysis).

Attention check: one obvious tile (e.g. `home` with distractors "Delete", "Print", "Mute") per
participant. Drop every response from a participant who fails it.

## Participants

- **20 valid participants per icon** (after exclusions). This is the minimum for a score; with
  n = 20 the 95 % confidence interval on a proportion is roughly ±20 points, so the page shows
  `n` next to the score and the advice threshold (80 %) is a guide, not a verdict.
- Adults who use apps or websites daily. No designers or developers (screener question on job
  role; keep the purpose of the screener hidden). Mixed ages and at least two languages'
  speakers if the panel allows, since labels are English.
- Recruiting: a low-cost online panel, or an opt-in game on the site (account-free, sharing the
  backend planned for the request board in plan 08). Site volunteers are tagged `panel: "site"`
  because they are likely to know icons better than the general public.
- Pay panel participants at least the local minimum wage for the expected time.

## Priority

Test the most-used icons first: the 60 icons with the most site page views (a telemetry-free
proxy for use; no tracking is added to the package). Then the icons whose recommended label
differs most from their name (`trash` → "Delete", `circle-x` → "Cancel").

## Scoring

1. Two reviewers code every free-text answer independently as **correct** or **incorrect**
   against the recommended label and its intents in `src/synonyms.json` (e.g. for `trash`:
   "delete", "remove", "bin it", "throw away" are correct; "files", "rubbish" as a noun alone is
   incorrect). Reviewers see the icon name and label, not the participant's other answers.
2. Disagreements are discussed; if still split, the answer counts as incorrect. Record the raw
   agreement rate (Cohen's κ) in the round's notes.
3. **Score = correct free-recall answers ÷ valid participants × 100**, rounded to a whole
   number. This is the number shown on the site.
4. The label-pick accuracy is recorded too (`picked`), but it is not the headline: picking
   from four is much easier than recalling.
5. Keep the three most common wrong meanings for each icon in `confusions`.

## Storing results

Append one object per icon per round to `results.json` (an array; the schema is
`results.schema.json`). A later round for the same icon is appended, not overwritten; the site
shows the most recent entry with `n >= 20`.

```json
{
  "name": "trash",
  "score": 82,
  "n": 20,
  "picked": 95,
  "size": 32,
  "date": "2027-01-15",
  "panel": "prolific",
  "confusions": ["empty bin", "open files"]
}
```

(The object above illustrates the shape only. It is not a result.)

Raw responses, with no personal data beyond the panel's anonymous participant id, go in
`research/recognition/rounds/<date>/` as CSV. Do not store names, emails or IP addresses.

## On the site

- Score ≥ 80: "Recognised by 82% of 20 people without a label."
- Score < 80: the same sentence plus "Use it with a label."
- No entry, or `n < 20`: show nothing.
