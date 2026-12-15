# Proving the improvement worked

Tests prove the code does what it was written to do. This file proves **the experience actually
improved**: in motion on a real device, through real users' eyes, and in the numbers after release. It
also standardises the review report.

## 1. The metric before building

Every improvement is defined by a question measured **before** it is built:

| Improvement | Metric | Goal |
| --- | --- | --- |
| Simplifying a form step | Share of users who leave at that step | Down |
| Search that forgives spelling | Share of searches ending in "no results" | Down |
| A suggestion on zero filter results | Share who tap it, then open a result | Up |
| A reminder for an unfinished checkout | Share who return and finish within 3 days | Up |
| Undo after removal | How often "Undo" is used (reveals how often removal was a mistake) | Observe |
| Optimistic UI or last saved copy | Time to first content, share of error screens | Down |
| One-time code autofill | Time from opening the code screen to signing in | Down |

### Rules

- **Events are anonymous:** event name, screen, step, item id. No names, phone numbers or amounts.
- **One tracking interface** in the code, connectable later to any analytics service; in development it writes to the log.
- **Events come from one source** (the route, the screen's state), not scattered calls in buttons that get forgotten.
- **A fair comparison:** the same period before and after (two weeks against two weeks), noting anything else that changed (a promotion, a season, a release in another market).
- **Segment by language and platform** when the app ships in several: an improvement can help one language and hurt another.
- **Never invent the metric after release** to make the improvement look successful.

### Verify

- [ ] An event fires once at the right moment: a unit test for the tracker
- [ ] No personal data in any event: a test on the event parameters
- [ ] The post-release report states before and after, and the sample size

## 2. Screen recordings, reviewed frame by frame

Still screenshots don't reveal jumps, stutter or delay. Record each changed journey on a **real device**,
preferably mid-range rather than the newest phone, in each direction the app ships in.

### What to look for

- **Jumps:** an element moving when content arrives, an image pushing what's below it.
- **Flashes:** a white screen between pages, a skeleton that appears for a moment then vanishes.
- **Stutter:** scrolling that isn't smooth, motion that stops and restarts.
- **Delay:** a tap whose effect doesn't show within about 100ms; the pressed state should appear in the first frame after touch-down.
- **Interruption:** grab sheets and carousels mid-animation; they must follow the finger without jumping.
- **Signal timing:** the haptic, sound and visual land on the same frame, not before or after.

### Budgets

- **Every frame under 16ms** (60fps), under 8ms on 120Hz screens.
- **First content** of the home screen from cache within about a second.
- **Tools:** Flutter DevTools (Performance, run with `--profile`), Xcode Instruments, Android Studio Profiler or Perfetto, the system screen recorder. On the web: Chrome Performance panel and Lighthouse (including layout shift).

### Verify

- [ ] A recording of every changed journey, on a real device, light and dark, each direction
- [ ] No frame over budget while scrolling or transitioning, measured in profile/release, not debug
- [ ] No jumps or flashes when content arrives

## 3. Testing with five users

Five people from the real audience reveal most of the big usability problems. Once per changed important
journey is enough. For a bilingual app, test each language with its own speakers.

### Method

1. **A task, not instructions:** "Book a dentist appointment for Thursday evening", not "Tap the booking button".
2. **Think aloud:** ask the participant to say what they're thinking.
3. **No help:** when they stop, ask "What do you expect to happen?"; don't point at the button.
4. **Record** the screen and voice, with consent.
5. **Afterwards:** "What was hardest?", and "What did you expect that didn't happen?"

### What to record

| Observation | Example |
| --- | --- |
| Hesitation | A pause of more than 5 seconds before a step |
| A wrong turn | Tapping something that doesn't lead to the goal |
| An unclear word | "What does 'settlement' mean?" |
| A wrong expectation | Thought the button saves when it sends |
| Completion and time | Finished or not, and in how many minutes |

A problem met by two of five participants or more is real and gets fixed.

## 4. The review report template

Every UX review (of a change, a screen or the whole app) is written in this form so reviews are
consistent and turn into tasks.

### Severity

| Level | Meaning | Example |
| --- | --- | --- |
| Critical | Prevents finishing the task, or loses money or data | The pay button stops responding after an error; fields cleared on a failed submit |
| High | Causes repeated errors or clear confusion | A validation error that doesn't say how to fix it; a 404 shown as a server error |
| Medium | Slows or annoys without blocking | No "Undo" after removal; a long list without search |
| Low | A detail of look or wording | Inconsistent spacing; a pronoun that doesn't agree |

### Each finding

```markdown
### [Severity] Short title stating the problem as the user sees it
- **Screen:** route or name, and the state (light, dark, RTL, empty, offline)
- **What happens:** steps to reproduce, and what the user sees
- **Expected:** what should happen
- **Evidence:** screenshot or recording, or `file:line`
- **Rule:** the section of this skill it breaks (e.g. `validation.md §2`)
- **Suggested fix:** specific, naming the component or function
- **Verification after the fix:** the test or screenshot that proves it
```

### Report header

```markdown
## UX review: <what was reviewed>
- **Scope:** screens, journeys, states and languages reviewed, and what was not
- **Method:** screenshots, recordings, device (model), users (count)
- **Summary:** Critical N · High N · Medium N · Low N
- **Top three:** links to the three most important findings
```

- Findings ordered by severity, then impact.
- What works well gets a line or two, so the fix doesn't break it.
- No finding without evidence.
