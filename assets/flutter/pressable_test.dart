// Put beside pressable.dart, or fix the import to where you copied it.
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';

import 'pressable.dart';

Widget _host(Widget child, {bool reduceMotion = false}) => MaterialApp(
      home: MediaQuery(data: MediaQueryData(disableAnimations: reduceMotion), child: Center(child: child)),
    );

const _box = SizedBox(width: 100, height: 50, child: Text('Go'));

void main() {
  double scaleOf(WidgetTester tester) => tester
      .widget<ScaleTransition>(find.descendant(of: find.byType(Pressable), matching: find.byType(ScaleTransition)))
      .scale
      .value;

  testWidgets('a quick tap is still seen, taps once, and returns', (tester) async {
    var taps = 0;
    await tester.pumpWidget(_host(Pressable(onTap: () => taps++, child: _box)));
    await tester.tap(find.byType(Pressable));
    await tester.pump();
    await tester.pump(const Duration(milliseconds: 90));
    expect(scaleOf(tester), lessThan(.995));
    await tester.pump(const Duration(milliseconds: 60));
    await tester.pumpAndSettle();
    expect(scaleOf(tester), closeTo(1, .002));
    expect(taps, 1);
  });

  testWidgets('works from the keyboard', (tester) async {
    var taps = 0;
    await tester.pumpWidget(_host(Pressable(onTap: () => taps++, child: _box)));
    await tester.sendKeyEvent(LogicalKeyboardKey.tab);
    await tester.sendKeyEvent(LogicalKeyboardKey.enter);
    expect(taps, 1);
  });

  testWidgets('reduced motion taps without moving', (tester) async {
    var taps = 0;
    await tester.pumpWidget(_host(Pressable(onTap: () => taps++, child: _box), reduceMotion: true));
    await tester.tap(find.byType(Pressable));
    await tester.pump(const Duration(milliseconds: 50));
    expect(scaleOf(tester), 1);
    expect(taps, 1);
  });

  testWidgets('a button, a choice and a disabled one are announced as what they are', (tester) async {
    final handle = tester.ensureSemantics();
    await tester.pumpWidget(_host(Pressable(onTap: () {}, label: 'Back', child: _box)));
    expect(
      tester.getSemantics(find.byType(Pressable)),
      isSemantics(label: 'Back', isButton: true, isEnabled: true, hasTapAction: true),
    );

    await tester.pumpWidget(_host(Pressable(onTap: () {}, isChoice: true, isSelected: true, child: _box)));
    expect(
      tester.getSemantics(find.byType(Pressable)),
      isSemantics(label: 'Go', isButton: false, isChecked: true, isInMutuallyExclusiveGroup: true),
    );

    await tester.pumpWidget(_host(const Pressable(onTap: null, child: _box)));
    expect(tester.getSemantics(find.byType(Pressable)), isSemantics(isButton: true, isEnabled: false));
    handle.dispose();
  });
}
