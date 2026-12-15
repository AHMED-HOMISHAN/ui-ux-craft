# Motion in Flutter: tokens, recipes, performance

Principles first: [motion.md](motion.md), above all its §2: nothing waits for an animation. Lottie: [lottie.md](lottie.md).

Contents: 1. Pressable · 2. Staggered entrance · 3. Skeleton → content · 4. Hero + fade-through
route · 5. Global page transitions · 6. Bottom sheet · 7. Form feedback
· 8. Success mark · 9. Animated number · 10. Glass header · 11. Spring drag-to-dismiss ·
12. Reduced-motion wrapper · 13. Shared-axis wizard

Imports: on Flutter 3.48+ use `package:material_ui/material_ui.dart` (and
`package:cupertino_ui/cupertino_ui.dart`); earlier projects use `package:flutter/material.dart`.
`SpringSimulation` needs `package:flutter/physics.dart`; `SpringDescription` alone comes with the widgets library.
Haptics go through [app_feedback.dart](../assets/flutter/app_feedback.dart).

## Tokens

```dart
abstract final class AppMotion {
  // Short enough that the twentieth time does not annoy. The whole entrance of a screen ends within 350 ms.
  static const instant = Duration(milliseconds: 90);
  static const quick = Duration(milliseconds: 130);
  static const normal = Duration(milliseconds: 200);
  static const slow = Duration(milliseconds: 300);
  static const pulse = Duration(milliseconds: 1250);          // skeleton breathing

  // Curves: ease-out to enter (arrives fast, settles), ease-in to exit, emphasized for large moves.
  static const enter = Curves.easeOutCubic;
  static const exit = Curves.easeInCubic;
  static const standard = Curves.easeInOutCubic;
  static const emphasized = Curves.easeInOutCubicEmphasized;

  // Springs for anything the finger drives or releases. ratio 1.0 = no overshoot.
  static final snappy = SpringDescription.withDampingRatio(mass: 1, stiffness: 400, ratio: 0.9);  // buttons, toggles
  static final gentle = SpringDescription.withDampingRatio(mass: 1, stiffness: 180, ratio: 1.0);  // sheets, cards settling
  static final bouncy = SpringDescription.withDampingRatio(mass: 1, stiffness: 300, ratio: 0.65); // success marks only

  /// Entrance delay for item [index]; capped so the bottom of a list never waits.
  static Duration stagger(int index, {int stepMs = 30, int cap = 5}) =>
      Duration(milliseconds: index.clamp(0, cap) * stepMs);

  /// True when the OS asks for reduced motion. Keep crossfades; drop slides, bounces, loops.
  static bool reduce(BuildContext context) => MediaQuery.disableAnimationsOf(context);

  static Duration of(BuildContext context, Duration d) => reduce(context) ? Duration.zero : d;
}
```

## Pick the primitive

| You want… | Use | Not |
|---|---|---|
| A property to change smoothly when state changes | `AnimatedContainer`, `AnimatedOpacity`, `AnimatedScale`, `AnimatedSlide`, `AnimatedPadding`, `AnimatedPositionedDirectional` | `setState` + manual controller |
| One widget to replace another | `AnimatedSwitcher` (fade, or fade + scale 0.96→1) with a `ValueKey` | Conditional rebuild with no transition |
| One-shot value animation (counter, progress) | `TweenAnimationBuilder` (it starts from the current value on change) | Rebuilding `Text` per frame |
| Entrance choreography (lists, onboarding) | `flutter_animate` `.animate(interval:).fadeIn().slideY()` or a staggered `AnimationController` | Per-item `Future.delayed` |
| Finger-driven / interruptible motion | `AnimationController.unbounded` + `SpringSimulation` fed with gesture velocity | `forward()` with a fixed curve the gesture cannot interrupt |
| Shared element between routes | `Hero` (+ `flightShuttleBuilder` for text) | Faking it with two independent animations |
| Route transitions | `PageTransitionsTheme` globally; `CustomTransitionPage` per route in go_router | Custom `Navigator` hacks |
| Tab/section swaps | `FadeThroughTransition` / `PageTransitionSwitcher` (`animations` package) | Horizontal slides between unrelated tabs |
| Wizard steps | `SharedAxisTransition` horizontal (verify RTL direction) | Full-screen pushes per step |
| Illustrative / brand animation | Lottie through `LottieMoment` ([lottie.md](lottie.md)); Rive when it must react to input | Hand-coding a 40-step `CustomPainter` |
| Blur / glass | `ClipRect` + `BackdropFilter` on a *small* area | Full-screen blur |

