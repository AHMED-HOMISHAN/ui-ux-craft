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

  testWidgets('a bare icon gets a full touch area and is not drawn any larger', (tester) async {
    var taps = 0;
    const icon = SizedBox.square(key: Key('icon'), dimension: 24);
    await tester.pumpWidget(_host(Pressable(onTap: () => taps++, label: 'Back', child: icon)));
    expect(tester.getSize(find.byType(Pressable)), const Size(48, 48));
    expect(tester.getSize(find.byKey(const Key('icon'))), const Size(24, 24));
    expect(tester.getCenter(find.byKey(const Key('icon'))), tester.getCenter(find.byType(Pressable)));
    await tester.tapAt(tester.getTopLeft(find.byType(Pressable)) + const Offset(2, 2));
    await tester.pumpAndSettle();
    expect(taps, 1);
  });

  testWidgets('a larger child keeps its own size, and a stretched one still fills', (tester) async {
    await tester.pumpWidget(_host(Pressable(onTap: () {}, child: _box)));
    expect(tester.getSize(find.byType(Pressable)), const Size(100, 50));

    await tester.pumpWidget(_host(SizedBox(
      width: 300,
      child: Column(mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.stretch, children: [
        Pressable(onTap: () {}, child: const SizedBox(key: Key('row'), height: 20)),
      ]),
    )));
    expect(tester.getSize(find.byKey(const Key('row'))), const Size(300, 20));
    expect(tester.getSize(find.byType(Pressable)), const Size(300, 48));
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
