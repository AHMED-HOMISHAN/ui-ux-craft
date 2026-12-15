// A drawn icon family for Flutter: the same drawings as assets/web/drawn-icons.js, and the same part strings,
// so a drawing made once serves both. Copy into the shared components and replace the colours.
//
//   DrawnIconTheme(colors: ..., child: app)            once, above the app, per mode
//   const DrawnIcon('bell')                            filled: selected tab, rows, shortcuts
//   const DrawnIcon('bell', outline: true)             the same bell, empty and without its face
//   const DrawnIcon('bell', face: false)               soft but not playful: a bank, a clinic, a field tool
//
// Parts, on a 40-unit grid, drawn in order:
//   b x y w h radius fill        box            d x y radius fill        disc
//   p path | fill                closed shape   l path | width | colour  line, no fill
//   o x y radius colour          dot, no ink    g path | colour          shape, no ink
//   f x y scale                  face (filled state only)                y / n   the yes and no badges
// Fills: a brand pastel, b warm accent, c lightest brand wash, e counter hue, n paper, x soft danger.
// `free` is for a line with nothing behind it: see [DrawnIconColors.free]. Paths use absolute M L C Q Z.
import 'package:flutter/widgets.dart';

const drawings = <String, List<String>>{
  'home': ['b 8 17 24 19 5 c', 'b 15.8 25 8.4 11 3.4 b', 'p M18 5.2Q20 3.4 22 5.2L36 17.6Q38 20.2 34.6 20.2L5.4 20.2Q2 20.2 4 17.6Z|a'],
  'search': ['l M26.5 26.5L34.5 34.5|5|free', 'd 17 17 12 c', 'l M11 15.5Q12 11.6 15.8 10.8|2.4|n'],
  'bell': ['d 20 32 4.6 a', 'l M20 4L20 8|3.6|free', 'p M9 18C9 3.2 31 3.2 31 18C31 24.6 36 24.4 36 28.4C36 32.6 4 32.6 4 28.4C4 24.4 9 24.6 9 18Z|b', 'f 20 19.6 1.2'],
  'person': ['b 5 21 30 15.5 7.8 a', 'd 20 14 10.2 n', 'f 20 14 1.2'],
  'people': ['b 20 20 17.5 13.5 6.6 e', 'd 28.6 13.6 6.2 b', 'b 2.8 21 24.6 15.4 7.7 a', 'd 15 13.8 8.6 n', 'f 15 13.8 .95'],
  'support': ['d 20 18.6 12.4 n', 'f 20 18.8 1.3', 'l M4.6 20C4.6 -1.4 35.4 -1.4 35.4 20||free', 'l M34.6 25Q34.4 34.4 23 34.4||free', 'b 2 16 7 11.6 3.2 a', 'b 31 16 7 11.6 3.2 a', 'b 17 31.6 8.4 5.4 2.7 b'],
  'chat': ['p M11 5.5L29 5.5Q36.5 5.5 36.5 13L36.5 21.5Q36.5 29 29 29L19.5 29L12 35.4Q10 36.8 10 34.3L10 29Q3.5 28 3.5 21.5L3.5 13Q3.5 5.5 11 5.5Z|c', 'o 12.6 17.4 2.2 ink', 'o 20 17.4 2.2 ink', 'o 27.4 17.4 2.2 ink'],
  'mail': ['b 3.5 7.5 33 25 5.6 n', 'l M5 11.6L16.8 21.2Q20 23.6 23.2 21.2L35 11.6'],
  'invitationYes': ['b 2.5 6.5 32 24 5.4 n', 'l M4 10.6L15.4 19.6Q18.5 22 21.6 19.6L33 10.6', 'y'],
  'invitationNo': ['b 2.5 6.5 32 24 5.4 n', 'l M4 10.6L15.4 19.6Q18.5 22 21.6 19.6L33 10.6', 'n'],
  'calendar': ['l M13 4L13 9||free', 'l M27 4L27 9||free', 'b 4.5 7.5 31 29 6.4 n', 'p M4.5 17L4.5 14Q4.5 7.5 11 7.5L29 7.5Q35.5 7.5 35.5 14L35.5 17Z|a', 'l M13 7.5L13 10.5', 'l M27 7.5L27 10.5', 'o 12.5 23.6 2 ink', 'o 20 23.6 2 ink', 'o 12.5 30 2 ink', 'd 26 27.4 4.2 b'],
  'calendarYes': ['l M13 4L13 9||free', 'l M27 4L27 9||free', 'b 4.5 7.5 31 29 6.4 n', 'p M4.5 17L4.5 14Q4.5 7.5 11 7.5L29 7.5Q35.5 7.5 35.5 14L35.5 17Z|a', 'l M13 7.5L13 10.5', 'l M27 7.5L27 10.5', 'o 12.5 23.6 2 ink', 'o 12.5 30 2 ink', 'o 19 23.6 2 ink', 'y'],
  'calendarNo': ['l M13 4L13 9||free', 'l M27 4L27 9||free', 'b 4.5 7.5 31 29 6.4 n', 'p M4.5 17L4.5 14Q4.5 7.5 11 7.5L29 7.5Q35.5 7.5 35.5 14L35.5 17Z|a', 'l M13 7.5L13 10.5', 'l M27 7.5L27 10.5', 'o 12.5 23.6 2 ink', 'o 12.5 30 2 ink', 'o 19 23.6 2 ink', 'n'],
  'ticket': ['p M8 8.5L32 8.5Q36.5 8.5 36.5 13L36.5 15.8C32.2 15.8 32.2 24.2 36.5 24.2L36.5 27Q36.5 31.5 32 31.5L8 31.5Q3.5 31.5 3.5 27L3.5 24.2C7.8 24.2 7.8 15.8 3.5 15.8L3.5 13Q3.5 8.5 8 8.5Z|b', 'l M26 13.4L26 14.6|2.4', 'l M26 19.4L26 20.6|2.4', 'l M26 25.4L26 26.6|2.4', 'g M16 13.4Q16.9 19.1 22.2 20Q16.9 20.9 16 26.6Q15.1 20.9 9.8 20Q15.1 19.1 16 13.4Z|ink'],
  'ticketNo': ['p M8 8.5L32 8.5Q36.5 8.5 36.5 13L36.5 15.8C32.2 15.8 32.2 24.2 36.5 24.2L36.5 27Q36.5 31.5 32 31.5L8 31.5Q3.5 31.5 3.5 27L3.5 24.2C7.8 24.2 7.8 15.8 3.5 15.8L3.5 13Q3.5 8.5 8 8.5Z|c', 'l M26 13.4L26 14.6|2.4', 'g M16 13.4Q16.9 19.1 22.2 20Q16.9 20.9 16 26.6Q15.1 20.9 9.8 20Q15.1 19.1 16 13.4Z|ink', 'd 30.6 29.4 7.8 b', 'l M28 26.8L33.2 32|2.4', 'l M33.2 26.8L28 32|2.4'],
  'pin': ['p M20 37.2C11.6 28.4 6.4 22.6 6.4 15.6C6.4 8 12.4 3 20 3C27.6 3 33.6 8 33.6 15.6C33.6 22.6 28.4 28.4 20 37.2Z|a', 'd 20 15.4 5.6 n'],
  'heart': ['p M20 35C8 27 3.6 21.4 3.6 14.9C3.6 9 7.8 5.4 12.4 5.4C15.9 5.4 18.6 7.3 20 10.2C21.4 7.3 24.1 5.4 27.6 5.4C32.2 5.4 36.4 9 36.4 14.9C36.4 21.4 32 27 20 35Z|x', 'l M9.6 14.2Q10.2 11.2 13 10.8|2.4|n'],
  'star': ['p M18 5.8Q20 2.4 22 5.8L25.8 13.4L34 14.6Q37.6 15.4 35.2 18.2L29 24.1L30.5 32.6Q30.8 36.2 27.4 34.8L20 30.9L12.6 34.8Q9.2 36.2 9.5 32.6L11 24.1L4.8 18.2Q2.4 15.4 6 14.6L14.2 13.4Z|b', 'f 20 20.4 1'],
  'bag': ['l M13.6 14L13.6 10.6C13.6 1.8 26.4 1.8 26.4 10.6L26.4 14||free', 'p M9.4 12L30.6 12Q33.2 12 33.5 14.6L35.5 31.6Q36 36.4 31.4 36.4L8.6 36.4Q4 36.4 4.5 31.6L6.5 14.6Q6.8 12 9.4 12Z|a', 'f 20 24.4 1.15'],
  'box': ['b 4.5 7.5 31 29 5.6 b', 'p M15.5 7.5L24.5 7.5L24.5 18L20 15.4L15.5 18Z|n', 'l M10 30.4L15.4 30.4|2.8'],
  'gift': ['l M20 10.4C9.6 11.6 8.4 3 14.2 3C17.8 3 19.4 7 20 10.4C20.6 7 22.2 3 25.8 3C31.6 3 30.4 11.6 20 10.4||free', 'b 6 17 28 19.4 5 a', 'b 16.4 17 7.2 19.4 .6 n', 'b 3.4 10.6 33.2 8.4 3.6 b'],
  'wallet': ['b 7.5 5 22 15 4 c', 'b 3.5 11.5 33 24.5 6.6 a', 'b 24.5 19 14 10 5 b', 'o 30.6 24 1.9 ink'],
  'truck': ['b 2.4 8.5 22.4 21 4.8 a', 'p M24.8 14.6L30.4 14.6Q32.8 14.6 34 16.4L36.8 20.6Q37.8 22 37.8 23.8L37.8 26Q37.8 29.5 34.3 29.5L24.8 29.5Z|b', 'd 11 30.4 4.7 n', 'd 30 30.4 4.7 n'],
  'bus': ['l M11 33L11 35.4|4.4|free', 'l M29 33L29 35.4|4.4|free', 'b 4 4.6 32 28 7 a', 'b 8.6 10 22.8 10.4 3.4 n', 'l M20 10L20 20.4', 'o 11.2 26.4 2.1 ink', 'o 28.8 26.4 2.1 ink', 'l M17 26.4L23 26.4'],
  'settings': ['l M4.5 12.5L35.5 12.5|3.2|free', 'd 14 12.5 5.6 b', 'l M4.5 27.5L35.5 27.5|3.2|free', 'd 26 27.5 5.6 a'],
  'sun': ['l M20 3L20 6||free', 'l M20 34L20 37||free', 'l M3 20L6 20||free', 'l M34 20L37 20||free', 'l M8 8L10.1 10.1||free', 'l M29.9 29.9L32 32||free', 'l M8 32L10.1 29.9||free', 'l M29.9 10.1L32 8||free', 'd 20 20 9 b', 'f 20 20 1'],
  'device': ['b 10 3 20 34 5.4 a', 'b 14 8.4 12 19.6 1.6 n', 'l M18.4 32.4L21.6 32.4|2.4'],
  'signOut': ['p M23 4.5L11 4.5Q6 4.5 6 9.5L6 30.5Q6 35.5 11 35.5L23 35.5L23 4.5Z|c', 'o 18 20 1.9 ink', 'l M27 20L37 20||free', 'l M32.4 14.8L37.4 20L32.4 25.2||free'],
  // Serious things keep a plain, familiar shape: no face, no joke.
  'lock': ['b 10.8 3.2 18.4 25 9.2 c', 'b 15.2 7.8 9.6 18 4.8 n', 'b 5.8 15.4 28.4 21 5.8 b', 'o 20 24.2 3 ink', 'l M20 24.6L20 29.6|3.2'],
  'shieldYes': ['p M20 3Q27.6 7.4 35 7.8C36 24 31 32.4 20 37.2C9 32.4 4 24 5 7.8Q12.4 7.4 20 3Z|a', 'l M13 19.6L18 24.4L27.2 14.4|3.4'],
  'shieldNo': ['p M20 3Q27.6 7.4 35 7.8C36 24 31 32.4 20 37.2C9 32.4 4 24 5 7.8Q12.4 7.4 20 3Z|x', 'l M14.8 14.4L25.2 24.8|3.4', 'l M25.2 14.4L14.8 24.8|3.4'],
  // From one product's own world. Every product draws its own five or six.
  'tent': ['l M20 3L20 8||free', 'p M18 7.4Q20 4.6 22 7.4L36.8 31Q38.6 35.4 34.2 35.4L5.8 35.4Q1.4 35.4 3.2 31Z|b', 'p M20 18.4L27.4 35.4L12.6 35.4Z|n'],
  'mountain': ['p M17 34L27.2 17.4Q29.2 14.6 31.2 17.4L37.6 28.6Q39.4 34 34.4 34Z|e', 'p M6.8 34Q1.2 34 3.8 28.8L13.6 11Q16 7.4 18.4 11L28.6 28.8Q31.2 34 25.6 34Z|a', 'p M10.4 16.8L13.6 11Q16 7.4 18.4 11L21.7 16.8L18.8 19.6L16 17L13.2 19.6Z|n', 'g M31 2.8Q31.8 7 35.6 7.8Q31.8 8.6 31 12.8Q30.2 8.6 26.4 7.8Q30.2 7 31 2.8Z|b'],
  'moon': ['p M23.4 4C12.6 4.4 4.6 12 4.6 21.6C4.6 30.4 11.8 36.6 20.4 36.6C27.2 36.6 32.6 33 35.2 27.6C23.6 30.4 15.6 17.6 23.4 4Z|b', 'f 13.8 22.4 .95', 'g M31 7Q31.9 11.8 36.2 12.8Q31.9 13.8 31 18.6Q30.1 13.8 25.8 12.8Q30.1 11.8 31 7Z|a'],
};

