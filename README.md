# UI/UX Craft

Designs, builds, reviews and verifies interfaces for mobile apps and websites, in Arabic and English, in React, Next.js,
Vue, Svelte, Angular, Tailwind, plain HTML, React Native, Flutter and SwiftUI. Use when making or
improving any screen, page, form or component, when a design looks generic or AI-made, or when asking "is it ready?".

```bash
npx skills add AHMED-HOMISHAN/ui-ux-craft
```

It isn't tied to one assistant. It is plain Markdown, code and small scripts in the open
[Agent Skills](https://agentskills.io) format, which Claude Code, Codex, Cursor, Gemini CLI and GitHub Copilot all read,
and any other agent that can open files can follow it.

Ask an agent for a screen and you often get something that works and looks like every other generated screen: a title,
a column of outlined boxes, a purple button, and nothing for the moment the network drops. This skill gives it the
two things that are missing: a way to make a screen that belongs to **your** product, and a list of what has to work
before it may be called done.

[العربية](#بالعربية) · [Install](#install) · [Frameworks](#frameworks) · [What it covers](#what-it-covers) · [Ready code](#ready-code) · [Status](#status)

## What you can ask for

Most agents load it by themselves when a screen, form or component is made, improved or reviewed. It stays out of logic, data
and one-value edits, and spends little on small tasks: a changed word doesn't get a design review. You can always ask for it
by name: "use ui-ux-craft".

| You say | It does |
| --- | --- |
| "Design a booking app for a mobile car workshop" | Finds the product's own look first, then builds the screens with all their states |
| "Make this screen nicer" | Keeps your brand and your fonts, and says what to remove, what to add and what to fix |
| "Review this page" | Writes a report with the exact value for each fix, and changes nothing unless you ask |
| "The form does nothing when I press Send" | Adds required marks, clear errors, a scroll to the first one, and tests |
| "Is it ready?" | Checks the screen in light and dark, on a small phone, with large text, offline and empty |

It works in this order: the problem as the user sees it, the product's identity, structure, every state, behaviour,
icons and wording, motion, then a design review on the rendered screen. In an existing product, your request and your
design system always win over the skill's own taste, and a bug fix keeps the look you have.

## Frameworks

The agent finds out what the project uses, opens the short guide for it, and writes in that framework's own way.

| Framework | Guide | Ready parts | Checked how |
| --- | --- | --- | --- |
| HTML and CSS, or any framework that ends as HTML | yes | yes | Chrome, production build |
| React | yes | yes | Chrome, production build; and in Next.js |
| Vue | yes | yes | Chrome, production build |
| Svelte 5 | yes | yes | Chrome, production build |
| Angular | yes | yes | Chrome, production build, reactive forms |
| Tailwind 4 | yes | the same parts, with the tokens as utilities | With React, in Chrome |
| React Native | yes | yes | Types, and drawn in Chrome. Not on a phone yet |
| Flutter | yes | yes | Widget tests |
| SwiftUI | yes | yes | Compiled, opened on an iPhone simulator |
| Jetpack Compose | a table of where each rule lives | not yet | Not compiled |
| shadcn/ui, MUI, Ant Design, Bootstrap, Vuetify, Angular Material and others | what to change in their defaults | | Guidance only, not run |

Nuxt, SvelteKit and Tailwind 3 are covered in their framework's guide and were not built as whole projects. On the web,
every framework shares one stylesheet and one script, so the same form looks and behaves the same in all of them.

## What it covers

**Look**

- **An identity, not a template.** A method for drawing a product's motif, surface, pictures and signature from its own world, with a floor no screen may go below.
- **Calm surfaces by default.** Grey page in light, black or almost black in dark, no outlines at rest, three text weights, and one way to show a choice everywhere. A product with a reason may change the page colour, the hero line, the shape of cards, the success screen or the hand of its icons; contrast, targets and clear errors never change.
- **Recipes with measurements** for home, detail, booking, confirmation, cancelling, sign-in, lists, account, dashboard and empty screens.
- **Text sizes that follow the font.** The same number looks 40% larger in one Arabic family than in another. There is a measured row for 24 families, and a script for any other font file.
- **Two icon families.** Choose 34 pastel illustrations or [55 themeable line icons](references/accent-icons.md). Eleven navigation icons have a filled state.
- **Motion that never feels slow.** Short, interruptible, and never in the way of the next tap. For the few big moments, small Lottie files made from the product's own icons.

**Use**

- **Every state:** loading, empty, no results, offline, server error, disabled with its reason, long text, permission denied.
- **Validation on every widget, not only text fields.** Marks before submit. After it, a red border and a message, a scroll to the first error, a shake or a red pulse, and one light haptic. Checkboxes, choices, uploads, maps and signatures included.
- **Booking and ordering without surprises.** The price you gave, or who sets it and when, before the first question. It never shows an estimate of its own as if it were yours. A form can't go out twice by Enter or a double tap. Its parts before the button and one tap away on the receipt. Saved items to pick from. Change and cancel in plain sight. One booking that shows the same date, total and number on every screen.
- **Questions rise from the bottom,** where the thumb is, instead of a dialog in the middle. A cancel sheet names what is being cancelled.
- **Accessibility:** computed contrast, touch targets, screen readers, keyboard, large text, reduced motion.
- **Wording** in Arabic and English, with the common mistakes of each: plurals, digits, dates, blame, buttons that say where they lead.

**Proof**

- **A reviewer that gives orders:** remove, add or fix, with exact values and a limit on additions, so a screen stops looking generic without getting louder.
- **Pictures of real screens** from a Flutter widget test, without a device.
- **Numbers instead of opinions:** scripts for contrast, for blank space on a screen, for text sizes and for the weight of animations.

**Arabic is designed for, not translated into.** Fonts with real weights, line height, one digit system, mirroring,
Hijri dates where people use them, grammar in counts, and sentences a person would say.

## Ready code

Parts to copy, so they aren't written again for each project. One command puts the right files in one folder and never
replaces a file that is there:

```bash
python3 scripts/add_parts.py react src/components/craft --tailwind
```

| Part | Web, React, Vue, Svelte, Angular | React Native | SwiftUI | Flutter |
| --- | --- | --- | --- | --- |
| Colours and sizes by name, light and dark | yes | yes | yes | in the guide |
| Press with keyboard focus and a screen-reader role | yes | yes | yes | yes |
| A choice tile for every kind of option | yes | yes | yes | yes |
| A bottom sheet for questions and warnings | yes | yes | yes | yes |
| Required marks, errors, shake and pulse | yes | yes | yes | yes |
| 55 accented line icons and 34 pastel illustrations | yes | yes | | yes |
| A light Lottie moment | yes | | | yes |
| One place for haptics | | | | yes |
| Screen pictures from a test | | | | yes |

`assets/web/showcase/` is a complete example: a sample booking flow with home, trip, booking, ticket, my trips,
cancelling and account, in light and dark. To try it, run `python3 -m http.server -d assets/web` and open `/showcase/`.
Submit the form empty, book a night, then cancel it.

## Install

```bash
npx skills add AHMED-HOMISHAN/ui-ux-craft
```

It asks which agents you use and puts the skill in the right folders of the current project. Add `-g` to have it in all
your projects. It needs Node, and uses the open [skills](https://github.com/vercel-labs/skills) installer, which sends
anonymous usage data unless you set `DISABLE_TELEMETRY=1`.

**Without Node,** clone it. Codex, Cursor, Gemini CLI and GitHub Copilot share one folder:

```bash
git clone --branch v1.0.0-beta.4 --depth 1 https://github.com/AHMED-HOMISHAN/ui-ux-craft ~/.agents/skills/ui-ux-craft
```

**Claude Code** has its own:

```bash
git clone --branch v1.0.0-beta.4 --depth 1 https://github.com/AHMED-HOMISHAN/ui-ux-craft ~/.claude/skills/ui-ux-craft
```

| Agent | For one project only | Call it |
| --- | --- | --- |
| Codex | `.agents/skills/ui-ux-craft` | `$ui-ux-craft`. Name it yourself: recent versions of the CLI list skills without their descriptions |
| Cursor | `.agents/skills/ui-ux-craft` | by itself, or from the `/` menu |
| Gemini CLI | `.agents/skills/ui-ux-craft` | by itself, or by name |
| GitHub Copilot | `.agents/skills/ui-ux-craft` | by itself, or by name |
| Claude Code | `.claude/skills/ui-ux-craft` | by itself, or `/ui-ux-craft` |

**Any other agent:** put the folder in your project and add this line to the instructions file it reads, such as
`AGENTS.md`:

```
For any interface work, read ui-ux-craft/SKILL.md first and follow it.
```

**claude.ai:** upload a zip from the skills page. It has to contain the folder `ui-ux-craft`, with `SKILL.md` inside it.

To update, run `npx skills update ui-ux-craft`, or, inside a cloned folder, `git fetch --depth 1 origin tag <new-tag>` then `git checkout <new-tag>` with the tag from the [releases](https://github.com/AHMED-HOMISHAN/ui-ux-craft/tags). To remove it, run
`npx skills remove ui-ux-craft`, or delete the folder.

The scripts need Python 3. Only `font_scale.py` needs a package, `fonttools`. They run on your machine and send nothing.

## Inside

```
SKILL.md                    what to read, the order of work, what is never skipped
references/                 36 files, each read only when the task needs it
  frameworks  frameworks/                          where each rule lives in React, Vue, Angular and the rest
  identity  screen-recipes                         what makes it look designed
  surfaces  mobile-ui  web-ui  arabic-ui  ui-craft look and layout
  type-scale  typography  icons  accent-icons      text sizes, fonts, icons
  motion  motion-flutter  lottie                   movement
  design-review                                    what to remove, what to add
  validation  accessibility  feedback              behaviour
  components  components-more  patterns  delight   widget by widget
  i18n  copy-ar  copy-en  testing  measure         language and proof
assets/web/                 the web parts every framework shares, and the showcase
assets/react/  vue/  svelte/  angular/  react-native/  swiftui/
assets/flutter/             the Flutter parts, seven of them with tests
tests/                      the same form built in every framework, and the checks it goes through
scripts/
  add_parts.py              copies the ready parts for one framework into a project
  contrast.py               WCAG contrast for one pair or a whole palette, and the nearest shade that passes
  empty_space.py            the largest blank band of each screenshot
  color_families.py         how many colour families each screenshot uses, and large ones that fight
  font_scale.py             text sizes and line heights for a font file
  make_lottie.py            small animations from the product's own drawings and colours
  lottie_check.py           is a Lottie light enough? slims and recolours it
```

## Status

`1.0.0-beta.4`. The parts for the web frameworks pass the same checks in Chrome, seven of the Flutter parts have widget tests,
and the showcase was walked through in light and dark, on a
320 px screen and at 200% text. Not tested yet: real phones, haptics included, and real screen readers. It was
built and tried with Claude Code; the folders for the other agents come from their own documentation, and reports from
them are very welcome. The newest
booking, cancelling and account rules have not yet been used to build a new app from nothing.

Found something wrong, or a screen it made badly? Open an [issue](https://github.com/AHMED-HOMISHAN/ui-ux-craft/issues)
with the agent you used, what you asked for and what you got.

## بالعربية

<div dir="rtl">

مهارة (Skill) لوكلاء البرمجة بالذكاء الاصطناعي، تصمم واجهات تطبيقات الجوال والمواقع، وتبنيها وتراجعها وتتأكد من عملها، بالعربية والإنجليزية. ليست مرتبطة بمساعد واحد: هي ملفات نصية وأكواد وسكربتات صغيرة بالصيغة المفتوحة [Agent Skills](https://agentskills.io)، يقرؤها Claude Code وCodex وCursor وGemini CLI وGitHub Copilot، ويستطيع اتباعها أي وكيل يفتح الملفات.

حين تطلب شاشة من وكيل ذكاء اصطناعي، كثيراً ما تحصل على شيء يعمل لكنه يشبه كل شاشة مولّدة: عنوان، وصناديق محاطة بإطارات، وزر بنفسجي، ولا شيء للحظة انقطاع الشبكة. هذه المهارة تعطيه أمرين ناقصين: طريقة لصنع شاشة تخص منتجك أنت، وقائمة بما يجب أن يعمل قبل أن يقول «انتهيت».

### ماذا تطلب منها

أغلب الوكلاء يشغّلونها تلقائياً مع أي عمل على الواجهة، وتستطيع دائماً أن تطلبها بالاسم: «استخدم ui-ux-craft».

| تقول | فتفعل |
| --- | --- |
| «صمم تطبيق حجز لورشة سيارات متنقلة» | تستخرج شكل المنتج من عالمه أولاً، ثم تبني الشاشات بكل حالاتها |
| «حسّن هذه الشاشة» | تحافظ على هويتك وخطوطك، وتحدد ما يُزال وما يُضاف وما يُصلح |
| «راجع هذه الصفحة» | تكتب تقريراً فيه القيمة الدقيقة لكل إصلاح، ولا تغيّر شيئاً إلا إذا طلبت |
| «النموذج لا يفعل شيئاً عند الإرسال» | تضيف علامات المطلوب، وأخطاء واضحة، وانتقالاً إلى أولها، واختبارات |
| «هل هو جاهز؟» | تفحص الشاشة في الوضعين، وعلى جوال صغير، وبخط كبير، وبلا شبكة، وفارغة |

### أطر العمل

تتعرف على تقنية مشروعك، وتفتح الدليل القصير الخاص بها، وتكتب بأسلوبها.

| التقنية | دليل | أجزاء جاهزة |
| --- | --- | --- |
| React وNext.js | نعم | نعم |
| Vue وNuxt | نعم | نعم |
| Svelte وSvelteKit | نعم | نعم |
| Angular | نعم | نعم |
| Tailwind | نعم | الأجزاء نفسها، والألوان والأحجام أصناف جاهزة |
| HTML وCSS، وأي إطار ينتهي إلى HTML | نعم | نعم |
| React Native | نعم | نعم، ولم تُجرَّب على جوال بعد |
| Flutter | نعم | نعم |
| SwiftUI | نعم | نعم |
| Jetpack Compose | جدول بمكان كل قاعدة | ليس بعد |
| مكتبات مثل shadcn/ui وMUI وAnt Design وBootstrap | ما يجب تغييره في شكلها الافتراضي | |

### المظهر

- **هوية لا قالب:** سطح وزخرفة ورسوم وعلامة خاصة من عالم المنتج، وحد أدنى لا تنزل عنه أي شاشة.
- **أسطح هادئة:** خلفية رمادية في الفاتح، وسوداء أو قريبة من الأسود في الداكن، بلا إطارات في الوضع العادي، وشكل واحد للاختيار في كل مكان.
- **وصفات بمقاسات** للرئيسية والتفاصيل والحجز والتأكيد والإلغاء والدخول والقوائم والحساب والشاشات الفارغة.
- **أحجام تتبع نوع الخط:** الرقم نفسه يبدو كبيراً في خط وصغيراً في آخر. فيها قياس 21 خطاً، وسكربت لأي خط غيرها.
- **مجموعتان من الأيقونات.** اختر بين ٣٤ رسمة بألوان هادئة و[٥٥ أيقونة خطية](references/accent-icons.md) تتكيّف مع ألوان الواجهة. يتغيّر شكل ١١ أيقونة تبويب عند التحديد.
- **حركة لا تُشعر بالبطء:** قصيرة ولا تؤخر زراً. وللحظات الكبيرة القليلة ملفات Lottie صغيرة من رسوم المنتج نفسه.

### الاستخدام

- **كل الحالات:** التحميل، والفراغ، وانقطاع الشبكة، وخطأ الخادم، والزر المعطل مع سببه، والنص الطويل، ورفض الإذن.
- **تحقق واضح على كل عنصر:** علامة «مطلوب» قبل الإرسال، ثم إطار أحمر ورسالة وانتقال إلى أول خطأ، مع اهتزاز أو نبض أحمر وهزة خفيفة في الهاتف.
- **حجز بلا مفاجآت:** السعر أو طريقة تحديده من البداية، وتفصيله قبل التأكيد وفي التذكرة، وعناصر محفوظة للاختيار، والتغيير والإلغاء ظاهران، وحجز واحد ببيانات واحدة في كل الشاشات.
- **الأسئلة تصعد من أسفل الشاشة** قرب الإبهام بدل نافذة في وسطها، وتذكر ما الذي سيُلغى.
- **سهولة الوصول:** تباين محسوب، ومساحات لمس كافية، وقارئ الشاشة، والخط الكبير، وتقليل الحركة.

### الإثبات

- **مراجع يعطي أوامر محددة:** أزل، أضف، أصلح، بقيم دقيقة.
- **صور لشاشات حقيقية** من اختبار Flutter بلا جهاز.
- **أرقام بدل الآراء:** سكربتات للتباين، والمساحات الفارغة، وأحجام النصوص، ووزن الحركة.

**العربية أصل لا ترجمة:** خطوطها، وارتفاع سطرها، وأرقامها، واتجاهها، والتاريخ الهجري حيث يُستعمل، وقواعد العدد، وجمل يقولها الناس فعلاً.

### التثبيت

بسطر واحد:

</div>

```bash
npx skills add AHMED-HOMISHAN/ui-ux-craft
```

<div dir="rtl">

يسألك عن الوكلاء الذين تستخدمهم، ويضع المهارة في المجلد الصحيح داخل مشروعك. أضف `-g` لتكون متاحة في كل مشاريعك. يحتاج إلى Node.

أو بلا Node، انسخها بـ git. لـ Codex وCursor وGemini CLI وGitHub Copilot مجلد واحد مشترك:

</div>

```bash
git clone --branch v1.0.0-beta.4 --depth 1 https://github.com/AHMED-HOMISHAN/ui-ux-craft ~/.agents/skills/ui-ux-craft
```

<div dir="rtl">

ولـ Claude Code مجلده:

</div>

```bash
git clone --branch v1.0.0-beta.4 --depth 1 https://github.com/AHMED-HOMISHAN/ui-ux-craft ~/.claude/skills/ui-ux-craft
```

<div dir="rtl">

في Codex اطلبها بالاسم `$ui-ux-craft`، لأن إصداراته الحديثة تعرض أسماء المهارات بلا وصفها. ولأي وكيل آخر، ضع المجلد في مشروعك، واكتب في ملف التعليمات الذي يقرؤه، مثل `AGENTS.md`، أن يقرأ `ui-ux-craft/SKILL.md` قبل أي عمل على الواجهة.

القواعد تصلح لأي تقنية. ولنسخ الأجزاء الجاهزة إلى مشروعك: `python3 scripts/add_parts.py react <folder>`.

**الحالة:** إصدار تجريبي أول. بُنيت وجُرّبت مع Claude Code، ومجلدات بقية الوكلاء مأخوذة من وثائقها الرسمية. لم تُجرَّب بعد على جوال حقيقي ولا مع قارئ شاشة. إن وجدت خطأ أو شاشة خرجت سيئة، فافتح [بلاغاً](https://github.com/AHMED-HOMISHAN/ui-ux-craft/issues) واذكر الوكيل الذي استخدمته، وما طلبته، وما حصلت عليه.

</div>

## License

MIT, see [LICENSE](LICENSE). Sources and influences are in [CREDITS.md](CREDITS.md).
