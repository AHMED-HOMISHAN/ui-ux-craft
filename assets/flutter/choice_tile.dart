// The one look of every option: a car, a day, a time, a service, a payment method. Selected is always the same four
// signs: tint, a 2 px line, a check in the same corner, a heavier name. At rest there is no border at all.
//
//   ChoiceTile(title: 'Pickup', icon: const DrawnIcon('pickup', size: 36), isSelected: ..., onTap: ...)
//   ChoiceTile.date(day: '17', weekday: 'Thu', below: '2 times', isSelected: ..., onTap: ...)   a day
//   ChoiceTile(title: 'Evening', below: 'Full', isSelected: false, onTap: null)                 not available
//   ChoiceTile.row(title: 'Stay the night', below: 'With breakfast, +120', icon: ..., ...)      with an explanation
//
// - Needs pressable.dart beside it. Text roles follow references/type-scale.md §6: bodyLarge 14, bodyMedium 13.
// - On the page the tile is the surface colour. Inside a card pass `isInset: true`, so it is not a box in a box.
// - An app that imports `package:material_ui/material_ui.dart` (Flutter 3.48+) changes the import below to it.
import 'package:flutter/material.dart';

import 'pressable.dart';

class ChoiceTile extends StatelessWidget {
  const ChoiceTile({
    required this.title,
    required this.isSelected,
    required this.onTap,
    this.below,
    this.icon,
    this.isInset = false,
    super.key,
  })  : _isRow = false,
        weekday = null;

  /// The number leads and the weekday stands under it, so the check in the corner covers neither.
  const ChoiceTile.date({
    required String day,
    required String this.weekday,
    required this.isSelected,
    required this.onTap,
    this.below,
    this.isInset = false,
    super.key,
  })  : _isRow = false,
        title = day,
        icon = null;

  const ChoiceTile.row({
    required this.title,
    required this.isSelected,
    required this.onTap,
    this.below,
    this.icon,
    this.isInset = false,
    super.key,
  })  : _isRow = true,
        weekday = null;

  final String title;

  final String? weekday;

  /// What choosing it means, or why it can't be chosen.
  final String? below;
  final Widget? icon;
  final bool isSelected;

  /// Null: not available. Say why in [below].
  final VoidCallback? onTap;
  final bool isInset;
  final bool _isRow;

  static const _radius = 14.0;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final colors = theme.colorScheme;
    final isAvailable = onTap != null;
    final quiet = theme.textTheme.bodyMedium?.copyWith(color: colors.onSurfaceVariant);
    final resting = isInset ? colors.surfaceContainerHighest : colors.surface;

    final texts = [
      Text(
        title,
        textAlign: _isRow ? TextAlign.start : TextAlign.center,
        style: (weekday == null ? theme.textTheme.bodyLarge : theme.textTheme.titleMedium)?.copyWith(
          fontWeight: isSelected ? FontWeight.w500 : FontWeight.w400,
          color: isAvailable ? colors.onSurface : colors.onSurfaceVariant,
        ),
      ),
      if (weekday case final weekday?)
        Text(weekday, style: quiet?.copyWith(color: isAvailable ? colors.onSurface : null)),
      if (below case final below?) Text(below, textAlign: _isRow ? TextAlign.start : TextAlign.center, style: quiet),
    ];
    final picture = icon == null ? null : Opacity(opacity: isAvailable ? 1 : .45, child: icon);
    final check = AnimatedScale(
      scale: isSelected ? 1 : 0,
      duration: MediaQuery.disableAnimationsOf(context) ? Duration.zero : const Duration(milliseconds: 130),
      child: Container(
        width: 18,
        height: 18,
        decoration: BoxDecoration(color: colors.primary, shape: BoxShape.circle),
        child: Icon(Icons.check_rounded, size: 13, color: colors.onPrimary),
      ),
    );

    return Pressable(
      onTap: onTap,
      isChoice: true,
      isSelected: isSelected,
      radius: _radius,
      child: Container(
        constraints: BoxConstraints(minHeight: _isRow ? 60 : 72),
        decoration: BoxDecoration(
          color: isSelected
              ? colors.primaryContainer
              : isAvailable
                  ? resting
                  : resting.withValues(alpha: .45), // it sinks towards what is behind it
          borderRadius: BorderRadius.circular(_radius),
        ),
        // In front, so a selected tile keeps its size.
        foregroundDecoration: isSelected
            ? BoxDecoration(
                borderRadius: BorderRadius.circular(_radius),
                border: Border.all(color: colors.primary, width: 2),
              )
            : null,
        child: _isRow
            ? Padding(
                padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 10),
                child: Row(
                  children: [
                    if (picture != null) ...[picture, const SizedBox(width: 12)],
                    Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: texts)),
                    const SizedBox(width: 12),
                    check,
                  ],
                ),
              )
            : Stack(
                alignment: Alignment.center,
                children: [
                  Padding(
                    padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 10),
                    child: Column(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        if (picture != null) ...[picture, const SizedBox(height: 4)],
                        ...texts,
                      ],
                    ),
                  ),
                  PositionedDirectional(top: 6, end: 6, child: check),
                ],
              ),
      ),
    );
  }
}
