// Put beside lottie_moment.dart, or fix the import. It brings its own tiny animation, so it needs no files.
import 'dart:convert';
import 'dart:typed_data';

import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';

import 'lottie_moment.dart';

Widget _host(Widget child, {bool reduceMotion = false}) => MediaQuery(
      data: MediaQueryData(disableAnimations: reduceMotion),
      child: Directionality(
        textDirection: TextDirection.rtl,
        child: Column(children: [child, const Text('below')]),
      ),
    );

/// One square that fades, [seconds] long.
ByteData _lottie(int seconds) {
  final json = jsonEncode({
    'v': '5.7.4', 'fr': 60, 'ip': 0, 'op': seconds * 60, 'w': 240, 'h': 240, 'assets': <Object>[],
    'layers': [
      {
        'ind': 1, 'ty': 4, 'ip': 0, 'op': seconds * 60, 'st': 0,
        'ks': {'o': {'a': 0, 'k': 100}, 'p': {'a': 0, 'k': [120, 120]}, 's': {'a': 0, 'k': [100, 100]}},
        'shapes': [
          {'ty': 'rc', 'p': {'a': 0, 'k': [0, 0]}, 's': {'a': 0, 'k': [90, 90]}, 'r': {'a': 0, 'k': 8}},
          {'ty': 'fl', 'c': {'a': 0, 'k': [1, 0.7, 0.5, 1]}, 'o': {'a': 0, 'k': 100}},
        ],
      },
    ],
  });
  return ByteData.sublistView(utf8.encode(json));
}

void main() {
  setUp(() {
    final files = {
      'assets/lottie/success_light.json': _lottie(1),
      'assets/lottie/empty_light.json': _lottie(4),
      'assets/lottie/offline_light.json': _lottie(3),
    };
    TestDefaultBinaryMessengerBinding.instance.defaultBinaryMessenger
        .setMockMessageHandler('flutter/assets', (key) async => files[utf8.decode(Uint8List.sublistView(key!))]);
  });

  Future<void> prepare(WidgetTester tester, String name) =>
      tester.runAsync(() => LottieMoment.prepare('assets/lottie/$name', isDark: false));

  testWidgets('plays once, reaches its peak once, then costs nothing', (tester) async {
    var peaks = 0;
    await prepare(tester, 'success');
    await tester.pumpWidget(_host(LottieMoment('assets/lottie/success', isDark: false, onPeak: () => peaks++)));
    final below = tester.getTopLeft(find.text('below'));
    await tester.pump();
    await tester.pump(const Duration(milliseconds: 100));
    expect(tester.hasRunningAnimations, isTrue);
    expect(peaks, 0);
    await tester.pump(const Duration(milliseconds: 400));
    expect(peaks, 1);
    await tester.pumpAndSettle();
    expect(tester.hasRunningAnimations, isFalse);
    expect(peaks, 1);
    expect(tester.getTopLeft(find.text('below')), below, reason: 'nothing may move');
  });

  testWidgets('a loop rests after its rounds', (tester) async {
    await prepare(tester, 'empty');
    await tester.pumpWidget(_host(const LottieMoment('assets/lottie/empty', isDark: false, rounds: 2)));
    await tester.pump();
    await tester.pump(const Duration(milliseconds: 4100));
    await tester.pump(const Duration(milliseconds: 1000));
    expect(tester.hasRunningAnimations, isTrue);
    await tester.pumpAndSettle();
    expect(tester.hasRunningAnimations, isFalse);
  });

  testWidgets('reduced motion shows one frame and never runs', (tester) async {
    await prepare(tester, 'offline');
    await tester.pumpWidget(
      _host(const LottieMoment('assets/lottie/offline', isDark: false, rounds: null), reduceMotion: true),
    );
    await tester.pump();
    expect(tester.hasRunningAnimations, isFalse);
  });

  testWidgets('a missing file leaves the still drawing in the same space', (tester) async {
    await tester.pumpWidget(
      _host(const LottieMoment('assets/lottie/nothing', isDark: false, still: Text('still'))),
    );
    await tester.runAsync(() => Future<void>.delayed(const Duration(milliseconds: 50)));
    await tester.pump();
    expect(find.text('still'), findsOneWidget);
    expect(tester.getSize(find.byType(LottieMoment)), const Size.square(112));
    expect(tester.takeException(), isNull);
  });
}
