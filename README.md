# UI/UX Craft

A skill for Claude that designs, builds, polishes and verifies interfaces, for mobile apps and the web,
in Arabic and English.

It does two jobs that usually get separated. **UI:** layout, colour, fonts, icons, motion, and a review
that says what to remove and what to add. **UX:** every state, validation people can't miss,
accessibility, feedback, wording, and proof that it works.

![Six screens of an invented stargazing app made with this skill](assets/web/showcase/preview.png)

## What makes it different

- **An identity, not a template.** A method for finding a product's own motif, surface, pictures and signature, with a floor that no screen may ship below.
- **Recipes with measurements** for home, detail, booking, confirmation, sign-in, lists and empty states.
- **Validation on every widget, not only text fields.** Required marks before submit. After it: red border and message, scroll to the first one, then a shake or a red pulse and one light haptic. Checkboxes, choices, uploads, maps and signatures included, with tested code for Flutter and the web.
- **Arabic is designed for.** Fonts, line height, digits, mirroring and wording, not only `dir="rtl"`.
- **A reviewer that gives orders:** remove, add or fix, with exact values and a budget, so screens stop looking generic without getting louder.
- **Text sizes that follow the font.** The same number looks 40% larger in one Arabic family than in another. Every role and widget has a size, with a measured row for 21 families and a script for any other font file.
- **Icons with character.** A drawn family in two states, recoloured for each brand by changing ten colours and extended with objects from its own world. 34 drawings ready for Flutter and the web.
- **Motion that never feels slow.** Short, interruptible, and never in the way of the next tap. For the few big moments, a script turns the product's own icons into Lottie files of 4 to 9 KB in light and dark, and another checks, slims and recolours the files a project already has.
- **Calm surfaces.** Grey page in light, black in dark, no outlines at rest, calm text weights, and one way to show a choice everywhere. Questions rise from the bottom, not in a centred dialog.
- **Contrast computed,** with a small script that also suggests the nearest shade that passes.

## Install

Claude Code, for all your projects:

```bash
git clone https://github.com/AHMED-HOMISHAN/ui-ux-craft ~/.claude/skills/ui-ux-craft
```

For one project, put the folder in `.claude/skills/ui-ux-craft/`. For claude.ai, upload the folder as a zip.

It loads by itself for interface work, or call it with `/ui-ux-craft`.

## Status

`1.0.0-beta`. The Flutter parts have widget tests, and the web showcase was walked through in light and dark, on a 320 px
screen and at 200% text. Not tested yet: real phones (haptics included) and real screen readers. The newest booking,
cancelling and account rules have not yet been used to build a new app from nothing. Reports are welcome in the issues.

## Inside

```
SKILL.md                    what to read, the order of work, what is never skipped
references/
  identity  screen-recipes                         what makes it look designed
  surfaces  mobile-ui  web-ui  arabic-ui  ui-craft look and layout
  type-scale  typography  icons                    text sizes, fonts, icons
  motion  motion-flutter  lottie                   movement
  design-review                                    what to remove, what to add
  validation  accessibility  feedback              behaviour
  components  components-more  patterns  delight   widget by widget
  i18n  copy-ar  copy-en  testing  measure         language and proof
assets/flutter/             pressable, choice_tile, message_sheet, field_attention, drawn_icon,
                            lottie_moment, each with its test;
                            identity_card (an example to learn from), app_feedback, screen_shots
assets/web/                 field-attention.js and .css, drawn-icons.js, moment.js with its player
assets/web/showcase/        a complete example: seven screens, light and dark
scripts/contrast.py         WCAG contrast for one pair or a whole palette, no dependencies
scripts/empty_space.py      the largest blank band of each screenshot, no dependencies
scripts/font_scale.py       text sizes and line heights for a font file (needs fonttools)
scripts/make_lottie.py      small animations from the product's own drawings and colours, read from JS or Dart
scripts/lottie_check.py     is a Lottie light enough? slims and recolours it
```

To try the web demo: `python3 -m http.server -d assets/web`, then open `/showcase/`, book a night, and submit the form empty.

## نبذة بالعربية

مهارة لتصميم واجهات التطبيقات والمواقع وبنائها وتحسينها ومراجعتها، بالعربية والإنجليزية.

- **الواجهة:** التخطيط والألوان والخطوط والأيقونات والحركة والوضع الداكن، ومراجع يقول بالتحديد ما الذي يُزال وما الذي يُضاف.
- **التجربة:** كل الحالات، وعلامة «مطلوب» قبل الإرسال، وتحقق واضح على كل عنصر: إطار أحمر ورسالة، ثم انتقال إلى أول خطأ مع اهتزاز أو نبض أحمر وهزة خفيفة في الهاتف.
- **هوية لا قالب:** طريقة لاستخراج شكل المنتج من عالمه: سطح وزخرفة ورسوم وعلامة خاصة، وحد أدنى لا تنزل عنه أي شاشة.
- **أحجام تتبع نوع الخط:** الرقم نفسه يبدو كبيراً في خط وصغيراً في آخر، فلكل خط صف مقاس من ملفه، ولكل دور وعنصر حجم وارتفاع سطر.
- **أيقونات لها شخصية:** عائلة مرسومة بحالتين، تأخذ ألوان العلامة وتُضاف إليها أشياء من عالم المنتج، جاهزة لفلاتر والويب.
- **حركة خفيفة لا تُشعر بالبطء:** قصيرة ولا تؤخر محتوى ولا زراً. وللحظات الكبيرة القليلة سكربت يصنع ملفات Lottie من رسوم المنتج نفسه وألوانه، من 4 إلى 9 كيلوبايت بوضعيها الفاتح والداكن، وآخر يفحص الملفات الموجودة ويخففها ويغير ألوانها.
- **أسطح هادئة:** خلفية رمادية في الفاتح وسوداء في الداكن، بلا إطارات إلا لما هو محدد أو مرفوض، وشكل واحد للتحديد في كل الخيارات. والتأكيدات تصعد من أسفل الشاشة بدل نافذة في وسطها.
- **العربية أصل لا ترجمة:** خطوطها وارتفاع سطرها وأرقامها واتجاهها وصياغتها.

تعمل تلقائياً عند أي عمل على الواجهة، أو بالأمر `/ui-ux-craft`.

## License

MIT, see [LICENSE](LICENSE). Sources and influences are in [CREDITS.md](CREDITS.md).