## 1. Pressable (scale spring, keyboard, screen reader)

Copy [pressable.dart](../assets/flutter/pressable.dart) with its test. It shrinks to 0.97 on touch-down, holds at least
110 ms so a quick tap is seen, springs back, keeps its full touch area, shows a focus ring, and is announced as a
button, a choice or disabled. Wrap every tappable card, tile, row and icon in it, so the app has one press.

## 2. Staggered entrance (once per screen)

With `flutter_animate`:

```dart
Column(
  children: [
    for (final item in items) ItemCard(item),
  ].animate(interval: 30.ms).fadeIn(duration: AppMotion.normal, curve: AppMotion.enter)
   .slideY(begin: 0.08, end: 0, duration: AppMotion.normal, curve: AppMotion.enter),
)
```

Guard it: `Animate.restartOnHotReload = true;` in debug only, and skip the effects when
`AppMotion.reduce(context)` (`.animate(effects: reduce ? const [] : null)` or branch). For lists
that paginate, apply the animation to the *first page only*: keep a `bool _entered` in the view
state and pass `autoPlay: !_entered`. Animate five items at most and leave the rest in place: with a
fixed interval, the thirtieth row would wait almost a second.

Without a package (one controller, per-item `Interval`):

```dart
final t = CurvedAnimation(parent: _controller, curve: Interval(start, (start + 0.6).clamp(0, 1), curve: AppMotion.enter));
// start = (index.clamp(0, 6) * 0.08)
FadeTransition(opacity: t, child: SlideTransition(position: Tween(begin: const Offset(0, 0.08), end: Offset.zero).animate(t), child: child));
```

## 3. Skeleton → content crossfade

```dart
AnimatedSwitcher(
  duration: AppMotion.of(context, AppMotion.normal),
  switchInCurve: AppMotion.enter,
  switchOutCurve: AppMotion.exit,
  layoutBuilder: (current, previous) => Stack(alignment: Alignment.topCenter, children: [...previous, ?current]),
  child: switch (state.status) {
    ListStatus.loading => const BookingListSkeleton(key: ValueKey('skeleton')),
    ListStatus.failure => ErrorState(key: const ValueKey('error'), message: state.failure!.message, onRetry: retry),
    _ => state.items.isEmpty
        ? const EmptyState(key: ValueKey('empty'))
        : BookingList(key: const ValueKey('list'), items: state.items),
  },
)
```

The default `layoutBuilder` centres its children, so when two parts of a form differ in height (an answered group folding into a row, a step replacing a step) both jump to the middle and back. Keep the `topCenter` line above in every switcher that holds more than a word or an icon.

Keys decide what counts as "a different child". Breathing skeleton:

```dart
class Skeleton extends StatefulWidget { /* width, height, radius */ }
class _SkeletonState extends State<Skeleton> with SingleTickerProviderStateMixin {
  late final _c = AnimationController(vsync: this, duration: AppMotion.pulse)..repeat(reverse: true);
  @override
  Widget build(BuildContext context) {
    if (AppMotion.reduce(context)) _c.stop();
    return FadeTransition(
      opacity: Tween(begin: 0.45, end: 1.0).animate(CurvedAnimation(parent: _c, curve: Curves.easeInOut)),
      child: DecoratedBox(decoration: BoxDecoration(color: scheme.surfaceSubtle, borderRadius: BorderRadius.circular(widget.radius)), child: SizedBox(width: widget.width, height: widget.height)),
    );
  }
}
```

Delay the skeleton ~300 ms (`FutureBuilder`/`Timer` → `showSkeleton = true`) so fast responses
never flash it.

## 4. Hero card → detail with fade-through (go_router)

```dart
// list card
Hero(tag: 'model-${model.id}', child: ClipRRect(borderRadius: radius, child: AspectRatio(aspectRatio: 4 / 3, child: Image(...))))

// router
GoRoute(
  path: '/models/:id',
  pageBuilder: (context, state) => CustomTransitionPage(
    key: state.pageKey,
    transitionDuration: AppMotion.slow,
    reverseTransitionDuration: AppMotion.normal,
    child: ModelDetailPage(id: state.pathParameters['id']!),
    transitionsBuilder: (context, animation, secondaryAnimation, child) =>
        FadeThroughTransition(animation: animation, secondaryAnimation: secondaryAnimation, child: child),
  ),
)

// detail header: same tag, same aspect ratio
Hero(tag: 'model-${model.id}', child: AspectRatio(aspectRatio: 4 / 3, child: Image(...)))
```