@immutable
class DrawnIconColors {
  const DrawnIconColors({
    required this.ink,
    required this.free,
    required this.brand,
    required this.accent,
    required this.wash,
    required this.counter,
    required this.paper,
    required this.danger,
    required this.quiet,
    required this.surface,
  });

  /// The outline and the face: the darkest shade of the brand, in both modes.
  final Color ink;

  /// Lines with nothing behind them: [ink] in light mode, [brand] in dark mode, where ink would disappear.
  final Color free;
  final Color brand;
  final Color accent;
  final Color wash;
  final Color counter;
  final Color paper;
  final Color danger;

  /// The line of the outline state. Needs 3:1 on [surface].
  final Color quiet;

  /// What the outline state is filled with: the colour it sits on.
  final Color surface;

  Color _role(String role) => switch (role) {
        'a' => brand,
        'b' => accent,
        'c' => wash,
        'e' => counter,
        'n' => paper,
        'x' => danger,
        'ink' => ink,
        'free' => free,
        _ => throw ArgumentError.value(role, 'role', 'No such colour'),
      };
}

class DrawnIconTheme extends InheritedWidget {
  const DrawnIconTheme({required this.colors, required super.child, super.key});

  final DrawnIconColors colors;

  static DrawnIconColors of(BuildContext context) {
    final theme = context.dependOnInheritedWidgetOfExactType<DrawnIconTheme>();
    assert(theme != null, 'Put a DrawnIconTheme above the app');
    return theme!.colors;
  }

