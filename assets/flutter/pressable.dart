// The app's one press: shrinks under the finger, springs back, works from a keyboard and a screen reader.
//
//   Pressable(onTap: open, child: card)                                     a button made of anything
//   Pressable(onTap: back, label: 'Back', child: icon)                      an icon alone needs its name
//   Pressable(onTap: pick, isSelected: true, isChoice: true, child: tile)   one of several
//
// - An app that imports `package:material_ui/material_ui.dart` (Flutter 3.48+) changes the import below to it.
// - A row or card that holds its own buttons is not wrapped in one Pressable: each target is its own.
import 'dart:async';

import 'package:flutter/material.dart';
import 'package:flutter/physics.dart';

class Pressable extends StatefulWidget {
  const Pressable({
    required this.child,
    required this.onTap,
    this.label,
    this.isSelected,
    this.isChoice = false,
    this.haptic,
    this.radius = 14,
    this.scale = .97,
    super.key,
  });

  final Widget child;

  /// Null: disabled, and announced as disabled.
  final VoidCallback? onTap;

  /// Replaces what a screen reader would gather from [child].
  final String? label;
  final bool? isSelected;

  /// One of a group where only one can be chosen, announced as a radio button.
  final bool isChoice;

  /// From the app's feedback service. Most taps need none.
  final Future<void> Function()? haptic;

  /// Of the focus ring: the radius of [child].
  final double radius;
  final double scale;

  @override
  State<Pressable> createState() => _PressableState();
}

class _PressableState extends State<Pressable> with SingleTickerProviderStateMixin {
  /// A quick tap must still be seen.
  static const _minimumHold = Duration(milliseconds: 110);
  static final _spring = SpringDescription.withDampingRatio(mass: 1, stiffness: 400, ratio: .9);

  /// Unbounded, so the spring may pass 1 a little on its way back.
  late final _controller = AnimationController.unbounded(vsync: this, value: 1);
  Stopwatch? _pressed;
  Timer? _release;
  bool _isFocused = false;

  void _to(double target) =>
      unawaited(_controller.animateWith(SpringSimulation(_spring, _controller.value, target, 0)));

  void _down() {
    if (MediaQuery.disableAnimationsOf(context)) return;
    _release?.cancel();
    _pressed = Stopwatch()..start();
    _to(widget.scale);
  }

  void _up() {
    final held = _pressed?.elapsed;
    if (held == null) return;
    _pressed = null;
    _release = Timer(held < _minimumHold ? _minimumHold - held : Duration.zero, () => _to(1));
  }

  void _activate() {
    if (widget.haptic case final haptic?) unawaited(haptic());
    widget.onTap?.call();
  }

  @override
  void dispose() {
    _release?.cancel();
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final isEnabled = widget.onTap != null;
    final label = widget.label;
    return MergeSemantics(
      child: Semantics(
        button: !widget.isChoice,
        enabled: isEnabled,
        selected: widget.isChoice ? null : widget.isSelected,
        checked: widget.isChoice ? widget.isSelected ?? false : null,
        inMutuallyExclusiveGroup: widget.isChoice ? true : null,
        label: label,
        child: FocusableActionDetector(
          enabled: isEnabled,
          mouseCursor: isEnabled ? SystemMouseCursors.click : MouseCursor.defer,
          onShowFocusHighlight: (isVisible) => setState(() => _isFocused = isVisible),
          actions: {ActivateIntent: CallbackAction<ActivateIntent>(onInvoke: (_) => _activate())},
          // Outside the scale: the touch area never shrinks.
          child: GestureDetector(
            behavior: HitTestBehavior.opaque,
            onTapDown: isEnabled ? (_) => _down() : null,
            onTapCancel: isEnabled ? _up : null,
            onTapUp: isEnabled ? (_) => _up() : null,
            onTap: isEnabled ? _activate : null,
            child: ScaleTransition(
              scale: _controller,
              child: DecoratedBox(
                position: DecorationPosition.foreground,
                decoration: BoxDecoration(
                  borderRadius: BorderRadius.circular(widget.radius),
                  border: _isFocused ? Border.all(color: Theme.of(context).colorScheme.primary, width: 3) : null,
                ),
                child: label == null ? widget.child : ExcludeSemantics(child: widget.child),
              ),
            ),
          ),
        ),
      ),
    );
  }
}