Text in a `Hero` needs `flightShuttleBuilder` with a `DefaultTextStyle` or it jumps size; usually
fly only the image and fade the title in.

## 5. Global page transitions

```dart
import 'package:cupertino_ui/cupertino_ui.dart' show CupertinoPageTransitionsBuilder; // Flutter 3.48+

ThemeData(
  pageTransitionsTheme: const PageTransitionsTheme(builders: {
    TargetPlatform.android: PredictiveBackPageTransitionsBuilder(),   // falls back to the Material default when unsupported
    TargetPlatform.iOS: CupertinoPageTransitionsBuilder(),
  }),
)
```

On Flutter 3.48+ `CupertinoPageTransitionsBuilder` is exported by `cupertino_ui`, not
`material_ui` (add `cupertino_ui` to `pubspec.yaml`). Material's own default is
`FadeForwardsPageTransitionsBuilder`; `ZoomPageTransitionsBuilder` is still available.

For an iOS feel on both platforms use `CupertinoPageTransitionsBuilder()` for Android too, and
enable predictive back in `AndroidManifest.xml` (`android:enableOnBackInvokedCallback="true"`).
Bottom-nav tab switches inside a `ShellRoute`: wrap the shell body in
`PageTransitionSwitcher(duration: AppMotion.normal, transitionBuilder: (child, a, sa) => FadeThroughTransition(animation: a, secondaryAnimation: sa, child: child), child: KeyedSubtree(key: ValueKey(currentIndex), child: body))`.

## 6. Bottom sheet (drag, snap, keyboard)

```dart
Future<T?> showAppSheet<T>(BuildContext context, {required WidgetBuilder builder, bool expand = false}) {
  return showModalBottomSheet<T>(
    context: context,
    isScrollControlled: true,
    useSafeArea: true,
    showDragHandle: true,
    backgroundColor: Theme.of(context).colorScheme.surface,
    shape: const RoundedRectangleBorder(borderRadius: BorderRadius.vertical(top: Radius.circular(24))),
    sheetAnimationStyle: AnimationStyle(duration: AppMotion.slow, reverseDuration: AppMotion.normal, curve: AppMotion.emphasized),
    builder: (context) => Padding(
      padding: EdgeInsets.only(bottom: MediaQuery.viewInsetsOf(context).bottom),   // keyboard
      child: expand
          ? DraggableScrollableSheet(
              expand: false, snap: true, initialChildSize: 0.6, minChildSize: 0.35, maxChildSize: 0.92,
              snapSizes: const [0.6, 0.92],
              builder: (context, scrollController) => PrimaryScrollController(controller: scrollController, child: builder(context)),
            )
          : builder(context),
    ),
  );
}
```

iOS stacked-card presentation (Flutter ≥3.29), from `cupertino_ui`:

```dart
Navigator.of(context).push(CupertinoSheetRoute<void>(
  showDragHandle: true,
  // `builder:` is deprecated since 3.40; the scroll controller lets the sheet's drag-to-dismiss
  // cooperate with the scrollable inside it.
  scrollableBuilder: (context, scrollController) => StepFlow(controller: scrollController),
));
```

Use it for flows (multi-step forms); use `showAppSheet` for pickers and confirmations.

## 7. Form feedback

Field error in/out without layout jump:

```dart
AnimatedSize(
  duration: AppMotion.quick,
  curve: AppMotion.standard,
  alignment: AlignmentDirectional.topStart,
  child: error == null
      ? const SizedBox(width: double.infinity)
      : Padding(padding: const EdgeInsetsDirectional.only(top: 6), child: Text(error, style: errorStyle))
          .animate().fadeIn(duration: AppMotion.quick).slideY(begin: -0.3, end: 0),
)
```

Rejected widget (red border, scroll, shake or pulse, haptic): use the tested
`assets/flutter/field_attention.dart`. Behaviour in [validation.md](validation.md) §4.

Morphing submit button: `AnimatedContainer(width: busy ? 48 : double.infinity, …)` with
`AnimatedSwitcher` between the label and a 20 px `CircularProgressIndicator(strokeWidth: 2)`.

## 8. Success mark

For a success that matters, use `LottieMoment` with the product's own object ([lottie.md](lottie.md)). This is the
version without a package. Either way the title and the button are there from the first frame.

