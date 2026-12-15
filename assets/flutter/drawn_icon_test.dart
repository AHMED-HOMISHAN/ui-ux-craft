// Put beside drawn_icon.dart, or fix the import to where you copied it.
import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';

import 'drawn_icon.dart';

const _light = DrawnIconColors(
  ink: Color(0xFF17325A),
  free: Color(0xFF17325A),
  brand: Color(0xFF8EC2F7),
  accent: Color(0xFFFFB98A),
  wash: Color(0xFFD7E9FD),
  counter: Color(0xFFC9C2F8),
  paper: Color(0xFFFFF3E6),
  danger: Color(0xFFFF9F96),
  quiet: Color(0xFF4C5E78),
  surface: Color(0xFFFFFFFF),
);

Widget _host(Widget child) => Directionality(
      textDirection: TextDirection.rtl,
      child: DrawnIconTheme(colors: _light, child: Center(child: child)),
    );

void main() {
  for (final name in drawings.keys) {
    testWidgets('$name draws in both states, at its size', (tester) async {
      for (final outline in [false, true]) {
        await tester.pumpWidget(_host(DrawnIcon(name, size: 28, outline: outline)));
        expect(tester.takeException(), isNull);
        expect(tester.getSize(find.byType(DrawnIcon)), const Size.square(28));
      }
    });
  }

  // The product keeps only its own drawings, so the test takes whichever one has a face.
  final withFace = drawings.entries.where((entry) => entry.value.any((part) => part.startsWith('f '))).firstOrNull?.key;

  testWidgets('the outline state has no face, and neither does face: false', skip: withFace == null, (tester) async {
    Future<int> paths(DrawnIcon icon) async {
      await tester.pumpWidget(_host(icon));
      var count = 0;
      expect(
        find.descendant(of: find.byType(DrawnIcon), matching: find.byType(CustomPaint)),
        paints..everything((method, _) {
          if (method == #drawPath) count++;
          return true;
        }),
      );
      return count;
    }

    final smiling = await paths(DrawnIcon(withFace!));
    expect(await paths(DrawnIcon(withFace, face: false)), smiling - 2);
    expect(await paths(DrawnIcon(withFace, outline: true)), smiling - 2);
  });

  testWidgets('an icon is silent for the screen reader', (tester) async {
    await tester.pumpWidget(_host(Semantics(label: 'a button', child: DrawnIcon(drawings.keys.first))));
    expect(find.bySemanticsLabel('a button'), findsOneWidget);
    expect(find.descendant(of: find.byType(DrawnIcon), matching: find.byType(ExcludeSemantics)), findsOneWidget);
  });
}
