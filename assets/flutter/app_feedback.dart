// The one place that decides what is felt. Screens say what happened; the table behind it is in
// references/feedback.md §3. Not called `Feedback`: Flutter has a class of that name.
import 'package:flutter/services.dart';

abstract final class AppFeedback {
  /// Tied to the app's own switch, if it has one. The system's setting is honoured by the system.
  static bool isOn = true;

  /// A switch, a chip, a tab, a step of a picker.
  static Future<void> selected() => _play(HapticFeedback.selectionClick);

  /// Something in the form was refused: once per submit.
  static Future<void> rejected() => _play(HapticFeedback.lightImpact);

  /// The thing they came for worked: booked, paid, sent.
  static Future<void> succeeded() => _play(HapticFeedback.mediumImpact);

  /// The server or the network failed. Two taps, so it never feels like success.
  static Future<void> failed() async {
    await _play(HapticFeedback.lightImpact);
    await Future<void>.delayed(const Duration(milliseconds: 100));
    await _play(HapticFeedback.lightImpact);
  }

  static Future<void> _play(Future<void> Function() haptic) async {
    if (isOn) await haptic();
  }
}
