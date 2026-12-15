// Validation that people can see, feel and reach: red border + message on every invalid widget,
// then scroll to the first one, focus it, and shake it or pulse a red ring around it.
//
// Copy into the project's shared components and map the colours to its theme. No packages needed.
// The error text comes from the logic layer; this file only shows it.
//
// - An app that imports `package:material_ui/material_ui.dart` (Flutter 3.48+) changes the import below to it.
// - While there is an error, make the child's own focus border transparent, or two outlines show at once.
// - Pass the [AttentionField.focusNode] of a typed field: its red line sits on its edge. Without one the child is taken
//   for a group of cards, and the line runs 5 outside them.
// - A strip that scrolls to the screen's edge: wrap it in a ClipRRect while it has an error, so the red line closes
//   around what is visible instead of being crossed by the next card.
import 'dart:async';
import 'dart:math' as math;

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';

/// How a rejected widget asks for attention.
enum AttentionSignal {
  /// Text-like fields: the widget shakes sideways once.
  shake,

  /// Widgets that cannot shake well (checkbox, choice group, upload box, map): a red ring beats
  /// three times, then leaves the red border.
  pulse,
}

/// Finds the first invalid [AttentionField] on screen and brings the user to it.
class FieldAttentionController {
  FieldAttentionController({this.haptic = HapticFeedback.lightImpact});

  /// Once per submit, as the first widget asks for attention. Pass the app's own feedback service here.
  final Future<void> Function() haptic;

  final _fields = <_AttentionFieldState>{};

  /// Call after the new errors have been handed to the widgets (a frame is awaited here, so calling
  /// it right after `setState` or `emit` is fine). Returns true when nothing was invalid.
  Future<bool> revealFirstError() async {
    await WidgetsBinding.instance.endOfFrame;
    final invalid = _fields.where((field) => field.mounted && field.widget.error != null).toList()
      ..sort((a, b) => a._compareReadingOrder(b));
    if (invalid.isEmpty) return true;
    await invalid.first._reveal();
    return false;
  }
}

class AttentionField extends StatefulWidget {
  const AttentionField({
    required this.controller,
    required this.child,
    this.label,
    this.error,
    this.isRequired = false,
    this.requiredText = 'required',
    this.showRequiredText = false,
    this.isAnswered = false,
    this.isQuestion = false,
    this.signal = AttentionSignal.shake,
    this.focusNode,
    this.borderRadius = 14,
    this.outset,
    this.help,
    super.key,
  });

  final FieldAttentionController controller;

  /// The label above the widget. Null when the widget carries its own words, as a checkbox does; it then
  /// shows its own required mark.
  final String? label;

  /// Null while valid. The sentence that tells the user how to fix it, from the logic layer.
  final String? error;

  /// Adds the red asterisk, or [requiredText] when [showRequiredText] is true.
  final bool isRequired;

  /// Localised word for "required". Always read by the screen reader, in either form.
  final String requiredText;
  final bool showRequiredText;

  /// True once the answer is acceptable: the visible mark leaves, the spoken one stays.
  final bool isAnswered;

  /// A question that heads its part of the form ("Which night?"), 16 medium. False: a plain field label, 13 quiet.
  final bool isQuestion;
  final AttentionSignal signal;

  /// The focus node of the field inside [child]. Focused when this is the first invalid one.
  final FocusNode? focusNode;
  final double borderRadius;

  /// How far outside [child] the red border runs. Null: 0 with a [focusNode], 5 without.
  final double? outset;

  /// A quiet line under the widget. The error takes its place, so nothing below jumps.
  final String? help;
  final Widget child;

  @override
  State<AttentionField> createState() => _AttentionFieldState();
}

class _AttentionFieldState extends State<AttentionField> with SingleTickerProviderStateMixin {
  static const _shakeDuration = Duration(milliseconds: 350);
  static const _pulseDuration = Duration(milliseconds: 1800); // three calm beats, under 3 per second
  static const _scrollDuration = Duration(milliseconds: 300);

  late final _signal = AnimationController(vsync: this);
  bool _announce = false;

  @override
  void initState() {
    super.initState();
    widget.controller._fields.add(this);
  }

  @override
  void didUpdateWidget(AttentionField old) {
    super.didUpdateWidget(old);
    if (old.controller != widget.controller) {
      old.controller._fields.remove(this);
      widget.controller._fields.add(this);
    }
    if (widget.error == null) {
      _signal.reset(); // fixed: the red leaves at once
      _announce = false;
    }
  }

  @override
  void dispose() {
    widget.controller._fields.remove(this);
    _signal.dispose();
    super.dispose();
  }

  int _compareReadingOrder(_AttentionFieldState other) {
    final a = (context.findRenderObject()! as RenderBox).localToGlobal(Offset.zero);
    final b = (other.context.findRenderObject()! as RenderBox).localToGlobal(Offset.zero);
    if (a.dy != b.dy) return a.dy.compareTo(b.dy);
    final isRtl = Directionality.of(context) == TextDirection.rtl;
    return isRtl ? b.dx.compareTo(a.dx) : a.dx.compareTo(b.dx);
  }

