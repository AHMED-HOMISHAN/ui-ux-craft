# UI/UX Craft

[العربية](#بالعربية) · [The comparison](#the-comparison) · [Install](#install) · [Frameworks](#frameworks) · [What it covers](#what-it-covers) · [Ready code](#ready-code) · [Status](#status)

**Your coding agent already makes screens that work. With this skill they look like your product, and they are ready
for dark mode, a lost connection, a server error and a change of mind after the order is placed.** For mobile apps and
websites, in Arabic (RTL) and English.

```bash
npx skills add AHMED-HOMISHAN/ui-ux-craft
```

<picture><source media="(max-width: 600px)" srcset="docs/compare-en-narrow.webp"><img src="docs/compare-en.webp" alt="The same checkout screen built twice from one prompt: without the skill there is no dark mode; with it there is."></picture>

<sub>Same prompt, same model, one attempt each, nothing edited. How it was made, and what else differed, is in
[The comparison](#the-comparison).</sub>

In Claude Code it is also a plugin: `/plugin install ui-ux-craft --marketplace AHMED-HOMISHAN/ui-ux-craft`.
**[Try the example app in your browser](https://ahmed-homishan.github.io/ui-ux-craft/showcase/)**, and [the 55 line icons](https://ahmed-homishan.github.io/ui-ux-craft/icons/).

It works in React, Next.js, Vue, Svelte, Angular, Tailwind, plain HTML, React Native, Flutter and SwiftUI. It isn't tied
to one assistant: it is plain Markdown, code and small scripts in the open [Agent Skills](https://agentskills.io) format,
which Claude Code, Codex, Cursor, Gemini CLI and GitHub Copilot all read, and any other agent that can open files can
follow it.

Ask an agent for a screen and you get one that works in light mode, when everything goes right. What is usually missing
is a look of its own, and the moments that go wrong: dark mode, no network, a server error, changing your mind after
booking. This skill gives the agent both: a way to make a screen that belongs to **your** product, and a list of what has
to work before it may be called done.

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
| "Use clean line icons" | Uses its 55 line icons in your colours, with a filled shape for the selected tab, and draws new ones in the same hand |

It works in this order: the problem as the user sees it, the product's identity, structure, every state, behaviour,
icons and wording, motion, then a design review on the rendered screen. In an existing product, your request and your
design system always win over the skill's own taste, and a bug fix keeps the look you have.

## The comparison

Four prompts, each given to two fresh agents with the same model (Claude Opus 5.5) on 21 December 2026. One agent
loaded this skill, the other was told not to. Each had one attempt. Every screen was captured by the same script in
Chrome at 390×844, first in light, then with the phone set to dark, and is shown unedited.

<picture><source media="(max-width: 600px)" srcset="docs/compare-ar-narrow.webp"><img src="docs/compare-ar.webp" alt="The same Arabic booking screen for a mobile car wash, built twice: without the skill there is no dark mode; with it the screen has its own name, mark and drawing, and a dark mode."></picture>

What each one built, read from its code. Each cell gives the car wash first, then the bakery:

| | Without the skill | With the skill |
| --- | :-: | :-: |
| Errors on the fields, reduced motion, screen-reader messages | ✓ · ✓ | ✓ · ✓ |
| Can't be sent twice | ✓ · – | ✓ · ✓ |
| Dark mode | – · – | ✓ · ✓ |
| A message when there is no network | – · – | ✓ · ✓ |
| A message when the server fails | – · – | ✓ · ✓ |
| Change or cancel after booking | – · – | ✓ · ✓ |

Without the skill the model already makes a tidy light screen, and both bakeries look good. The skill's work is in what
the screen does when things are not ideal, and in a look that comes from the product. It costs time: about 20 minutes
against 5, because it checks its own work in light and dark before it says it is done.

### With its two icon families

Two more prompts that ask for line icons, the Arabic one for illustrations too. Here both agents built a dark mode, and
both screens are good. The difference is the icons: with the skill the agent used its ready families, the line icons with
one coloured detail and a filled shape for the selected tab, and in Arabic the pastel illustrations beside the section
titles, instead of drawing a new set each time.

<picture><source media="(max-width: 600px)" srcset="docs/compare-en-icons-narrow.webp"><img src="docs/compare-en-icons.webp" alt="A coworking home screen built twice from one prompt asking for line icons; with the skill, its accented line icons and a filled selected tab."></picture>

<picture><source media="(max-width: 600px)" srcset="docs/compare-ar-icons-narrow.webp"><img src="docs/compare-ar-icons.webp" alt="An Arabic home screen for a neighbourhood library built twice; with the skill, its line icons in the tab bar and buttons, and its pastel illustrations beside the section titles."></picture>

The prompts are in the pictures. To repeat it, give them to two agents, one with the skill and one without.

## Frameworks

The agent finds out what the project uses, opens the short guide for it, and writes in that framework's own way.
There are ready parts for HTML and CSS or any framework that ends as HTML, and for React, Next.js, Vue, Svelte 5,
Angular, Tailwind 4, React Native, Flutter and SwiftUI. In Tailwind the colours and sizes become utilities.

The web parts were checked in Chrome in a release build, React also in Next.js and Angular with reactive forms. The
Flutter parts have widget tests, and the SwiftUI parts were compiled and opened on an iPhone simulator. Nuxt, SvelteKit
and Tailwind 3 are covered in their framework's guide and were not built as whole projects. On the web, every framework
shares one stylesheet and one script, so the same form looks and behaves the same in all of them.

## What it covers

### Look

- A method for drawing a product's motif, surface, pictures and signature from its own world, and a minimum that every
  screen has to reach.
- Calm surfaces by default: a grey page in light mode, black or near black in dark, no outlines at rest, three text
  weights, and one way to show a choice everywhere. A product with a reason may change the page colour, the hero line,
  the shape of cards, the success screen or the style of its icons. Contrast, touch targets and clear errors stay fixed.
- Recipes with measurements for home, detail, booking, confirmation, cancelling, sign-in, lists, account, dashboard and
  empty screens.
- Text sizes that follow the font. The same size looks 40% larger in one Arabic family than in another, so there is a
  measured row for 24 families and a script for any other font file.
- Two icon families: 34 pastel illustrations and [55 themeable line icons](references/accent-icons.md). Eleven of the
  line icons are tab icons with a filled state.
- Short motion that can be interrupted and never delays the next tap. The few big moments get small Lottie files made
  from the product's own icons.

### Use

- Every state: loading, empty, no results, offline, server error, disabled with its reason, long text, permission
  denied.
- Validation on every kind of widget, including checkboxes, choices, uploads, maps and signatures. Required marks show
  before submit. After a failed submit there is a red border and a message, a scroll to the first error, a shake or a
  red pulse, and one light haptic.
- Booking and ordering. The price you set, or who sets it and when, appears before the first question, and the agent
  never shows its own estimate as if it were your price. A form can't be sent twice by Enter or a double tap. The
  breakdown appears before the button and stays one tap away on the receipt. Saved items can be picked again, change
  and cancel are easy to find, and one booking shows the same date, total and number on every screen.
- Questions open in a sheet at the bottom, near the thumb, instead of a dialog in the middle. A cancel sheet names what
  is being cancelled.
- Accessibility: computed contrast, touch targets, screen readers, keyboard, large text and reduced motion.
- Wording in Arabic and English, with the common mistakes of each: plurals, digits, dates, blame, and buttons that say
  where they lead.

### Proof

- A design review that gives exact instructions (remove, add or fix, with values) and limits how much it adds, so a
  generic screen gets more specific without getting louder.
- Pictures of real screens from a Flutter widget test, without a device.
- Scripts that measure contrast, blank space on a screen, text sizes and the weight of animations.

Arabic has its own rules from the start: fonts with real weights, line height, one digit system, mirroring, Hijri dates
where people use them, grammar in counts, and sentences a person would say.

## Ready code

The ready parts are there to copy, so you don't write them again for each project. One command puts the files for your
framework in one folder and never replaces a file that is already there:

```bash
python3 scripts/add_parts.py react src/components/craft --tailwind
```

"Web" means plain HTML and the React, Vue, Svelte and Angular parts.

| Part | For |
| --- | --- |
| Colours and sizes by name, light and dark | Web, React Native, SwiftUI; in the guide for Flutter |
| Press with keyboard focus and a screen-reader role | Web, React Native, SwiftUI, Flutter |
| A choice tile for every kind of option | Web, React Native, SwiftUI, Flutter |
| A bottom sheet for questions and warnings | Web, React Native, SwiftUI, Flutter |
| Required marks, errors, shake and pulse | Web, React Native, SwiftUI, Flutter |
| 55 accented line icons and 34 pastel illustrations | Web, React Native, Flutter |
| A light Lottie moment | Web, Flutter |
| One place for haptics | Flutter |
| Screen pictures from a test | Flutter |

`assets/web/showcase/` is a complete example: a sample booking flow with home, all sites, a site, booking, ticket,
my trips, cancelling, notifications and account, in light and dark. [Try it in your browser](https://ahmed-homishan.github.io/ui-ux-craft/showcase/),
or run `python3 -m http.server -d assets/web` and open `/showcase/`. Submit the form empty, book a night, then cancel it.

## Install

```bash
npx skills add AHMED-HOMISHAN/ui-ux-craft
```

It asks which agents you use and puts the skill in the right folders of the current project. Add `-g` to have it in all
your projects. It needs Node, and uses the open [skills](https://github.com/vercel-labs/skills) installer, which sends
anonymous usage data unless you set `DISABLE_TELEMETRY=1`.

**Claude Code, as a plugin,** so `/plugin` keeps it up to date:

```
/plugin install ui-ux-craft --marketplace AHMED-HOMISHAN/ui-ux-craft
```

On a version of Claude Code older than 2.1.275, add the marketplace first, then install:
`/plugin marketplace add AHMED-HOMISHAN/ui-ux-craft`, then `/plugin install ui-ux-craft@ui-ux-craft`.

<details>
<summary>Other ways: without Node, one agent's folder, any other agent, claude.ai, update and remove</summary>

**Without Node,** clone it. Codex, Cursor, Gemini CLI and GitHub Copilot share one folder:

```bash
git clone --branch v1.0.0 --depth 1 https://github.com/AHMED-HOMISHAN/ui-ux-craft ~/.agents/skills/ui-ux-craft
```

**Claude Code** has its own:

```bash
git clone --branch v1.0.0 --depth 1 https://github.com/AHMED-HOMISHAN/ui-ux-craft ~/.claude/skills/ui-ux-craft
```

For one project only, put it in the project's own folder:

- **Codex, Cursor, Gemini CLI, GitHub Copilot:** `.agents/skills/ui-ux-craft`. Cursor, Gemini CLI and Copilot load it
  by themselves or by name, Cursor also from the `/` menu. In Codex name it yourself, `$ui-ux-craft`: recent versions
  of the CLI list skills without their descriptions.
- **Claude Code:** `.claude/skills/ui-ux-craft`. It loads by itself, or with `/ui-ux-craft`.

**Any other agent:** put the folder in your project and add this line to the instructions file it reads, such as
`AGENTS.md`:

```
For any interface work, read ui-ux-craft/SKILL.md first and follow it.
```

**claude.ai:** upload a zip from the skills page. It has to contain the folder `ui-ux-craft`, with `SKILL.md` inside it.

To update, run `npx skills update ui-ux-craft`, or, inside a cloned folder, `git fetch --depth 1 origin tag <new-tag>` then `git checkout <new-tag>` with the tag from the [releases](https://github.com/AHMED-HOMISHAN/ui-ux-craft/tags). To remove it, run
`npx skills remove ui-ux-craft`, or delete the folder.

</details>

The scripts need Python 3. Only `font_scale.py` needs a package, `fonttools`. They run on your machine and send nothing.

## Inside

<details>
<summary>What each folder holds</summary>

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
assets/web/                 the web parts every framework shares, the showcase, and a live page of the line icons
assets/react/  vue/  svelte/  angular/  react-native/  swiftui/
assets/flutter/             the Flutter parts, seven of them with tests
tests/                      the same form built in every framework, and the checks it goes through
docs/                       the pictures of the comparisons
.claude-plugin/             the plugin and marketplace manifests for Claude Code
scripts/
  add_parts.py              copies the ready parts for one framework into a project
  contrast.py               WCAG contrast for one pair or a whole palette, and the nearest shade that passes
  empty_space.py            the largest blank band of each screenshot
  color_families.py         how many colour families each screenshot uses, and large ones that fight
  font_scale.py             text sizes and line heights for a font file
  make_lottie.py            small animations from the product's own drawings and colours
  lottie_check.py           is a Lottie light enough? slims and recolours it
```

</details>

## Status

`1.0.0`. The parts for the web frameworks pass the same checks in Chrome, seven of the Flutter parts have widget
tests, the 55 line icons keep the same names and tab states on Flutter and the web, and the showcase was walked through
in light and dark, on a 320 px screen and at 200% text. Not tested yet: real phones, haptics included, and real screen readers. It was built and tried with Claude Code; the folders for the other agents come
from their own documentation, and reports from people who use them are welcome. The account rules have not yet been used to build a new app
from nothing.

Found something wrong, or a screen it made badly? Open an [issue](https://github.com/AHMED-HOMISHAN/ui-ux-craft/issues)
with the agent you used, what you asked for and what you got.

## بالعربية

<div dir="rtl">

مهارة (Skill) لوكلاء البرمجة بالذكاء الاصطناعي، تصمم واجهات تطبيقات الجوال والمواقع، وتبنيها وتراجعها وتتأكد من عملها، بالعربية والإنجليزية. ليست مرتبطة بمساعد واحد: هي ملفات نصية وأكواد وسكربتات صغيرة بالصيغة المفتوحة [Agent Skills](https://agentskills.io)، يقرؤها Claude Code وCodex وCursor وGemini CLI وGitHub Copilot، ويستطيع اتباعها أي وكيل يفتح الملفات.

حين تطلب شاشة من وكيل ذكاء اصطناعي تحصل على شاشة تعمل في الوضع الفاتح حين يسير كل شيء كما يجب. وما ينقصها عادة هو شكل يخصها، واللحظات التي لا تسير كما يجب: الوضع الداكن، وانقطاع الشبكة، وخطأ الخادم، والتراجع بعد الحجز. هذه المهارة تعطي الوكيل الأمرين: طريقة لصنع شاشة تخص منتجك أنت، وقائمة بما يجب أن يعمل قبل أن يقول «انتهيت».

</div>

<picture><source media="(max-width: 600px)" srcset="docs/compare-ar-narrow.webp"><img src="docs/compare-ar.webp" alt="شاشة حجز عربية لغسيل سيارات متنقل بُنيت مرتين من الطلب نفسه: دون المهارة لا يوجد وضع داكن، ومعها للشاشة اسم وشعار ورسمة خاصة ووضع داكن."></picture>

<div dir="rtl">

<sub>الطلب نفسه والنموذج نفسه، محاولة واحدة لكلٍّ منهما، دون أي تعديل على الصور. دون المهارة يصنع النموذج شاشة فاتحة مرتبة، ومع المهارة يضيف ما يحدث حين لا تسير الأمور كما يجب: الوضع الداكن، ورسالة انقطاع الشبكة وخطأ الخادم، وتغيير الحجز أو إلغاؤه، مع شكل يأتي من المنتج نفسه. وتأخذ وقتاً أطول، نحو 20 دقيقة مقابل 5، لأنها تتحقق من عملها في الوضعين قبل أن تقول «انتهيت». التفاصيل في [The comparison](#the-comparison).</sub>

</div>

<picture><source media="(max-width: 600px)" srcset="docs/compare-ar-icons-narrow.webp"><img src="docs/compare-ar-icons.webp" alt="الشاشة الرئيسية لمكتبة في الحي بُنيت مرتين من الطلب نفسه: مع المهارة استخدم الوكيل أيقوناتها الخطية في التبويبات والأزرار، ورسومها الملونة بجانب عناوين الأقسام."></picture>

<div dir="rtl">

<sub>وعند طلب أيقونات خطية ورسوم ملونة، يبني الطرفان وضعاً داكناً وشاشة جيدة. الفرق في الأيقونات: مع المهارة يستخدم الوكيل عائلتيها الجاهزتين، الخطية بتفصيلة ملونة واحدة والتبويب المحدد يمتلئ، والرسوم الملونة لعناوين الأقسام، بدل أن يرسم مجموعة جديدة في كل مرة.</sub>

جرّب [التطبيق التجريبي في المتصفح](https://ahmed-homishan.github.io/ui-ux-craft/showcase/)، و[معرض الأيقونات الخطية](https://ahmed-homishan.github.io/ui-ux-craft/icons/).

### ماذا يمكنك أن تطلب منها؟

أغلب الوكلاء يشغّلونها تلقائياً مع أي عمل على الواجهة، وتستطيع دائماً أن تطلبها بالاسم: «استخدم ui-ux-craft».

| تقول | فتفعل |
| --- | --- |
| «صمم تطبيق حجز لورشة سيارات متنقلة» | تستخرج شكل المنتج من عالمه أولاً، ثم تبني الشاشات بكل حالاتها |
| «حسّن هذه الشاشة» | تحافظ على هويتك وخطوطك، وتحدد ما يُزال وما يُضاف وما يُصلح |
| «راجع هذه الصفحة» | تكتب تقريراً فيه القيمة الدقيقة لكل إصلاح، ولا تغيّر شيئاً إلا إذا طلبت |
| «النموذج لا يفعل شيئاً عند الإرسال» | تضيف علامات المطلوب، وأخطاء واضحة، وانتقالاً إلى أولها، واختبارات |
| «هل هو جاهز؟» | تفحص الشاشة في الوضعين، وعلى جوال صغير، وبخط كبير، وبلا شبكة، وفارغة |
| «استخدم أيقونات خطية أنيقة» | تستخدم أيقوناتها الخطية الـ55 بألوان واجهتك، ويمتلئ التبويب المحدد، وترسم الجديد منها بالأسلوب نفسه |

### أطر العمل

تتعرف على تقنية مشروعك، وتفتح الدليل القصير الخاص بها، وتكتب بأسلوبها. وفيها أجزاء جاهزة لـ HTML وCSS وأي إطار ينتهي إلى HTML، ولـ React وNext.js وVue وSvelte 5 وAngular وTailwind 4 وReact Native وFlutter وSwiftUI. في Tailwind تصير الألوان والأحجام أصنافاً جاهزة.

جُرّبت أجزاء الويب في Chrome بنسخة الإصدار، وأجزاء Flutter باختبارات widget، وبُنيت أجزاء SwiftUI وفُتحت على محاكي iPhone. أما Nuxt وSvelteKit وTailwind 3 فمشروحة في دليل إطارها، ولم يُبنَ بها مشروع كامل.

### المظهر

- طريقة لاستخراج زخرفة المنتج وسطحه ورسومه وعلامته من عالمه، وحد أدنى يجب أن تبلغه كل شاشة.
- أسطح هادئة افتراضياً: خلفية رمادية في الوضع الفاتح، وسوداء أو قريبة من الأسود في الداكن، بلا إطارات في الحالة العادية، وشكل واحد للاختيار في كل مكان.
- وصفات بمقاسات للرئيسية والتفاصيل والحجز والتأكيد والإلغاء والدخول والقوائم والحساب والشاشات الفارغة.
- أحجام نص تتبع الخط، لأن الحجم نفسه يبدو كبيراً في خط وصغيراً في آخر. فيها قياس لـ 24 خطاً، وسكربت لأي خط غيرها.
- مجموعتان من الأيقونات: 34 رسمة بألوان هادئة، و[55 أيقونة خطية](references/accent-icons.md) تأخذ ألوان واجهتك، منها 11 أيقونة تبويب تمتلئ عند التحديد.
- حركة قصيرة لا تؤخر أي زر. وللحظات الكبيرة القليلة ملفات Lottie صغيرة من رسوم المنتج نفسه.

### الاستخدام

- كل الحالات: التحميل، والفراغ، وانقطاع الشبكة، وخطأ الخادم، والزر المعطل مع سببه، والنص الطويل، ورفض الإذن.
- تحقق على كل عنصر: علامة «مطلوب» قبل الإرسال. وبعد إرسال ناقص يظهر إطار أحمر ورسالة، وتنتقل الشاشة إلى أول خطأ، مع اهتزاز أو نبض أحمر وهزة خفيفة في الهاتف.
- في الحجز يظهر السعر، أو طريقة تحديده، من البداية، ويظهر تفصيله قبل التأكيد وفي التذكرة. والعناصر المحفوظة جاهزة للاختيار، والتغيير والإلغاء ظاهران، والحجز الواحد يحمل البيانات نفسها في كل الشاشات.
- الأسئلة تظهر في لوحة من أسفل الشاشة قرب الإبهام، بدل نافذة في وسطها. ولوحة الإلغاء تذكر ما الذي سيُلغى.
- سهولة الوصول: تباين محسوب، ومساحات لمس كافية، وقارئ الشاشة، والخط الكبير، وتقليل الحركة.

### الإثبات

- مراجعة تصميم تعطي أوامر دقيقة بقيم محددة: أزل، أو أضف، أو أصلح.
- صور لشاشات حقيقية من اختبار Flutter، دون جهاز.
- سكربتات تقيس التباين، والمساحات الفارغة، وأحجام النصوص، ووزن الحركة.

وللعربية قواعدها من البداية: خطوط بأوزان حقيقية، وارتفاع السطر، ونظام أرقام واحد، والاتجاه، والتاريخ الهجري حيث يُستعمل، وقواعد العدد، وجمل يقولها الناس فعلاً.

### التثبيت

بسطر واحد:

</div>

```bash
npx skills add AHMED-HOMISHAN/ui-ux-craft
```

<div dir="rtl">

يسألك عن الوكلاء الذين تستخدمهم، ويضع المهارة في المجلد الصحيح داخل مشروعك. أضف `-g` لتكون متاحة في كل مشاريعك. يحتاج إلى Node.

وفي Claude Code تستطيع تثبيتها إضافةً (plugin) بأمر واحد: `/plugin install ui-ux-craft --marketplace AHMED-HOMISHAN/ui-ux-craft`. وفي إصدار أقدم من 2.1.275 أضف المتجر أولاً: `/plugin marketplace add AHMED-HOMISHAN/ui-ux-craft`، ثم `/plugin install ui-ux-craft@ui-ux-craft`.

</div>

<details dir="rtl">
<summary>طرق أخرى للتثبيت: بلا Node، ولوكلاء آخرين</summary>

بلا Node، انسخها بـ git. لـ Codex وCursor وGemini CLI وGitHub Copilot مجلد واحد مشترك:

<div dir="ltr">

```bash
git clone --branch v1.0.0 --depth 1 https://github.com/AHMED-HOMISHAN/ui-ux-craft ~/.agents/skills/ui-ux-craft
```

</div>

ولـ Claude Code مجلده:

<div dir="ltr">

```bash
git clone --branch v1.0.0 --depth 1 https://github.com/AHMED-HOMISHAN/ui-ux-craft ~/.claude/skills/ui-ux-craft
```

</div>

في Codex اطلبها بالاسم `$ui-ux-craft`، لأن إصداراته الحديثة تعرض أسماء المهارات بلا وصفها. ولأي وكيل آخر، ضع المجلد في مشروعك، واكتب في ملف التعليمات الذي يقرؤه، مثل `AGENTS.md`، أن يقرأ `ui-ux-craft/SKILL.md` قبل أي عمل على الواجهة.

</details>

<div dir="rtl">

القواعد تصلح لأي تقنية. ولنسخ الأجزاء الجاهزة إلى مشروعك: `python3 scripts/add_parts.py react <folder>`.

**الحالة:** الإصدار الأول (`1.0.0`). بُنيت وجُرّبت مع Claude Code، ومجلدات بقية الوكلاء مأخوذة من وثائقها الرسمية. لم تُجرَّب بعد على جوال حقيقي ولا مع قارئ شاشة. إن وجدت خطأ أو شاشة خرجت سيئة، فافتح [بلاغاً](https://github.com/AHMED-HOMISHAN/ui-ux-craft/issues) واذكر الوكيل الذي استخدمته، وما طلبته، وما حصلت عليه.

</div>

## License

MIT, see [LICENSE](LICENSE). Sources and influences are in [CREDITS.md](CREDITS.md).
