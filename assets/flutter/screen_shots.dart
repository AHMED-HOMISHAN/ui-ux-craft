// Photographs real screens from a widget test, without a device. Put it under test/.
//
//   // test/flutter_test_config.dart
//   Future<void> testExecutable(FutureOr<void> Function() testMain) async {
//     TestWidgetsFlutterBinding.ensureInitialized();
//     await loadAppFonts();
//     await testMain();
//   }
//
//   // test/shots_test.dart, run with: flutter test test/shots_test.dart
//   testWidgets('home', (tester) async {
//     tester.usePhone(size: const Size(360, 640), textScale: 2);
//     await tester.pumpWidget(const App());
//     await tester.pumpAndSettle();               // a screen with an endless loop: pump(Duration) instead
//     await tester.shoot('shots/home_360x640_light_text200.png');
//   });
//
// - Dates by name need `initializeDateFormatting()` from intl once, in the same config file.
// - A Lottie shows only if it was loaded first: `await tester.runAsync(() => LottieMoment.prepare(...))`.
import 'dart:convert';
import 'dart:io';
import 'dart:ui' as ui;

import 'package:flutter/rendering.dart';
import 'package:flutter/services.dart';
import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';

/// Every font the app declares, MaterialIcons included. Without them each letter is a box and each size is wrong.
Future<void> loadAppFonts() async {
  final manifest = jsonDecode(await rootBundle.loadString('FontManifest.json')) as List<dynamic>;
  for (final family in manifest.cast<Map<String, dynamic>>()) {
    final loader = FontLoader(family['family'] as String);
    for (final font in (family['fonts'] as List<dynamic>).cast<Map<String, dynamic>>()) {
      loader.addFont(rootBundle.load(font['asset'] as String));
    }
    await loader.load();
  }
}

extension ScreenShots on WidgetTester {
  /// A phone of [size] logical pixels with its notch and gesture bar. Undone when the test ends.
  void usePhone({
    Size size = const Size(390, 844),
    double textScale = 1,
    EdgeInsets safeArea = const EdgeInsets.only(top: 44, bottom: 34),
    bool reduceMotion = false,
    double pixelRatio = 2,
  }) {
    final padding = FakeViewPadding(top: safeArea.top * pixelRatio, bottom: safeArea.bottom * pixelRatio);
    view
      ..devicePixelRatio = pixelRatio
      ..physicalSize = size * pixelRatio
      ..padding = padding
      ..viewPadding = padding;
    platformDispatcher
      ..textScaleFactorTestValue = textScale
      ..accessibilityFeaturesTestValue = FakeAccessibilityFeatures(disableAnimations: reduceMotion);
    addTearDown(view.reset);
    addTearDown(platformDispatcher.clearAllTestValues);
  }

  /// Writes what is on screen now to [path], a PNG. Open it and look at it: that is the point.
  Future<void> shoot(String path) async {
    await runAsync(() async {
      for (final image in find.byType(Image, skipOffstage: false).evaluate()) {
        await precacheImage((image.widget as Image).image, image);
      }
    });
    final screen = binding.renderViews.first;
    // Tests paint shadows as solid black, and insist that the switch is back before the test ends.
    debugDisableShadows = false;
    _repaint(screen);
    await pump();
    await runAsync(() async {
      final image = await (screen.debugLayer! as OffsetLayer).toImage(Offset.zero & view.physicalSize);
      final bytes = await image.toByteData(format: ui.ImageByteFormat.png);
      File(path)
        ..createSync(recursive: true)
        ..writeAsBytesSync(bytes!.buffer.asUint8List());
      image.dispose();
    });
    debugDisableShadows = true;
    _repaint(screen);
    await pump();
  }

  static void _repaint(RenderObject object) => object
    ..markNeedsPaint()
    ..visitChildren(_repaint);
}
