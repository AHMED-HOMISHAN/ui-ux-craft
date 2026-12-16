// The app's one way to ask, warn or report: a card that rises at the thumb, instead of a dialog in the middle.
//
//   final answer = await showMessageSheet(
//     context,
//     icon: const DrawnIcon('calendarNo', size: 64),
//     title: 'Cancel this booking?',
//     text: 'You pay nothing, and your seat goes to someone else.',
//     subject: 'Friday 8 January, 2 people',
//     primaryLabel: 'Cancel booking',
//     secondaryLabel: 'Keep it',
//     isDestructive: true,
//   );
//   if (answer == SheetAnswer.primary) ...
//
// - Needs pressable.dart beside it. Text roles follow references/type-scale.md §6: titleMedium 16, bodyLarge and
//   labelLarge 14.
// - Closing it by swipe, back or the backdrop is SheetAnswer.dismissed: treat it as "nothing happened".
// - `subject` names which one, when it is one among several: nobody cancels the wrong booking.
// - `content` takes one field or a short choice. A longer form is a normal sheet or a screen.
// - An app that imports `package:material_ui/material_ui.dart` (Flutter 3.48+) changes the import below to it.
import 'package:flutter/material.dart';

import 'pressable.dart';

enum SheetAnswer { primary, secondary, dismissed }

Future<SheetAnswer> showMessageSheet(
  BuildContext context, {
  required Widget icon,
  required String title,
  required String primaryLabel,
  String? text,
  String? subject,
  String? secondaryLabel,
  Widget? content,
  bool isDestructive = false,

  /// False only when leaving without an answer would lose something.
  bool isDismissible = true,
}) async {
  final answer = await showModalBottomSheet<SheetAnswer>(
    context: context,
    isScrollControlled: true,
    useSafeArea: true,
    isDismissible: isDismissible,
    enableDrag: isDismissible,
    backgroundColor: Colors.transparent,
    elevation: 0,
    sheetAnimationStyle: MediaQuery.disableAnimationsOf(context)
        ? AnimationStyle.noAnimation
        : const AnimationStyle(duration: Duration(milliseconds: 280), reverseDuration: Duration(milliseconds: 180)),
    builder: (_) => PopScope(
      canPop: isDismissible,
      child: _MessageCard(
        icon: icon,
        title: title,
        text: text,
        subject: subject,
        content: content,
        primaryLabel: primaryLabel,
        secondaryLabel: secondaryLabel,
        isDestructive: isDestructive,
      ),
    ),
  );
  return answer ?? SheetAnswer.dismissed;
}

class _MessageCard extends StatelessWidget {
  const _MessageCard({
    required this.icon,
    required this.title,
    required this.text,
    required this.subject,
    required this.content,
    required this.primaryLabel,
    required this.secondaryLabel,
    required this.isDestructive,
  });

  final Widget icon;
  final String title;
  final String? text;
  final String? subject;
  final Widget? content;
  final String primaryLabel;
  final String? secondaryLabel;
  final bool isDestructive;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final colors = theme.colorScheme;
    final accent = isDestructive ? colors.error : colors.primary;
    final isDark = theme.brightness == Brightness.dark;

    return Padding(
      padding: EdgeInsets.fromLTRB(16, 16, 16, 16 + MediaQuery.viewInsetsOf(context).bottom),
      child: Align(
        alignment: Alignment.bottomCenter,
        heightFactor: 1, // otherwise it fills the screen, and a swipe down has to travel all of it
        child: ConstrainedBox(
          constraints: const BoxConstraints(maxWidth: 560),
          child: Material(
            // One step over the cards behind it: a shadow does not show on black.
            color: isDark ? colors.surfaceContainerHighest : colors.surface,
            borderRadius: BorderRadius.circular(22),
            clipBehavior: Clip.antiAlias,
            child: Padding(
              padding: const EdgeInsets.fromLTRB(16, 22, 16, 16),
              child: Column(
                mainAxisSize: MainAxisSize.min,
                children: [
                  Flexible(
                    child: SingleChildScrollView(
                      child: Column(
                        children: [
                          ExcludeSemantics(child: icon),
                          const SizedBox(height: 12),
                          Semantics(
                            header: true,
                            child: Text(
                              title,
                              textAlign: TextAlign.center,
                              style: theme.textTheme.titleMedium?.copyWith(
                                color: isDestructive ? colors.error : colors.onSurface,
                                fontWeight: FontWeight.w500,
                              ),
                            ),
                          ),
                          if (text case final text?) ...[
                            const SizedBox(height: 4),
                            Text(
                              text,
                              textAlign: TextAlign.center,
                              style: theme.textTheme.bodyLarge?.copyWith(color: colors.onSurfaceVariant),
                            ),
                          ],
                          if (subject case final subject?) ...[
                            const SizedBox(height: 14),
                            Container(
                              width: double.infinity,
                              padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
                              decoration: BoxDecoration(
                                color: isDark ? colors.surface : colors.surfaceContainerHighest,
                                borderRadius: BorderRadius.circular(12),
                              ),
                              child: Text(subject, textAlign: TextAlign.center, style: theme.textTheme.bodyLarge),
                            ),
                          ],
                          if (content case final content?) ...[const SizedBox(height: 16), content],
                        ],
                      ),
                    ),
                  ),
                  const SizedBox(height: 20),
                  _Buttons(
                    primary: _SheetButton(
                      label: primaryLabel,
                      answer: SheetAnswer.primary,
                      fill: accent,
                      ink: isDestructive ? colors.onError : colors.onPrimary,
                    ),
                    secondary: switch (secondaryLabel) {
                      null => null,
                      final label => _SheetButton(
                          label: label,
                          answer: SheetAnswer.secondary,
                          fill: colors.onSurface.withValues(alpha: .08),
                          ink: colors.onSurface,
                        ),
                    },
                  ),
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }
}

/// Side by side, and one over the other once the text is too large for that.
class _Buttons extends StatelessWidget {
  const _Buttons({required this.primary, required this.secondary});

  final Widget primary;
  final Widget? secondary;

  @override
  Widget build(BuildContext context) {
    final secondary = this.secondary;
    if (secondary == null) return primary;
    if (MediaQuery.textScalerOf(context).scale(14) > 19) {
      return Column(mainAxisSize: MainAxisSize.min, children: [primary, const SizedBox(height: 8), secondary]);
    }
    return Row(children: [Expanded(child: secondary), const SizedBox(width: 10), Expanded(child: primary)]);
  }
}

class _SheetButton extends StatelessWidget {
  const _SheetButton({required this.label, required this.answer, required this.fill, required this.ink});

  final String label;
  final SheetAnswer answer;
  final Color fill;
  final Color ink;

  @override
  Widget build(BuildContext context) => Pressable(
        // A second tap while it closes must not close the page behind it.
        onTap: () {
          if (ModalRoute.of(context)?.isCurrent ?? false) Navigator.of(context).pop(answer);
        },
        child: Container(
          width: double.infinity,
          constraints: const BoxConstraints(minHeight: 48),
          padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 8),
          alignment: Alignment.center,
          decoration: BoxDecoration(color: fill, borderRadius: BorderRadius.circular(14)),
          child: Text(
            label,
            textAlign: TextAlign.center,
            style: Theme.of(context).textTheme.labelLarge?.copyWith(color: ink, fontWeight: FontWeight.w500),
          ),
        ),
      );
}