  @override
  bool updateShouldNotify(DrawnIconTheme old) => old.colors != colors;
}

/// One drawing from the family. Silent for the screen reader: the label beside it, or the button around it,
/// carries the name.
class DrawnIcon extends StatelessWidget {
  const DrawnIcon(this.name, {this.size = 28, this.outline = false, this.face = true, super.key});

  final String name;
  final double size;
  final bool outline;
  final bool face;

  @override
  Widget build(BuildContext context) => ExcludeSemantics(
        child: CustomPaint(
          size: Size.square(size),
          painter: _DrawnIconPainter(
            parts: drawings[name] ?? (throw ArgumentError.value(name, 'name', 'No such drawing')),
            colors: DrawnIconTheme.of(context),
            outline: outline,
            face: face,
            isHighContrast: MediaQuery.highContrastOf(context),
          ),
        ),
      );
}

class _DrawnIconPainter extends CustomPainter {
  const _DrawnIconPainter({
    required this.parts,
    required this.colors,
    required this.outline,
    required this.face,
    required this.isHighContrast,
  });

  static final _paths = <String, Path>{};

  final List<String> parts;
  final DrawnIconColors colors;
  final bool outline;
  final bool face;
  final bool isHighContrast;

  double get _weight => (outline ? 3.1 : 2.15) + (isHighContrast ? .7 : 0);
  Color get _ink => outline ? colors.quiet : colors.ink;

