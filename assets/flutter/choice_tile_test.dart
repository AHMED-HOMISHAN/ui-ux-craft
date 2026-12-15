// Put beside choice_tile.dart, or fix the import to where you copied it.
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

import 'choice_tile.dart';

Widget _host(Widget child, {double textScale = 1}) => MaterialApp(
      home: MediaQuery(
        data: MediaQueryData(textScaler: TextScaler.linear(textScale)),
        child: Directionality(
          textDirection: TextDirection.rtl,
          child: Scaffold(body: Center(child: SizedBox(width: 110, child: child))),
        ),
      ),
    );

void main() {
  Border? borderOf(WidgetTester tester) => tester
      .widgetList<Container>(find.descendant(of: find.byType(ChoiceTile), matching: find.byType(Container)))
      .map((container) => container.foregroundDecoration)
      .whereType<BoxDecoration>()
      .map((decoration) => decoration.border)
      .whereType<Border>()
      .firstOrNull;

  testWidgets('a day, a car and a row are selected the same way, and keep their size', (tester) async {
    ChoiceTile day({required bool isSelected}) =>
        ChoiceTile.date(day: '17', weekday: 'الخميس', below: 'وقتان', isSelected: isSelected, onTap: () {});
    ChoiceTile car({required bool isSelected}) =>
        ChoiceTile(title: 'سيدان', icon: const SizedBox.square(dimension: 36), isSelected: isSelected, onTap: () {});
    ChoiceTile row({required bool isSelected}) =>
        ChoiceTile.row(title: 'المبيت', below: 'مع الفطور', isSelected: isSelected, onTap: () {});

    final selectedBorders = <Border?>{};
    for (final tile in [day, car, row]) {
      await tester.pumpWidget(_host(tile(isSelected: false)));
      final resting = tester.getSize(find.byType(ChoiceTile));
      expect(borderOf(tester), isNull, reason: 'no border at rest');

      await tester.pumpWidget(_host(tile(isSelected: true)));
      await tester.pumpAndSettle();
      expect(tester.getSize(find.byType(ChoiceTile)).height, resting.height);
      expect(tester.widget<AnimatedScale>(find.byType(AnimatedScale)).scale, 1);
      selectedBorders.add(borderOf(tester));
    }
    expect(selectedBorders, hasLength(1));
    expect(selectedBorders.single!.top.width, 2);
  });

  testWidgets('the check covers no word of a narrow date', (tester) async {
    await tester.pumpWidget(
      _host(
        SizedBox(
          width: 72,
          child: ChoiceTile.date(day: '16', weekday: 'الأربعاء', below: 'وقتان', isSelected: true, onTap: () {}),
        ),
      ),
    );
    await tester.pumpAndSettle();
    final check = tester.getRect(find.byType(AnimatedScale));
    for (final word in ['16', 'الأربعاء', 'وقتان']) {
      expect(check.overlaps(tester.getRect(find.text(word))), isFalse, reason: word);
    }
  });

  testWidgets('it is announced as one of a group, with what it means', (tester) async {
    final handle = tester.ensureSemantics();
    await tester.pumpWidget(_host(ChoiceTile(title: 'المساء', below: 'محجوز', isSelected: false, onTap: null)));
    expect(
      tester.getSemantics(find.byType(ChoiceTile)),
      isSemantics(label: 'المساء\nمحجوز', isInMutuallyExclusiveGroup: true, isChecked: false, isEnabled: false),
    );
    handle.dispose();
  });

  testWidgets('the largest text fits', (tester) async {
    await tester.pumpWidget(
      _host(ChoiceTile.date(day: '16', weekday: 'الأربعاء', below: '3 أوقات', isSelected: true, onTap: () {}), textScale: 2),
    );
    expect(tester.takeException(), isNull);
  });
}
