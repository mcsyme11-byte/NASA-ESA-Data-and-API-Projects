<p align="center"><img src="../../brand/patch/nedap-patch.svg" width="72" alt="The NEDAP mission patch"><br><sub>NASA and ESA Data Projects · © 2026 Malcolm Syme · <a href="mailto:mcsyme11@gmail.com">mcsyme11@gmail.com</a></sub></p>

# Keeping a growing site correct

Research note, Dec 3, 2026. How a site built and changed by AI coding agents (Claude Code) keeps the same quality as
it grows to more pages, tools and chats; what failed on Dec 2, 2026; and what was put in place. The rules that follow
from it are in `docs/CHECKS.md` ("Rules learned from the emergency review of Dec 2–3, 2026").

## What failed on Dec 2, 2026

| What was seen on the live site | Cause | Why no check caught it |
|---|---|---|
| The cards of the Asteroid Tracker, Exoplanets, Mars Data and Orbit Watch overview pages broke apart, their text spread across the page | A script linking glossary words put a link (`a.term`) inside five card links (`a.card`). A link inside a link is not allowed in HTML: the browser ends the card at the inner link and the rest of the card falls out of it | The page check measured layout (overlaps, clipping) page by page against fixed rules, and the broken pages passed most of them; nothing read the structure of the HTML, and nothing compared the pages with their version already live |
| "Picture unavailable" in the Image Explorer's viewer for pictures that exist | The viewer assumed every picture has a medium-sized copy (`~medium.jpg`); many of NASA's pictures do not | The page check has no outside servers, so every outside picture fails there alike |
| A crowded top bar and footer, a hover that differed between parts of the site | Parts added one at a time in different styles (spaced capitals, serif and sans, three kinds of hover) | No rule for one look of the site's frame |

## What the research found

1. **The HTML standard forbids interactive content inside a link or a button.** The `a` element's content model is
   transparent but may hold no interactive content (another link, a button, a form field), and the same holds for
   `button`. Browsers repair such markup by closing the outer element early, which is what broke the cards. Validators
   (the W3C checker, html-validate) report it; layout checks do not. Sources: the HTML standard, the W3C validator's
   rule pages (Rocket Validator), Sara Soueidan, Adrian Roselli.
2. **Rules written down are advice; checks that run every time are enforcement.** Anthropic's guidance for Claude Code
   is to give the agent a way to verify its own work (tests, a linter, a screenshot to compare against), to ask for
   evidence rather than a claim of success, to use hooks for actions that must happen every time (they run without
   exception, unlike instructions in CLAUDE.md), and to keep CLAUDE.md short, since long instruction files are followed
   less well. Sources: Anthropic, "Claude Code best practices"; guides on Claude Code hooks.
3. **A reviewer that did not make the change finds more.** The same guidance recommends a fresh agent for review: it is
   not biased towards code it just wrote and sees only the change and the criteria, and it should be asked for
   correctness and gaps against requirements, not taste. Source: Anthropic, "Claude Code best practices".
4. **Visual regression testing compares each page with a reviewed baseline.** Playwright's visual comparisons take a
   screenshot, compare it with one saved before and report the difference over a set tolerance; network data and
   animations are held still so the comparison is stable. For this site the baseline is the live version (origin/main),
   so no set of reference pictures has to be kept up to date. Sources: Playwright's documentation; Checkly.
5. **Automated checks find much, but not everything.** Deque's study of over 13,000 pages found that its automated rules
   (axe-core) found about 57 % of accessibility issues, with a strong emphasis on reporting no false alarms; the rest
   needs a person. Automated checks are a floor; looking at the pages is still a step. Source: Deque, "Automated
   Accessibility Coverage Report".

## What was put in place (Dec 3, 2026)

| Measure | What it does | Where |
|---|---|---|
| HTML structure check | Reads every page with a parser and refuses a link or button inside another, a misnested or unclosed tag, an id used twice and a picture without alt text. On its first run it also found a stray `</div>` on the Exoplanets explorer | `dev/check_html.py`; before every push, on GitHub after every push |
| The same check in the browser | Finds a link or button inside another in what scripts build | `dev/check_pages.py` (nested) |
| A hook in Claude Code | Runs the structure check on every page an agent edits, and stops the agent's turn with the problems | `.claude/settings.json` |
| Before and after | Each changed page beside its live version, at 375 and 1280 px, with how much changed; every page after a change to a shared file | `dev/compare_pages.py`; `docs/CHECKS.md`, step 3 |
| Search check | Both searches give results inside the window on every page | `dev/check_pages.py` (finder) |
| Second reviewer | A fresh agent reviews every change to a shared file or to more than five pages before it is pushed | `docs/CHECKS.md`, rule 4 of Dec 2–3 |
| Stages | Big changes go in steps, each checked and compared | `docs/CHECKS.md`, rule 5 of Dec 2–3 |
| One frame | The top bar, menus, tab bars, search and footer share one type, one hover and one mark for the page shown | `docs/DESIGN.md`, "The frame" |

## Sources

- WHATWG, HTML Living Standard, "The a element": https://html.spec.whatwg.org/multipage/text-level-semantics.html#the-a-element
- Rocket Validator, "The element a with the attribute href must not appear as a descendant of the a element": https://rocketvalidator.com/html-validation/the-element-a-with-the-attribute-href-must-not-appear-as-a-descendant-of-the-a-element
- Sara Soueidan, "Nested links": https://sarasoueidan.com/blog/nested-links/
- Adrian Roselli, "Be wary of nesting roles": https://adrianroselli.com/2016/12/be-wary-of-nesting-roles.html
- Anthropic, "Claude Code best practices": https://www.anthropic.com/engineering/claude-code-best-practices
- Gunnar Grosch, "Automating your workflow with Claude Code hooks": https://dev.to/gunnargrosch/automating-your-workflow-with-claude-code-hooks-389h
- Playwright, "Visual comparisons": https://playwright.dev/docs/test-snapshots
- Checkly, "Visual regression and snapshot testing": https://checklyhq.com/docs/browser-checks/visual-regression-snapshot-testing
- Deque, "Automated testing study identifies 57 percent of digital accessibility issues": https://www.deque.com/blog/automated-testing-study-identifies-57-percent-of-digital-accessibility-issues
