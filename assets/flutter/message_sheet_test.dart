// Put beside message_sheet.dart, or fix the import to where you copied it.
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

import 'message_sheet.dart';

void main() {
  SheetAnswer? answer;

  Future<void> open(WidgetTester tester, {double textScale = 1, String? secondary = 'أبقِ الحجز', Widget? content}) async {
    tester.view
      ..physicalSize = const Size(360, 720)
      ..devicePixelRatio = 1;
    addTearDown(tester.view.reset);
    answer = null;
    await tester.pumpWidget(
      MaterialApp(
        builder: (context, child) => MediaQuery(
          data: MediaQuery.of(context).copyWith(textScaler: TextScaler.linear(textScale)),
          child: Directionality(textDirection: TextDirection.rtl, child: child!),
        ),
        home: Builder(
          builder: (context) => Scaffold(
            body: TextButton(
              onPressed: () async => answer = await showMessageSheet(
                context,
                icon: const SizedBox.square(dimension: 64),
                title: 'تلغي هذا الحجز؟',
                text: 'لن تدفع شيئاً.',
                subject: 'الجمعة 8 يناير، شخصان',
                primaryLabel: 'ألغِ الحجز',
                secondaryLabel: secondary,
                content: content,
                isDestructive: true,
              ),
              child: const Text('open'),
            ),
          ),
        ),
      ),
    );
    await tester.tap(find.text('open'));
    await tester.pumpAndSettle();
  }

  testWidgets('each button gives its answer', (tester) async {
    await open(tester);
    await tester.tap(find.text('ألغِ الحجز'));
    await tester.pumpAndSettle();
    expect(answer, SheetAnswer.primary);

    await open(tester);
    await tester.tap(find.text('أبقِ الحجز'));
    await tester.pumpAndSettle();
    expect(answer, SheetAnswer.secondary);
  });

  testWidgets('the backdrop and a swipe down change nothing', (tester) async {
    await open(tester);
    await tester.tapAt(const Offset(180, 60));
    await tester.pumpAndSettle();
    expect(answer, SheetAnswer.dismissed);

    await open(tester);
    await tester.fling(find.text('تلغي هذا الحجز؟'), const Offset(0, 300), 1200);
    await tester.pumpAndSettle();
    expect(answer, SheetAnswer.dismissed);
  });

  testWidgets('a double tap closes the sheet, not the page behind it', (tester) async {
    await open(tester);
    await tester.tap(find.text('ألغِ الحجز'));
    await tester.tap(find.text('ألغِ الحجز'), warnIfMissed: false);
    await tester.pumpAndSettle();
    expect(find.text('open'), findsOneWidget);
  });

  testWidgets('it floats at the bottom, clear of the edges, with equal buttons', (tester) async {
    await open(tester);
    final card = tester.getRect(find.ancestor(of: find.text('لن تدفع شيئاً.'), matching: find.byType(Material)).first);
    expect(card.bottom, 720 - 16);
    expect(card.left, 16);
    expect(card.width, 360 - 32);
    expect(card.height, lessThan(340));
    expect(find.text('الجمعة 8 يناير، شخصان'), findsOneWidget);
    // In Arabic the main action is at the left, where the sentence ends.
    expect(tester.getCenter(find.text('ألغِ الحجز')).dx, lessThan(tester.getCenter(find.text('أبقِ الحجز')).dx));
  });

  testWidgets('the largest text and the keyboard both fit', (tester) async {
    await open(tester, textScale: 2, content: const TextField());
    tester.view.viewInsets = const FakeViewPadding(bottom: 300);
    await tester.pumpAndSettle();
    expect(tester.takeException(), isNull);
    expect(tester.getRect(find.text('أبقِ الحجز')).bottom, lessThanOrEqualTo(420));
  });
}
