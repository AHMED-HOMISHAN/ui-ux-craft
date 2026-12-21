// Copy beside accent_icon.dart or update the import in the destination project.
import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';

import 'accent_icon.dart';

Future<List<Paint>> _render(
  WidgetTester tester,
  AccentIcon icon,
  AccentIconColors colors, {
  bool highContrast = false,
}) async {
  await tester.pumpWidget(
    Directionality(
      textDirection: TextDirection.rtl,
      child: MediaQuery(
        data: MediaQueryData(highContrast: highContrast),
        child: AccentIconTheme(
          colors: colors,
          child: Center(child: icon),
        ),
      ),
    ),
  );
  final drawing = find.descendant(of: find.byType(AccentIcon), matching: find.byType(CustomPaint));
  expect(tester.getSize(drawing), Size.square(icon.size));
  final paintsUsed = <Paint>[];
  expect(
    drawing,
    paints..everything((method, args) {
      if (args.isNotEmpty && args.last is Paint) paintsUsed.add(args.last as Paint);
      return true;
    }),
  );
  return paintsUsed;
}

// Paint stores channel values as floats. Compare the rendered sRGB bytes.
Set<int> _inks(List<Paint> paints) => {for (final paint in paints) paint.color.toARGB32()};

void main() {
  for (final (theme, colors) in [('light', AccentIconColors.light), ('dark', AccentIconColors.dark)]) {
    testWidgets('accented and muted icons use the right inks in $theme', (tester) async {
      for (final glyph in AccentGlyph.values) {
        final normal = await _render(tester, AccentIcon(glyph, size: 36), colors);
        expect(_inks(normal), {colors.line.toARGB32(), colors.accent.toARGB32()}, reason: glyph.name);
        final muted = await _render(tester, AccentIcon(glyph, muted: true, size: 24), colors);
        expect(_inks(muted), {colors.line.toARGB32()}, reason: glyph.name);
      }
    });

    testWidgets('every selected tab gains a solid shape in $theme', (tester) async {
      for (final glyph in AccentGlyph.values.where((g) => g.isTab)) {
        final inactive = await _render(tester, AccentIcon.tab(glyph, selected: false), colors);
        final active = await _render(tester, AccentIcon.tab(glyph, selected: true), colors);
        expect(_inks(inactive), {colors.line.toARGB32()});
        expect(
          active.any(
            (p) => p.color.toARGB32() == colors.selected.toARGB32() && p.style == PaintingStyle.fill,
          ),
          isTrue,
          reason: glyph.name,
        );
        expect(_inks(active), everyElement(isIn([colors.selected.toARGB32(), colors.surface.toARGB32()])));
      }
    });

    testWidgets('high contrast strengthens the same drawing in $theme', (tester) async {
      final icon = AccentIcon(AccentGlyph.values.first);
      final regular = await _render(tester, icon, colors);
      final strong = await _render(tester, icon, colors, highContrast: true);
      expect(_inks(strong), {colors.strong.toARGB32(), colors.selected.toARGB32()});
      double stroke(List<Paint> paints) =>
          paints.firstWhere((p) => p.style == PaintingStyle.stroke).strokeWidth;
      expect(stroke(strong), greaterThan(stroke(regular)));
    });
  }

  testWidgets('only the parent exposes the name and handles taps', (tester) async {
    var taps = 0;
    for (final enabled in [false, true]) {
      await tester.pumpWidget(
        Directionality(
          textDirection: TextDirection.rtl,
          child: Center(
            child: Semantics(
              button: true,
              enabled: enabled,
              label: 'الإشعارات',
              child: GestureDetector(
                behavior: HitTestBehavior.opaque,
                onTap: enabled ? () => taps++ : null,
                child: SizedBox.square(
                  dimension: 48,
                  child: Center(child: AccentIcon(AccentGlyph.bell, muted: !enabled, size: 24)),
                ),
              ),
            ),
          ),
        ),
      );
      final control = find.bySemanticsLabel('الإشعارات');
      expect(find.semantics.byLabel('الإشعارات'), findsOneWidget);
      expect(tester.getSize(control), const Size.square(48));
      await tester.tap(control, warnIfMissed: enabled);
      expect(taps, enabled ? 1 : 0);
    }
  });
}
