# Arabic UI copy

Every new Arabic string is asserted verbatim and reviewed against this table. The examples are common
mistakes in Arabic apps. Direction, bidi and plural mechanics are in [i18n.md](i18n.md).

| Topic | Wrong | Right |
| --- | --- | --- |
| One address per audience | Mixing «اختر» and «اختاري» on the same screen | Decide the audience's address (masculine, feminine, or neutral phrasing) and keep it across the app. Staff-facing text is neutral and professional. If the app addresses both, use ICU `select` on gender or neutral constructions («يُرجى اختيار…») |
| Pronoun agrees with the noun's gender | «بدون المدينة … أزِله» | «أزِلها» for a feminine noun, «أزِله» for a masculine one. Watch for nouns coming from variables |
| Dual after a preposition or in construct | «خلال ساعتان»، «بعد يومان» | «خلال ساعتين»، «بعد يومين» (genitive) |
| Number and counted noun | «12 ساعات»، «1 طلب»، «2 طلبات» | ICU plurals with all six categories: «لا طلبات»، «طلب واحد»، «طلبان»/«طلبين» by position، «3 طلبات»، «11 طلباً»، «100 طلب» |
| Accusative after 11–99 | «باقي 17 يوم» | «باقي 17 يوماً» |
| Duplication when merging | «متجر متجر النور» | Check the start of a server name before adding a prefix |
| Digits | Arabic-Indic digits in one place and Western in another | One digit system per product decision, consistently; input accepts both and normalises |
| Money | «115000» | Grouped by the locale formatter, with the currency in its usual position |
| Dates | Different formats on different screens | One formatter; a Hijri date beside the Gregorian if the product uses it |
| Input | Rejecting «٧٧٧» in a phone field | Arabic-Indic and Persian digits accepted and converted |
| Search | «الاسعاف» doesn't find «الإسعاف»; «مستشفي» doesn't find «مستشفى» | Normalise: hamza forms (أ إ آ ٱ) to ا, ة to ه, ى to ي, ؤ to و, ئ to ي, strip diacritics (tashkeel) and tatweel. A word ending in ة also matches without it («فضية» finds «فضي») |
| Direction | Phone numbers reversed, arrows pointing backwards | Numbers, phones and amounts isolated as LTR inside Arabic text; directional icons mirror; swipes start from the right |
| Tone | «فشل!!»، «خطأ غير معروف» | What happened and what to do: «تعذّر الحفظ. تحقّق من الاتصال وحاول مجدداً» |
| A question a person would ask politely | «تنام هناك؟» | «هل ترغب بالمبيت؟» |
| A button says where it goes | «تم» after a booking | «الذهاب إلى رحلاتي» |
| An arrival window is a sentence | «4:00 ← 6:00» beside a van | «الوصول المتوقع بين 4 و6 مساءً» |
| Price not given by the owner | Nothing, «السعر عند الزيارة», or a number of your own: «من 120 ريالاً» | «يحدد الفني السعر بعد الفحص، ولا يبدأ العمل إلا بموافقتك» |
| A start price the owner approved | «120 ريالاً» when it can rise | «من 120 ريالاً، ويؤكد الفني السعر قبل أن يبدأ» |
| A number put there for a demo | It looks final | «سعر تجريبي» beside it, until the owner approves it |
| The way on after cancelling | «احجز الآن»، «لا رحلات بعد» | «استكشف ليالي أخرى» |
| Buttons name the action | «نعم»، «موافق» on a destructive question | «حذف الحجز» / «إلغاء» |
| Stale text | A hint describing behaviour that changed | Every behaviour change is followed by a search for the text that describes it |
| Typography | Latin line height for Arabic text | More line height than Latin; a font with complete Arabic glyphs and consistent weights; no letter-spacing on Arabic (it breaks the joins) |

## Search normalisation (reference)

```dart
String normalizeArabic(String s) => s
    .replaceAll(RegExp('[ً-ٰٟـ]'), '') // tashkeel + tatweel
    .replaceAll(RegExp('[أإآٱ]'), 'ا')
    .replaceAll('ة', 'ه')
    .replaceAll('ى', 'ي')
    .replaceAll('ؤ', 'و')
    .replaceAll('ئ', 'ي');
```

## Tests

```dart
expect(hoursLabel(70), 'خلال ساعتين');                       // deadlines round up
expect(countLabel(12), '12 ساعة');
expect(rescueLine(FilterKey.city, 3), 'بدون المدينة تظهر 3 نتائج');
expect(rescueAction(FilterKey.city), 'أزِلها');
expect(search('الاسعاف', ['الإسعاف']), isNotEmpty);
```