  /// Marks without ink would vanish on an empty shape, so the outline state draws them in the line colour.
  Color _mark(String role) => outline ? colors.quiet : colors._role(role);

  @override
  void paint(Canvas canvas, Size size) {
    canvas.scale(size.width / 40);
    for (final part in parts) {
      _draw(canvas, part);
    }
  }

  void _draw(Canvas canvas, String part) {
    final rest = part.length > 2 ? part.substring(2) : '';
    switch (part[0]) {
      case 'b':
        final n = rest.split(' ');
        final v = [for (final value in n.take(5)) double.parse(value)];
        final box = Rect.fromLTWH(v[0], v[1], v[2], v[3]);
        final radius = Radius.circular(v[4].clamp(0, box.shortestSide / 2));
        _shape(canvas, Path()..addRRect(RRect.fromRectAndRadius(box, radius)), n[5]);
      case 'd':
        final n = rest.split(' ');
        _shape(canvas, Path()..addOval(_disc(n)), n[3]);
      case 'o':
        final n = rest.split(' ');
        canvas.drawOval(_disc(n), Paint()..color = _mark(n[3]));
      case 'p':
        final n = rest.split('|');
        _shape(canvas, _path(n[0]), n[1]);
      case 'g':
        final n = rest.split('|');
        canvas.drawPath(_path(n[0]), Paint()..color = _mark(n[1]));
      case 'l':
        final n = rest.split('|');
        final width = n.length > 1 && n[1].isNotEmpty ? double.parse(n[1]) : _weight;
        _line(canvas, n[0], width, n.length > 2 ? _mark(n[2]) : _ink);
      case 'f':
        if (outline || !face) return;
        final v = [for (final value in rest.split(' ')) double.parse(value)];
        canvas
          ..save()
          ..translate(v[0], v[1])
          ..scale(v[2]);
        _line(canvas, 'M-4.3 -1.3L-4.3 -.3M4.3 -1.3L4.3 -.3', 2.1, _ink);
        _line(canvas, 'M-2 1.3Q0 4.3 2 1.3', 1.7, _ink);
        canvas.restore();
      case 'y':
        _draw(canvas, 'd 30.6 29.4 7.8 a');
        _line(canvas, 'M27.1 29.4L29.5 31.8L34.1 27', 2.4, _ink);
      case 'n':
        _draw(canvas, 'd 30.6 29.4 7.8 x');
        _line(canvas, 'M28 26.8L33.2 32M33.2 26.8L28 32', 2.4, _ink);
      default:
        throw FormatException('Unknown part', part);
    }
  }