  Future<void> _reveal() async {
    final reduceMotion = MediaQuery.disableAnimationsOf(context);
    final focusNode = widget.focusNode;
    if (focusNode == null) FocusManager.instance.primaryFocus?.unfocus(); // closes a stale keyboard

    // A third of the way down: clear of the top bar, and above the keyboard that may open.
    await Scrollable.ensureVisible(
      context,
      alignment: 0.3,
      duration: reduceMotion ? Duration.zero : _scrollDuration,
      curve: Curves.easeOutCubic,
    );
    if (!mounted || widget.error == null) return;

    focusNode?.requestFocus();
    setState(() => _announce = true);
    unawaited(widget.controller.haptic()); // once per submit, never per field
    if (reduceMotion) return; // the border, the message and the focus carry it

    _signal.duration = widget.signal == AttentionSignal.shake ? _shakeDuration : _pulseDuration;
    unawaited(_signal.forward(from: 0));
  }

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final error = widget.error;
    final red = theme.colorScheme.error;
    final outset = widget.outset ?? (widget.focusNode == null ? 5.0 : 0.0);
    final textScaler = MediaQuery.textScalerOf(context);
    final errorStyle = (theme.textTheme.bodyMedium ?? const TextStyle()).copyWith(color: red);
    final radius = widget.borderRadius + outset;

    // The label and the error belong to the widget itself for a screen reader, so both are heard when it gets
    // focus. A text field takes them on its own node; a group of choices becomes a named group.
    final isGroup = widget.label != null && widget.focusNode == null;
    final child = Semantics(
      container: isGroup,
      explicitChildNodes: isGroup,
      label: _spokenLabel,
      hint: error,
      child: widget.child,
    );

    final bordered = Stack(
      clipBehavior: Clip.none,
      fit: StackFit.passthrough,
      children: [
        child,
        if (error != null)
          Positioned.fill(
            left: -outset,
            top: -outset,
            right: -outset,
            bottom: -outset,
            child: IgnorePointer(
              child: DecoratedBox(
                decoration: BoxDecoration(
                  borderRadius: BorderRadius.circular(radius),
                  border: Border.all(color: red, width: 2),
                ),
              ),
            ),
          ),
      ],
    );

    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      mainAxisSize: MainAxisSize.min,
      children: [
        if (widget.label case final label?) ...[
          ExcludeSemantics(child: _Label(label: label, field: widget, red: red)),
          SizedBox(height: math.max(8, outset + 4)),
        ],
        AnimatedBuilder(
          animation: _signal,
          child: bordered,
          builder: (context, child) => switch (widget.signal) {
            AttentionSignal.shake => Transform.translate(
                offset: Offset(_shakeOffset(_signal.value), 0),
                child: child,
              ),
            AttentionSignal.pulse => CustomPaint(
                painter: _PulseRing(progress: _signal.value, color: red, radius: radius, outset: outset),
                child: child,
              ),
          },
        ),
        if (error != null)
          Semantics(
            liveRegion: _announce,
            child: Padding(
              padding: EdgeInsetsDirectional.only(top: 6 + outset),
              child: Row(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  // Beside the first line, whatever the size of the text.
                  ExcludeSemantics(
                    child: SizedBox(
                      height: textScaler.scale((errorStyle.fontSize ?? 13) * (errorStyle.height ?? 1.4)),
                      child: Icon(Icons.error_outline, size: textScaler.scale(16), color: red),
                    ),
                  ),
                  const SizedBox(width: 6),
                  Expanded(
                    child: Text(error, style: errorStyle),
                  ),
                ],
              ),
            ),
          )
        else if (widget.help case final help?)
          Padding(
            padding: const EdgeInsetsDirectional.only(top: 6),
            child: Text(
              help,
              style: theme.textTheme.bodyMedium?.copyWith(color: theme.colorScheme.onSurfaceVariant),
            ),
          ),
      ],
    );
  }

  /// "Mobile number, required" instead of "Mobile number asterisk". A new line is a pause in every language,
  /// where a comma would have to be the right one.
  String? get _spokenLabel {
    final label = widget.label;
    return label != null && widget.isRequired ? '$label\n${widget.requiredText}' : label;
  }

  /// Three oscillations of 7 px that fade out.
  static double _shakeOffset(double t) => math.sin(t * math.pi * 6) * 7 * (1 - t);
}

class _Label extends StatelessWidget {
  const _Label({required this.label, required this.field, required this.red});

  final String label;
  final AttentionField field;
  final Color red;

  @override
  Widget build(BuildContext context) {
    final textTheme = Theme.of(context).textTheme;
    final quiet = Theme.of(context).colorScheme.onSurfaceVariant;
    final mark = field.showRequiredText ? '  ${field.requiredText}' : ' *';
    return Text.rich(
      TextSpan(
        text: label,
        children: [
          if (field.isRequired && !field.isAnswered)
            TextSpan(
              text: mark,
              style: field.showRequiredText
                  ? textTheme.labelMedium?.copyWith(color: red)
                  : TextStyle(color: red),
            ),
        ],
      ),
      style: field.isQuestion ? textTheme.titleMedium : textTheme.bodyMedium?.copyWith(color: quiet),
    );
  }
}

/// A ring that leaves the widget's edge and fades, three times. Painted, so nothing moves in layout.
class _PulseRing extends CustomPainter {
  const _PulseRing({
    required this.progress,
    required this.color,
    required this.radius,
    required this.outset,
  });

  static const _beats = 3;
  static const _reach = 8.0;

  final double progress;
  final Color color;
  final double radius;
  final double outset;

  @override
  void paint(Canvas canvas, Size size) {
    if (progress == 0 || progress == 1) return;
    final beat = (progress * _beats) % 1;
    final grow = Curves.easeOutCubic.transform(beat) * _reach;
    canvas.drawRRect(
      RRect.fromRectAndRadius((Offset.zero & size).inflate(outset + grow), Radius.circular(radius + grow)),
      Paint()
        ..style = PaintingStyle.stroke
        ..strokeWidth = 3
        ..color = color.withValues(alpha: 0.6 * (1 - beat)),
    );
  }

  @override
  bool shouldRepaint(_PulseRing old) =>
      old.progress != progress || old.color != color || old.radius != radius;
}
