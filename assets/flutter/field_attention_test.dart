// Put beside field_attention.dart, or fix the import to where you copied it.
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';

import 'field_attention.dart';

class _Form extends StatefulWidget {
  const _Form();

  @override
  State<_Form> createState() => _FormState();
}

class _FormState extends State<_Form> {
  final attention = FieldAttentionController();
  final phoneFocus = FocusNode();
  final phone = TextEditingController();
  bool accepted = false;
  bool showErrors = false;

  String? get phoneError => showErrors && phone.text.isEmpty ? 'أدخل رقم الجوال' : null;
  String? get termsError => showErrors && !accepted ? 'وافق على الشروط للمتابعة' : null;

  @override
  void dispose() {
    phoneFocus.dispose();
    phone.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => Scaffold(
        body: Column(
          children: [
            Expanded(
              child: SingleChildScrollView(
                child: Column(
                  children: [
                    AttentionField(
                      key: const Key('phone'),
                      controller: attention,
                      label: 'رقم الجوال',
                      isRequired: true,
                      requiredText: 'مطلوب',
                      error: phoneError,
                      focusNode: phoneFocus,
                      child: TextField(
                        controller: phone,
                        focusNode: phoneFocus,
                        onChanged: (_) => setState(() {}),
                      ),
                    ),
                    const SizedBox(height: 1500),
                    AttentionField(
                      key: const Key('terms'),
                      controller: attention,
                      label: 'الشروط',
                      isRequired: true,
                      requiredText: 'مطلوب',
                      showRequiredText: true,
                      error: termsError,
                      signal: AttentionSignal.pulse,
                      child: CheckboxListTile(
                        value: accepted,
                        onChanged: (value) => setState(() => accepted = value!),
                        title: const Text('أوافق'),
                      ),
                    ),
                    const SizedBox(height: 300),
                  ],
                ),
              ),
            ),
            TextButton(
              onPressed: () {
                setState(() => showErrors = true);
                attention.revealFirstError();
              },
              child: const Text('إرسال'),
            ),
          ],
        ),
      );
}

void main() {
  late List<String> haptics;

  setUp(() {
    haptics = [];
    TestWidgetsFlutterBinding.ensureInitialized()
        .defaultBinaryMessenger
        .setMockMethodCallHandler(SystemChannels.platform, (call) async {
      if (call.method == 'HapticFeedback.vibrate') haptics.add('${call.arguments}');
      return null;
    });
  });

  Future<void> pumpForm(WidgetTester tester, {bool reduceMotion = false}) => tester.pumpWidget(
        MaterialApp(
          builder: (context, child) => MediaQuery(
            data: MediaQuery.of(context).copyWith(disableAnimations: reduceMotion),
            child: Directionality(textDirection: TextDirection.rtl, child: child!),
          ),
          home: const _Form(),
        ),
      );

  double fieldX(WidgetTester tester) => tester.getTopLeft(find.byType(TextField)).dx;

  testWidgets('no red before submit, and required is read as a word', (tester) async {
    await pumpForm(tester);
    expect(find.text('أدخل رقم الجوال'), findsNothing);
    expect(find.bySemanticsLabel(RegExp('^رقم الجوال\\nمطلوب')), findsOneWidget);
    expect(find.bySemanticsLabel(RegExp(r'\*')), findsNothing);
  });

  testWidgets('a screen reader hears the name and the error on the field itself', (tester) async {
    final handle = tester.ensureSemantics();
    await pumpForm(tester);
    await tester.tap(find.text('إرسال'));
    await tester.pumpAndSettle();

    final field = tester.getSemantics(find.byType(EditableText)).getSemanticsData();
    expect(field.flagsCollection.isTextField, isTrue);
    expect(field.label, contains('رقم الجوال\nمطلوب'));
    expect(field.hint, contains('أدخل رقم الجوال'));

    final group = find.semantics.byLabel('الشروط\nمطلوب').evaluate().single.getSemanticsData();
    expect(group.hint, 'وافق على الشروط للمتابعة');
    handle.dispose();
  });

  testWidgets('submit marks every error, focuses and shakes the first, one haptic',
      (tester) async {
    await pumpForm(tester);
    final restingX = fieldX(tester);
    await tester.tap(find.text('إرسال'));
    await tester.pump(); // errors painted
    await tester.pump(const Duration(milliseconds: 1));

    var moved = false;
    for (var i = 0; i < 60; i++) {
      await tester.pump(const Duration(milliseconds: 16));
      moved |= (fieldX(tester) - restingX).abs() > 1;
    }
    expect(moved, isTrue);
    expect(find.text('أدخل رقم الجوال'), findsOneWidget);
    expect(find.text('وافق على الشروط للمتابعة'), findsOneWidget);
    expect(tester.testTextInput.isVisible, isTrue);

    await tester.pumpAndSettle();
    expect(fieldX(tester), restingX);
    expect(haptics, ['HapticFeedbackType.lightImpact']);
  });

  testWidgets('typing clears the error at once, then submit scrolls to the checkbox', (tester) async {
    await pumpForm(tester);
    await tester.tap(find.text('إرسال'));
    await tester.pumpAndSettle();
    await tester.enterText(find.byType(TextField), '777123456');
    await tester.pump();
    expect(find.text('أدخل رقم الجوال'), findsNothing);

    final viewport = tester.getRect(find.byType(SingleChildScrollView));
    expect(viewport.contains(tester.getCenter(find.byKey(const Key('terms')))), isFalse);
    await tester.tap(find.text('إرسال'));
    await tester.pumpAndSettle();
    expect(viewport.contains(tester.getCenter(find.byKey(const Key('terms')))), isTrue);
    expect(tester.testTextInput.isVisible, isFalse); // a checkbox does not need the keyboard
  });

  testWidgets('the line clears a group and hugs a field, and the mark stays beside the first line', (tester) async {
    final attention = FieldAttentionController();
    final focus = FocusNode();
    addTearDown(focus.dispose);
    const box = SizedBox(key: Key('box'), width: 160, height: 60);
    for (final (node, outset) in [(null, 5.0), (focus, 0.0)]) {
      await tester.pumpWidget(
        MaterialApp(
          home: MediaQuery(
            data: const MediaQueryData(textScaler: TextScaler.linear(2)),
            child: Center(
              child: SizedBox(
                width: 160,
                child: AttentionField(
                  controller: attention,
                  error: 'اختر الليلة التي تناسبك أولاً',
                  focusNode: node,
                  child: box,
                ),
              ),
            ),
          ),
        ),
      );
      final line = find.byWidgetPredicate((widget) =>
          widget is DecoratedBox && widget.decoration is BoxDecoration && (widget.decoration as BoxDecoration).border != null);
      expect(tester.getRect(find.byKey(const Key('box'))).left - tester.getRect(line).left, outset);

      final text = tester.getRect(find.text('اختر الليلة التي تناسبك أولاً'));
      final icon = tester.getRect(find.byIcon(Icons.error_outline));
      expect(text.height, greaterThan(icon.height * 1.8), reason: 'the message wraps');
      expect(icon.top, greaterThanOrEqualTo(text.top));
      expect(icon.center.dy, lessThan(text.top + text.height / 3));
    }
  });

  testWidgets('reduced motion keeps the message and focus and drops the shake', (tester) async {
    await pumpForm(tester, reduceMotion: true);
    final restingX = fieldX(tester);
    await tester.tap(find.text('إرسال'));
    for (var i = 0; i < 40; i++) {
      await tester.pump(const Duration(milliseconds: 16));
      expect(fieldX(tester), restingX);
    }
    expect(find.text('أدخل رقم الجوال'), findsOneWidget);
    expect(tester.testTextInput.isVisible, isTrue);
  });
}