  Rect _disc(List<String> n) =>
      Rect.fromCircle(center: Offset(double.parse(n[0]), double.parse(n[1])), radius: double.parse(n[2]));

  void _shape(Canvas canvas, Path path, String role) {
    canvas
      ..drawPath(path, Paint()..color = outline ? colors.surface : colors._role(role))
      ..drawPath(path, _stroke(_weight, _ink));
  }

  void _line(Canvas canvas, String data, double width, Color color) =>
      canvas.drawPath(_path(data), _stroke(width, color));

  Paint _stroke(double width, Color color) => Paint()
    ..style = PaintingStyle.stroke
    ..strokeWidth = width
    ..strokeCap = StrokeCap.round
    ..strokeJoin = StrokeJoin.round
    ..color = color;

  static Path _path(String data) => _paths.putIfAbsent(data, () {
        final path = Path();
        for (final step in RegExp('([MLCQZ])([^MLCQZ]*)').allMatches(data)) {
          final v = [
            for (final number in RegExp(r'-?\d*\.?\d+').allMatches(step[2]!)) double.parse(number[0]!),
          ];
          switch (step[1]) {
            case 'M':
              path.moveTo(v[0], v[1]);
            case 'L':
              path.lineTo(v[0], v[1]);
            case 'C':
              path.cubicTo(v[0], v[1], v[2], v[3], v[4], v[5]);
            case 'Q':
              path.quadraticBezierTo(v[0], v[1], v[2], v[3]);
            case 'Z':
              path.close();
          }
        }
        return path;
      });

  @override
  bool shouldRepaint(_DrawnIconPainter old) =>
      old.parts != parts ||
      old.colors != colors ||
      old.outline != outline ||
      old.face != face ||
      old.isHighContrast != isHighContrast;
}
