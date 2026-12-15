// The identity surface of a screen and a drawn scene, as a worked example in Flutter. The surface is ready to use
// with your colours. The motif and the scene are an invented ferry company's: keep the way they are built, and draw
// your own product's world (references/identity.md §4 and §5).
//
//   IdentityCard(
//     colors: ..., motif: const SwellMotif(), label: 'Next sailing', title: 'Thursday 7:40',
//     subtitle: 'From pier 2, boarding opens at 7:10', actionLabel: 'Open the boarding pass', onAction: ...,
//   )
//
// - An offer and a booking never look alike: give a booking its `statusLabel: 'Confirmed'`. It brings the badge with
//   the check, and the button turns quiet, because there is nothing left to decide.
// - Needs pressable.dart beside it. Text roles follow references/type-scale.md §6: displaySmall 24, bodyMedium 13,
//   labelLarge 14.
// - It is 150 to 170 high. If it needs more, it says more than one thing.
// - Icons on the surface need the dark icon colours in both modes, or their `free` lines disappear:
//   wrap them in DrawnIconTheme(colors: darkIcons).
// - The button is the only target. A card without an action is wrapped whole in the app's Pressable, or not at all.
// - An app that imports `package:material_ui/material_ui.dart` (Flutter 3.48+) changes the import below to it.
import 'dart:math' as math;

import 'package:flutter/material.dart';

import 'pressable.dart';

class IdentityColors {
  const IdentityColors({
    required this.surface,
    required this.ink,
    required this.quiet,
    required this.accent,
    required this.onAccent,
  });

  /// The brand's hue, dark and rich. White text on it reaches 7:1, and it stands out from a dark page and its cards
  /// by 1.5:1. If one colour can't do both, pass a brighter one in dark mode.
  final Color surface;
  final Color ink;
  final Color quiet;

  /// The second hue, at 4.5:1 on [surface]: the label and the button.
  final Color accent;
  final Color onAccent;
}

class IdentityCard extends StatelessWidget {
  const IdentityCard({
    required this.colors,
    required this.label,
    required this.title,
    this.subtitle,
    this.motif,
    this.statusLabel,
    this.actionLabel,
    this.onAction,
    this.radius = 20,
    super.key,
  });

  final IdentityColors colors;
  final String label;
  final String title;

  /// Why it matters now.
  final String? subtitle;

  /// Behind the text, on the side away from it. It steps aside when the text grows past 150%.
  final CustomPainter? motif;

  /// This is the person's own, and settled: "Confirmed". Null for an offer.
  final String? statusLabel;

  /// The action in its own words, not "More".
  final String? actionLabel;
  final VoidCallback? onAction;
  final double radius;