```dart
ScaleTransition(
  scale: CurvedAnimation(parent: _c, curve: Curves.easeOutBack),   // or animateWith(SpringSimulation(AppMotion.bouncy, 0, 1, 0))
  child: TweenAnimationBuilder<double>(
    tween: Tween(begin: 0, end: 1), duration: AppMotion.slow, curve: AppMotion.enter,
    builder: (_, t, _) => CustomPaint(painter: CheckRingPainter(progress: t, color: scheme.success), size: const Size.square(72)),
  ),
)
// on show: AppFeedback.succeeded();
```

## 9. Animated number (money never jumps)

```dart
TweenAnimationBuilder<double>(
  tween: Tween(end: value.toDouble()),          // begins from the current animated value automatically
  duration: AppMotion.of(context, AppMotion.slow),
  curve: AppMotion.enter,
  builder: (_, v, _) => Text(formatMoney(v.round()), style: style),
)
```

## 10. Glass header

```dart
ClipRect(
  child: BackdropFilter(
    filter: ImageFilter.blur(sigmaX: 20, sigmaY: 20),
    child: DecoratedBox(
      decoration: BoxDecoration(
        color: scheme.surface.withValues(alpha: 0.8),
        border: Border(bottom: BorderSide(color: scheme.outlineVariant.withValues(alpha: 0.5), width: 0.5)),
      ),
      child: SafeArea(bottom: false, child: header),
    ),
  ),
)
```

Keep it to the bar's height; the content scrolls under it (`extendBodyBehindAppBar: true`).

## 11. Spring drag-to-dismiss card (interruptible)

```dart
class _DismissCardState extends State<DismissCard> with SingleTickerProviderStateMixin {
  late final _c = AnimationController.unbounded(vsync: this, value: 0); // 0 = resting, px offset

  void _onUpdate(DragUpdateDetails d) { _c.stop(); _c.value += d.primaryDelta!; }

  void _onEnd(DragEndDetails d) {
    final v = d.primaryVelocity ?? 0;
    final dismiss = _c.value > 120 || v > 700;
    final target = dismiss ? MediaQuery.sizeOf(context).height : 0.0;
    _c.animateWith(SpringSimulation(AppMotion.gentle, _c.value, target, v)).whenComplete(() {
      if (dismiss && mounted) widget.onDismissed();
    });
  }

  @override
  Widget build(BuildContext context) => GestureDetector(
    onVerticalDragUpdate: _onUpdate,
    onVerticalDragEnd: _onEnd,
    child: AnimatedBuilder(
      animation: _c,
      child: widget.child,
      builder: (_, child) => Transform.translate(offset: Offset(0, _c.value.clamp(0, double.infinity)), child: child),
    ),
  );
}
```

Feeding the release velocity into the spring is the whole trick; without it the card stops dead
and then moves, which reads as lag.

## 12. Reduced-motion wrapper

```dart
extension MotionX on BuildContext {
  bool get reduceMotion => MediaQuery.disableAnimationsOf(this);
  Duration motion(Duration d) => reduceMotion ? Duration.zero : d;
}
// AnimatedContainer(duration: context.motion(AppMotion.normal), …)
```

For `flutter_animate`: build the effect list conditionally. For Rive/Lottie: `animate: !context.reduceMotion`
and show the final frame.

## 13. Shared-axis wizard

```dart
PageTransitionSwitcher(
  duration: AppMotion.slow,
  reverse: goingBack,
  transitionBuilder: (child, animation, secondaryAnimation) => SharedAxisTransition(
    animation: animation, secondaryAnimation: secondaryAnimation,
    transitionType: SharedAxisTransitionType.horizontal, child: child,
  ),
  child: KeyedSubtree(key: ValueKey(step), child: StepBody(step)),
)
```

Check once in RTL that "forward" slides toward the start edge (right-to-left for Arabic); if the
package does not flip it for your version, set `reverse: !goingBack` under RTL.

## Performance

### Budget

60 fps = 16.6 ms per frame, 120 fps = 8.3 ms. The UI thread (build + layout + paint) and the
raster thread (GPU) each get the full budget, but a long frame on either one drops the frame.
Impeller is the default renderer on iOS and Android; shader-compilation jank is mostly gone, so
remaining jank is almost always layout, paint complexity, or image decoding.

### Measure before fixing

1. `flutter run --profile` on the slowest device you support (a 3–4 year old mid-range Android,
   not the simulator). Debug mode is 5–10× slower and proves nothing.
2. `MaterialApp(showPerformanceOverlay: true)` or DevTools → Performance. Red bars = frames over
   budget; look at which thread.
3. DevTools → Performance → "Track widget builds" and the Frame chart: find the widget that
   rebuilds or repaints every tick.
