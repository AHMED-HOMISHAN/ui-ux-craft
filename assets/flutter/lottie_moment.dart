// Plays a small Lottie at one of the product's few important moments, without costing the rest of the app.
// Needs the `lottie` package. Make the files with scripts/make_lottie.py, check any other with lottie_check.py.
//
//   LottieMoment('assets/lottie/success', isDark: isDark, onPeak: AppFeedback.succeeded)
//   LottieMoment('assets/lottie/empty', isDark: isDark, rounds: 3)
//   LottieMoment('assets/lottie/waiting', isDark: isDark, rounds: null)      until the wait is over
//
// - The space is reserved from the first frame, so nothing below it moves when the file arrives.
// - [still] shows until then, and stays if the file is missing.
// - It stops by itself: after its rounds, on a covered route, and with reduced motion (one still frame).
// - Never in a list row, a button or a tab. One on a screen.
import 'package:flutter/widgets.dart';
import 'package:lottie/lottie.dart';

class LottieMoment extends StatefulWidget {
  const LottieMoment(
    this.name, {
    required this.isDark,
    this.size = 112,
    this.rounds = 1,
    this.peak = .33,
    this.onPeak,
    this.still,
    super.key,
  });

  /// Path without its ending: `_light.json` or `_dark.json` is added.
  final String name;
  final bool isDark;
  final double size;

  /// How many times it plays. Null repeats until the widget leaves.
  final int? rounds;

  /// The share of the length, 0 to 1, at which [onPeak] runs: where the picture lands, so a haptic lands with it.
  final double peak;
  final VoidCallback? onPeak;

  /// The still drawing, from the icon family.
  final Widget? still;

  /// Call while the user is busy with the step before, so the moment starts on its first frame.
  static Future<void> prepare(String name, {required bool isDark}) =>
      AssetLottie(_path(name, isDark)).load();

  static String _path(String name, bool isDark) => '${name}_${isDark ? 'dark' : 'light'}.json';

  @override
  State<LottieMoment> createState() => _LottieMomentState();
}

class _LottieMomentState extends State<LottieMoment> with SingleTickerProviderStateMixin {
  /// Where a loop says the most: the cross of "offline" is on screen there.
  static const _stillOfLoop = .6;

  late final _controller = AnimationController(vsync: this)
    ..addListener(_watchPeak)
    ..addStatusListener(_countRounds);
  int _played = 0;
  bool _hasPeaked = false;

  double get _restingFrame => widget.rounds == 1 ? 1 : _stillOfLoop;

  void _start(LottieComposition composition) {
    if (_controller.duration != null) return; // the other theme's file: keep the place
    _controller.duration = composition.duration;
    if (MediaQuery.disableAnimationsOf(context)) {
      _controller.value = _restingFrame;
    } else {
      _controller.forward();
    }
  }

  void _watchPeak() {
    if (_hasPeaked || _controller.value < widget.peak) return;
    _hasPeaked = true;
    widget.onPeak?.call();
  }

  void _countRounds(AnimationStatus status) {
    if (status != AnimationStatus.completed || MediaQuery.disableAnimationsOf(context)) return;
    _played++;
    final rounds = widget.rounds;
    if (rounds == null || _played < rounds) _controller.forward(from: 0);
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final still = Center(child: widget.still);
    return ExcludeSemantics(
      child: RepaintBoundary(
        child: SizedBox.square(
          dimension: widget.size,
          child: Lottie.asset(
            LottieMoment._path(widget.name, widget.isDark),
            controller: _controller,
            onLoaded: _start,
            frameBuilder: (context, child, composition) => composition == null ? still : child,
            errorBuilder: (context, error, stackTrace) => still,
          ),
        ),
      ),
    );
  }
}