  @override
  Widget build(BuildContext context) {
    final texts = Theme.of(context).textTheme;
    final isSettled = statusLabel != null;
    final isLargeText = MediaQuery.textScalerOf(context).scale(10) >= 15;
    return Container(
      clipBehavior: Clip.antiAlias,
      decoration: BoxDecoration(color: colors.surface, borderRadius: BorderRadius.circular(radius)),
      child: Stack(
        children: [
          if (motif != null && !isLargeText)
            Positioned.fill(child: ExcludeSemantics(child: RepaintBoundary(child: CustomPaint(painter: motif)))),
          Padding(
            padding: const EdgeInsets.all(14),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                // One over the other when they don't fit side by side.
                Wrap(
                  alignment: WrapAlignment.spaceBetween,
                  crossAxisAlignment: WrapCrossAlignment.center,
                  spacing: 12,
                  children: [
                    Text(label, style: texts.bodyMedium?.copyWith(color: colors.accent)),
                    if (statusLabel case final statusLabel?) _Status(label: statusLabel, colors: colors),
                  ],
                ),
                Text(title, style: texts.displaySmall?.copyWith(color: colors.ink)),
                if (subtitle case final subtitle?)
                  Text(subtitle, style: texts.bodyMedium?.copyWith(color: colors.quiet)),
                if (actionLabel case final actionLabel?) ...[
                  const SizedBox(height: 10),
                  Align(
                    alignment: AlignmentDirectional.centerStart,
                    child: Pressable(
                      onTap: onAction,
                      radius: 12,
                      child: Container(
                        constraints: const BoxConstraints(minHeight: 44),
                        padding: const EdgeInsets.symmetric(horizontal: 18, vertical: 8),
                        decoration: BoxDecoration(
                          color: isSettled ? colors.ink.withValues(alpha: .14) : colors.accent,
                          borderRadius: BorderRadius.circular(12),
                        ),
                        child: Center(
                          widthFactor: 1,
                          heightFactor: 1,
                          child: Text(
                            actionLabel,
                            style: texts.labelLarge?.copyWith(color: isSettled ? colors.ink : colors.onAccent),
                          ),
                        ),
                      ),
                    ),
                  ),
                ],
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class _Status extends StatelessWidget {
  const _Status({required this.label, required this.colors});

  final String label;
  final IdentityColors colors;

  @override
  Widget build(BuildContext context) {
    final style = Theme.of(context).textTheme.bodyMedium?.copyWith(color: colors.surface, fontWeight: FontWeight.w500);
    return Container(
      padding: const EdgeInsetsDirectional.fromSTEB(6, 1, 10, 1),
      decoration: BoxDecoration(color: colors.ink, borderRadius: BorderRadius.circular(20)),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          Icon(Icons.check_rounded, size: 16, color: colors.surface),
          const SizedBox(width: 4),
          Flexible(child: Text(label, style: style)),
        ],
      ),
    );
  }
}

/// The ferry company's motif: the swell, lifting under one bright point, the ferry itself.
///
/// What makes it look drawn: many thin lines that follow one rule, a little irregularity from a fixed seed, fading
/// towards the text, cut by the edge, and a single point in the accent. Squint at your own version and name what you
/// see: radiating strokes turn into a feather or a palm leaf before you notice.
class SwellMotif extends CustomPainter {
  const SwellMotif({this.line = const Color(0xFF8FD3C8), this.point = const Color(0xFFFFC36B)});

  final Color line;
  final Color point;

  static const _gap = 10.5;

  @override
  void paint(Canvas canvas, Size size) {
    final ferry = Offset(size.width * .2, size.height * .5); // away from right-to-left text, and below the badge
    final random = math.Random(5);
    final stroke = Paint()
      ..style = PaintingStyle.stroke
      ..strokeWidth = 1.3;

    for (var y = ferry.dy; y < size.height + 30; y += _gap) {
      final depth = y - ferry.dy;
      final lift = 16 * math.exp(-depth / 34); // each line down feels the hull less
      final phase = depth * .07 + random.nextDouble() * .7;
      final strength = (.35 - depth / size.height * .15) * (.7 + random.nextDouble() * .3); // felt, not read
      final path = Path();
      for (double x = -4; x <= size.width * .62; x += 4) {
        final away = (x - ferry.dx) / 44;
        final height = y + 12 - lift * math.exp(-away * away) + math.sin(x * .052 + phase) * 3.2;
        x == -4 ? path.moveTo(x, height) : path.lineTo(x, height);
      }
      stroke.shader = LinearGradient(
        colors: [line.withValues(alpha: strength), line.withValues(alpha: strength * .7), line.withValues(alpha: 0)],
        stops: const [0, .45, 1],
      ).createShader(Rect.fromLTWH(0, 0, size.width * .6, size.height));
      canvas.drawPath(path, stroke);
    }
    canvas
      ..drawCircle(ferry - const Offset(0, 12), 3.2, Paint()..color = point)
      ..drawCircle(
        ferry - const Offset(0, 12),
        9,
        Paint()
          ..style = PaintingStyle.stroke
          ..strokeWidth = 1.3
          ..color = point.withValues(alpha: .55),
      );
  }

  @override
  bool shouldRepaint(SwellMotif old) => old.line != line || old.point != point;
}

/// A picture on a fixed canvas that fills any box: it covers it like a photo would, held at the bottom centre, so a
/// hero, a card and a thumbnail are the same drawing.
abstract class ScenePainter extends CustomPainter {
  const ScenePainter();

  static const width = 360.0;
  static const height = 225.0; // 16:10

  void paintScene(Canvas canvas);

  @override
  void paint(Canvas canvas, Size size) {
    final scale = math.max(size.width / width, size.height / height);
    canvas
      ..clipRect(Offset.zero & size)
      ..translate((size.width - width * scale) / 2, size.height - height * scale)
      ..scale(scale);
    paintScene(canvas);
  }
}

/// Early light over a harbour. Read it as a method:
/// 1. the sky, with the only gradient, because it is where the light comes from;
/// 2. three layers of land and water, each a step darker as it comes closer;
/// 3. one object in the accent, resting on its shadow;
/// 4. one small thing that tells the story: the ferry is leaving, so the rope is off the post and gulls are up.
class HarbourScene extends ScenePainter {
  const HarbourScene();

  static const _sky = [Color(0xFF2E6F78), Color(0xFF7FB7AE), Color(0xFFF6D9A8)];
  static const _far = Color(0xFF4C8A8C);
  static const _near = Color(0xFF2B6770);
  static const _water = Color(0xFF1F5560);
  static const _deep = Color(0xFF123C46);
  static const _shade = Color(0xFF0B2B33);
  static const _accent = Color(0xFFFFB454);
  static const _accentShade = Color(0xFFDE8A33);
  static const _paper = Color(0xFFFFF4E0);

  @override
  void paintScene(Canvas canvas) {
    const bounds = Rect.fromLTWH(0, 0, ScenePainter.width, 140);
    canvas
      ..drawRect(
        bounds,
        Paint()
          ..shader = const LinearGradient(
            begin: Alignment.topCenter,
            end: Alignment.bottomCenter,
            colors: _sky,
            stops: [0, .62, 1],
          ).createShader(bounds),
      )
      ..drawCircle(const Offset(262, 112), 24, _fill(_paper));

    _land(canvas, _far, 140, const [Offset(0, 96), Offset(70, 84), Offset(140, 104), Offset(220, 112), Offset(360, 100)]);
    _land(canvas, _near, 140, const [Offset(0, 112), Offset(60, 104), Offset(120, 124), Offset(190, 134), Offset(360, 136)]);
    _lighthouse(canvas, 48);

    canvas.drawRect(const Rect.fromLTWH(0, 134, 360, 91), _fill(_water));
    _glitter(canvas);
    canvas.drawPath(
      Path()
        ..moveTo(0, 190)
        ..quadraticBezierTo(90, 180, 180, 188)
        ..quadraticBezierTo(270, 196, 360, 186)
        ..lineTo(360, 225)
        ..lineTo(0, 225)
        ..close(),
      _fill(_deep),
    );

    _ferry(canvas, const Offset(196, 176));
    _pier(canvas);
    _gull(canvas, const Offset(150, 52), 9);
    _gull(canvas, const Offset(172, 64), 6);
  }

  static Paint _fill(Color color) => Paint()..color = color;

  static Paint _stroke(Color color, double width) => Paint()
    ..color = color
    ..style = PaintingStyle.stroke
    ..strokeCap = StrokeCap.round
    ..strokeWidth = width;

  /// A soft ridge through [tops], filled down to [floor].
  static void _land(Canvas canvas, Color color, double floor, List<Offset> tops) {
    final path = Path()..moveTo(tops.first.dx, tops.first.dy);
    for (var i = 1; i < tops.length; i++) {
      final middle = (tops[i - 1].dx + tops[i].dx) / 2;
      path.cubicTo(middle, tops[i - 1].dy, middle, tops[i].dy, tops[i].dx, tops[i].dy);
    }
    path
      ..lineTo(ScenePainter.width, floor)
      ..lineTo(0, floor)
      ..close();
    canvas.drawPath(path, _fill(color));
  }

  /// The sun on the water: short dashes that widen as they come closer.
  static void _glitter(Canvas canvas) {
    final random = math.Random(3);
    for (var i = 0; i < 9; i++) {
      final y = 139 + i * 5.2;
      final half = 5 + i * 2.4 + random.nextDouble() * 5;
      final x = 262 + (random.nextDouble() - .5) * 12;
      canvas.drawLine(
        Offset(x - half, y),
        Offset(x + half, y),
        _stroke(_paper.withValues(alpha: .62 - i * .055), 2),
      );
    }
  }

  static void _lighthouse(Canvas canvas, double x) {
    canvas
      ..drawPath(
        Path()
          ..moveTo(x - 7, 110)
          ..lineTo(x - 4.5, 66)
          ..lineTo(x + 4.5, 66)
          ..lineTo(x + 7, 110)
          ..close(),
        _fill(_paper),
      )
      ..drawRect(Rect.fromLTWH(x - 6, 82, 12, 8), _fill(_near))
      ..drawRRect(RRect.fromLTRBR(x - 4, 57, x + 4, 66, const Radius.circular(1.5)), _fill(_accent))
      ..drawPath(
        Path()
          ..moveTo(x - 6, 57)
          ..lineTo(x, 50)
          ..lineTo(x + 6, 57)
          ..close(),
        _fill(_shade),
      );
  }

  static void _ferry(Canvas canvas, Offset at) {
    RRect box(double left, double top, double right, double bottom, [double radius = 2]) =>
        RRect.fromLTRBR(left, top, right, bottom, Radius.circular(radius));
    canvas
      ..save()
      ..translate(at.dx, at.dy)
      ..drawOval(const Rect.fromLTWH(-74, -3, 152, 12), _fill(_shade.withValues(alpha: .45)))
      ..drawRRect(box(-40, -50, 33, -22, 4), _fill(_paper))
      ..drawRRect(box(-22, -66, 18, -48, 4), _fill(_paper))
      ..drawRRect(box(-4, -82, 9, -66), _fill(_accentShade))
      ..drawRect(const Rect.fromLTWH(-4, -78, 13, 4), _fill(_shade));
    for (double x = -33; x < 26; x += 12) {
      canvas.drawRRect(box(x, -43, x + 7, -35), _fill(_near));
    }
    canvas
      ..drawRRect(box(-17, -61, 13, -54), _fill(_near))
      ..drawPath(
        Path()
          ..moveTo(-66, -24)
          ..lineTo(70, -24)
          ..quadraticBezierTo(64, -2, 46, 3)
          ..lineTo(-50, 3)
          ..quadraticBezierTo(-62, -6, -66, -24)
          ..close(),
        _fill(_accent),
      )
      ..drawPath(
        Path()
          ..moveTo(-60, -9)
          ..quadraticBezierTo(0, -5, 63, -9)
          ..quadraticBezierTo(56, 0, 46, 3)
          ..lineTo(-50, 3)
          ..quadraticBezierTo(-57, -1, -60, -9)
          ..close(),
        _fill(_accentShade),
      )
      ..drawLine(const Offset(-84, 5), const Offset(-58, 5), _stroke(_paper.withValues(alpha: .7), 2))
      ..drawLine(const Offset(-96, 10), const Offset(-64, 10), _stroke(_paper.withValues(alpha: .4), 2))
      ..restore();
  }

  static void _pier(Canvas canvas) {
    canvas.drawRect(const Rect.fromLTWH(0, 196, 92, 7), _fill(_shade));
    for (final x in const [14.0, 48.0, 82.0]) {
      canvas.drawRRect(RRect.fromLTRBR(x - 3, 184, x + 3, 225, const Radius.circular(2)), _fill(_shade));
    }
    canvas.drawPath(
      Path()
        ..moveTo(82, 188)
        ..quadraticBezierTo(94, 192, 90, 202)
        ..quadraticBezierTo(88, 210, 95, 214),
      _stroke(_paper.withValues(alpha: .8), 1.6),
    );
  }

  static void _gull(Canvas canvas, Offset at, double wing) => canvas.drawPath(
        Path()
          ..moveTo(at.dx - wing, at.dy - wing * .3)
          ..quadraticBezierTo(at.dx - wing * .4, at.dy - wing * .6, at.dx, at.dy)
          ..quadraticBezierTo(at.dx + wing * .4, at.dy - wing * .6, at.dx + wing, at.dy - wing * .3),
        _stroke(_paper, 1.8),
      );

  @override
  bool shouldRepaint(HarbourScene old) => false;
}