4. `debugRepaintRainbowEnabled = true` (in `main`, debug only): anything flashing colors every
   frame is repainting; it should be wrapped in a `RepaintBoundary` or made static.
5. Flutter Inspector → "Highlight oversized images".

### UI-thread fixes (build/layout)

- `AnimatedBuilder(animation:, child:)` / `ListenableBuilder(child:)`: pass the static subtree as
  `child` so it is built once, not per frame.
- `const` constructors everywhere a subtree is static; extract `StatelessWidget` classes so
  `const` is possible.
- `BlocBuilder(buildWhen:)`, `BlocSelector`, `context.select` to avoid rebuilding a whole page for
  one field.
- Lists: `ListView.builder`/`SliverList` with stable `ValueKey`s; `itemExtent` or
  `prototypeItem` when rows are uniform (skips per-row layout); `cacheExtent` modestly larger for
  image-heavy feeds.
- Avoid `IntrinsicHeight`/`IntrinsicWidth` and nested unbounded `Column` in `ListView` rows; they
  force double layout.
- Heavy JSON (hundreds of KB) and image manipulation go to `compute()`/`Isolate.run`.
- Don't call `MediaQuery.of(context)` in deep leaves that rebuild often; use the specific
  `MediaQuery.sizeOf`/`paddingOf`/`viewInsetsOf` so only relevant changes rebuild.

### Raster-thread fixes (paint/GPU)

- Animate `Transform` and opacity (`FadeTransition`, `ScaleTransition`, `SlideTransition`), not
  size/padding/color of large containers. Transform animations are compositor-only.
- `RepaintBoundary` around: the animated widget itself, and around big static siblings (a map,
  a chart, an image grid) so the animation does not repaint them.
- `saveLayer` is the usual culprit for raster jank. Triggers: `Opacity` on a complex subtree,
  `BackdropFilter`, `ShaderMask`, `ColorFilter`, `Clip*` with anti-aliasing + shadows, and
  `Paint.blendMode`. Use `withValues(alpha:)` on colors instead of an `Opacity` widget; blur only
  small regions; clip with `Clip.hardEdge` where the edge is not visible.
- Shadows: `BoxShadow` with large blur on many list items is expensive. One shadow level per card,
  small blur radius, or a pre-rendered shadow image for heavy cases.
- Images: `Image(cacheWidth:, cacheHeight:)` ≈ display size × devicePixelRatio; never decode a
  4000 px photo for a 120 px thumbnail. `cached_network_image` with `memCacheWidth`. `precacheImage`
  for the hero of the next route during the current one.
- Text: avoid `TextStyle` with `shadows` on body text; `Text.rich` with hundreds of spans is slow
  to layout — paginate.

### Animation hygiene

- One `AnimationController` per interaction, disposed in `dispose()`. `TickerMode(enabled: false)`
  around off-screen tabs so their controllers stop ticking.
- `repeat()` animations (skeleton pulse, loaders) must stop when not visible and under reduced
  motion.
- Hero flights: identical aspect ratio at both ends; `Hero` around a `ClipRRect` + `Image`, not
  around a whole card with text.
- Never start an animation inside `build`; use `initState`, `didUpdateWidget`, or a
  `BlocListener`.
- Lottie: one on a screen, through `LottieMoment`, after `scripts/lottie_check.py` passes. Masks, effects
  and images are what make a file expensive, more than its size.

### Startup

- Keep `main()` fast: defer non-critical init (analytics, remote config) to after the first frame
  (`WidgetsBinding.instance.addPostFrameCallback`).
- Splash → first screen transition is a crossfade, not a full-screen animation; the user is
  waiting, not watching.
- Tree-shake icons (`--tree-shake-icons` is default for release; keep all `IconData` `const`).
- Check `flutter build apk --analyze-size` after adding assets; a 3D model or a few Lottie files
  can double the app.

### Checklist before shipping a screen

- [ ] Profiled on a low-end Android, no frames over budget in the main flow.
- [ ] No `Opacity`/`BackdropFilter`/`ShaderMask` over large or scrolling areas.
- [ ] Animated subtrees and heavy static siblings have `RepaintBoundary`s where measurement showed repaints.
- [ ] Images sized with `cacheWidth`/`cacheHeight`; no oversized-image warnings in the Inspector.
- [ ] All controllers disposed; `repeat()` loops stop when hidden or under reduced motion.
- [ ] Lists use builders with keys; uniform rows use `itemExtent`/`prototypeItem`.
