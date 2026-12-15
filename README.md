# UI/UX Craft

A skill for Claude that designs, builds, reviews and verifies interfaces for mobile apps and websites, in Arabic
(right to left) and English.

Ask Claude for a screen and you often get something that works and looks like every other generated screen: a title,
a column of outlined boxes, a purple button, and nothing for the moment the network drops. This skill gives Claude the
two things that are missing: a way to make a screen that belongs to **your** product, and a list of what has to work
before it may be called done.

[العربية](#بالعربية) · [Install](#install) · [What it covers](#what-it-covers) · [Ready code](#ready-code) · [Status](#status)

## What you can ask for

It loads by itself when the work is about an interface. You can also call it with `/ui-ux-craft`.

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

## What it covers

**Look**

- **An identity, not a template.** A method for drawing a product's motif, surface, pictures and signature from its own world, with a floor no screen may go below.
- **Calm surfaces.** Grey page in light, black or almost black in dark, no outlines at rest, three text weights, and one way to show a choice everywhere.
- **Recipes with measurements** for home, detail, booking, confirmation, cancelling, sign-in, lists, account, dashboard and empty screens.
- **Text sizes that follow the font.** The same number looks 40% larger in one Arabic family than in another. There is a measured row for 21 families, and a script for any other font file.
- **Icons with character.** A drawn family in two states, recoloured for a brand by changing ten colours. 34 drawings, and how to add objects from your product's world.
- **Motion that never feels slow.** Short, interruptible, and never in the way of the next tap. For the few big moments, small Lottie files made from the product's own icons.

**Use**

- **Every state:** loading, empty, no results, offline, server error, disabled with its reason, long text, permission denied.
- **Validation on every widget, not only text fields.** Marks before submit. After it, a red border and a message, a scroll to the first error, a shake or a red pulse, and one light haptic. Checkboxes, choices, uploads, maps and signatures included.
- **Booking and ordering without surprises.** The price, or how it is set, before the first question. Its parts before the button and one tap away on the receipt. Saved items to pick from. Change and cancel in plain sight. One booking that shows the same date, total and number on every screen.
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

Parts to copy, so they aren't written again for each project. The rules apply to any framework; the code is for
Flutter and the web.

| Part | Flutter | Web |
| --- | --- | --- |
| Press with keyboard focus and a screen-reader role | yes | yes |
| A choice tile for every kind of option | yes | yes |
| A bottom sheet for questions and warnings | yes | yes |
| Required marks, errors, shake and pulse | yes | yes |
| The drawn icon family | yes | yes |
| An identity card, as an example to learn from | yes | yes |
| A light Lottie moment | yes | yes |
| One place for haptics | yes | |
| Screen pictures from a test | yes | |

`assets/web/showcase/` is a complete example: an invented stargazing app with home, trip, booking, ticket, my trips,
cancelling and account, in light and dark. To try it, run `python3 -m http.server -d assets/web` and open `/showcase/`.
Submit the form empty, book a night, then cancel it.

## Install

For all your projects in Claude Code:

```bash
git clone https://github.com/AHMED-HOMISHAN/ui-ux-craft ~/.claude/skills/ui-ux-craft
```

For one project, clone it into `.claude/skills/ui-ux-craft` inside that project.

To update: `git -C ~/.claude/skills/ui-ux-craft pull`. To remove it, delete the folder.

On claude.ai, upload the folder as a zip from the skills page. The zip has to contain the folder `ui-ux-craft`, with
`SKILL.md` inside it.

The scripts need Python 3. Only `font_scale.py` needs a package, `fonttools`. They run on your machine and send nothing.

## Inside

```
SKILL.md                    what to read, the order of work, what is never skipped
references/                 26 files, each read only when the task needs it
  identity  screen-recipes                         what makes it look designed
  surfaces  mobile-ui  web-ui  arabic-ui  ui-craft look and layout
  type-scale  typography  icons                    text sizes, fonts, icons
  motion  motion-flutter  lottie                   movement
  design-review                                    what to remove, what to add
  validation  accessibility  feedback              behaviour
  components  components-more  patterns  delight   widget by widget
  i18n  copy-ar  copy-en  testing  measure         language and proof
assets/flutter/             the Flutter parts, six of them with tests
assets/web/                 the web parts and the showcase
scripts/
  contrast.py               WCAG contrast for one pair or a whole palette, and the nearest shade that passes
  empty_space.py            the largest blank band of each screenshot
  font_scale.py             text sizes and line heights for a font file
  make_lottie.py            small animations from the product's own drawings and colours
  lottie_check.py           is a Lottie light enough? slims and recolours it
```

## Status

`1.0.0-beta`. Six of the Flutter parts have widget tests, and the showcase was walked through in light and dark, on a
320 px screen and at 200% text. Not tested yet: real phones, haptics included, and real screen readers. The newest
booking, cancelling and account rules have not yet been used to build a new app from nothing.

Found something wrong, or a screen it made badly? Open an [issue](https://github.com/AHMED-HOMISHAN/ui-ux-craft/issues)
with what you asked for and what you got.

## بالعربية

<div dir="rtl">

مهارة (Skill) لـ Claude تصمم واجهات تطبيقات الجوال والمواقع، وتبنيها وتراجعها وتتأكد من عملها، بالعربية والإنجليزية.

حين تطلب من Claude شاشة، كثيراً ما تحصل على شيء يعمل لكنه يشبه كل شاشة مولّدة: عنوان، وصناديق محاطة بإطارات، وزر بنفسجي، ولا شيء للحظة انقطاع الشبكة. هذه المهارة تعطيه أمرين ناقصين: طريقة لصنع شاشة تخص منتجك أنت، وقائمة بما يجب أن يعمل قبل أن يقول «انتهيت».

### ماذا تطلب منها

تعمل تلقائياً مع أي عمل على الواجهة، أو بالأمر `/ui-ux-craft`.

| تقول | فتفعل |
| --- | --- |
| «صمم تطبيق حجز لورشة سيارات متنقلة» | تستخرج شكل المنتج من عالمه أولاً، ثم تبني الشاشات بكل حالاتها |
| «حسّن هذه الشاشة» | تحافظ على هويتك وخطوطك، وتحدد ما يُزال وما يُضاف وما يُصلح |
| «راجع هذه الصفحة» | تكتب تقريراً فيه القيمة الدقيقة لكل إصلاح، ولا تغيّر شيئاً إلا إذا طلبت |
| «النموذج لا يفعل شيئاً عند الإرسال» | تضيف علامات المطلوب، وأخطاء واضحة، وانتقالاً إلى أولها، واختبارات |
| «هل هو جاهز؟» | تفحص الشاشة في الوضعين، وعلى جوال صغير، وبخط كبير، وبلا شبكة، وفارغة |

### المظهر

- **هوية لا قالب:** سطح وزخرفة ورسوم وعلامة خاصة من عالم المنتج، وحد أدنى لا تنزل عنه أي شاشة.
- **أسطح هادئة:** خلفية رمادية في الفاتح، وسوداء أو قريبة من الأسود في الداكن، بلا إطارات في الوضع العادي، وشكل واحد للاختيار في كل مكان.
- **وصفات بمقاسات** للرئيسية والتفاصيل والحجز والتأكيد والإلغاء والدخول والقوائم والحساب والشاشات الفارغة.
- **أحجام تتبع نوع الخط:** الرقم نفسه يبدو كبيراً في خط وصغيراً في آخر. فيها قياس 21 خطاً، وسكربت لأي خط غيرها.
- **أيقونات لها شخصية:** 34 رسماً بحالتين، تأخذ ألوان علامتك، وطريقة لإضافة أشياء من عالم منتجك.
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

لكل مشاريعك في Claude Code:

</div>

```bash
git clone https://github.com/AHMED-HOMISHAN/ui-ux-craft ~/.claude/skills/ui-ux-craft
```

<div dir="rtl">

القواعد تصلح لأي تقنية، والأجزاء الجاهزة لـ Flutter والويب.

**الحالة:** إصدار تجريبي أول. لم تُجرَّب بعد على جوال حقيقي ولا مع قارئ شاشة. إن وجدت خطأ أو شاشة خرجت سيئة، فافتح [بلاغاً](https://github.com/AHMED-HOMISHAN/ui-ux-craft/issues) واذكر ما طلبته وما حصلت عليه.

</div>

## License

MIT, see [LICENSE](LICENSE). Sources and influences are in [CREDITS.md](CREDITS.md).
