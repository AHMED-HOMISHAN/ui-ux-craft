// The ready parts for SwiftUI, iOS 17 and later: press, buttons, fields that can't be rejected in silence, choices and the
// message sheet. Put the brand's own colours in `Craft` and leave the names alone.
// Check each new pair: python3 scripts/contrast.py '#text' '#background'
import SwiftUI

// MARK: Tokens (references/surfaces.md §1, type-scale.md §3)

enum Craft {
    static let page = pair(0xF2F2F2, 0x000000)
    static let surface = pair(0xFFFFFF, 0x1C1C1E)
    static let inset = pair(0xF2F2F2, 0x2C2C2E)
    static let raised = pair(0xFFFFFF, 0x2C2C2E)
    static let raisedInset = pair(0xF2F2F2, 0x1C1C1E)
    static let ink = pair(0x14202E, 0xF5F5F7)
    static let ink2 = pair(0x5A626E, 0xB4B8C0)
    static let quiet = pair(0xEBECEE, 0x3C3C3E)
    static let primary = pair(0x20558A, 0x9CC9F2)
    static let onPrimary = pair(0xFFFFFF, 0x0B1F33)
    static let tint = pair(0xE1ECF7, 0x1D3A56)
    static let danger = pair(0xB3261E, 0xFF8A80)
    static let dangerTint = pair(0xFDEEEC, 0x3A2324)
    static let onDanger = pair(0xFFFFFF, 0x2B0A07)

    // Sizes grow with Dynamic Type through `relativeTo`. With a family of your own: .custom("Family", size: 14, relativeTo: .body)
    static let body = Font.subheadline // 15 at the default size, the system's own step nearest to 14
    static let small = Font.footnote
    static let title = Font.callout.weight(.medium)

    private static func pair(_ light: UInt32, _ dark: UInt32) -> Color {
        Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(hex: dark) : UIColor(hex: light) })
    }
}

private extension UIColor {
    convenience init(hex: UInt32) {
        self.init(red: CGFloat(hex >> 16 & 0xFF) / 255, green: CGFloat(hex >> 8 & 0xFF) / 255, blue: CGFloat(hex & 0xFF) / 255, alpha: 1)
    }
}

// MARK: Press and buttons

/// Answers on touch-down. The visual shrinks, the touch area does not, and it is never under 44 by 44: a bare icon
/// keeps its size and takes 44 of the layout.
struct PressStyle: ButtonStyle {
    @Environment(\.accessibilityReduceMotion) private var reduceMotion

    func makeBody(configuration: Configuration) -> some View {
        configuration.label
            .scaleEffect(configuration.isPressed && !reduceMotion ? 0.97 : 1)
            .animation(.spring(response: 0.25, dampingFraction: 1), value: configuration.isPressed)
            .frame(minWidth: 44, minHeight: 44)
            .contentShape(Rectangle())
    }
}

struct CraftButton: View {
    enum Kind { case main, second, plain, stop }

    let title: String
    var kind = Kind.main
    /// Shows it is working and can't be sent twice.
    var isBusy = false
    let action: () -> Void

    var body: some View {
        Button(action: action) {
            HStack(spacing: 8) {
                if isBusy { ProgressView().tint(ink) }
                Text(title).font(Craft.body.weight(.medium)).multilineTextAlignment(.center)
            }
            .frame(maxWidth: .infinity, minHeight: 48) // a minimum: large text makes it taller
            .padding(.horizontal, 12)
            .foregroundStyle(ink)
            .background(fill, in: .rect(cornerRadius: 14))
        }
        .buttonStyle(PressStyle())
        .disabled(isBusy)
    }

    private var fill: Color {
        switch kind { case .main: Craft.primary; case .second: Craft.tint; case .plain: Craft.quiet; case .stop: Craft.danger }
    }

    private var ink: Color {
        switch kind { case .main: Craft.onPrimary; case .second: Craft.primary; case .plain: Craft.ink; case .stop: Craft.onDanger }
    }
}

// MARK: Fields and groups (references/validation.md §3 and §4)

enum Signal { case shake, pulse }

/// One field or one group of options: label, required mark, help and error.
struct CraftField<Content: View>: View {
    let label: String
    var isGroup = false
    var isRequired = false
    /// The sentence that says how to fix it. Nothing means the field is fine.
    var error: String?
    /// The rule passes: the required mark has done its work and leaves.
    var isAnswered = false
    var help: String?
    /// Read aloud instead of the mark. Translate it.
    var requiredWord = "Required"
    /// Changes once each time this field, and only this one, should ask for attention.
    var attention = 0
    @ViewBuilder let content: Content

    @Environment(\.accessibilityReduceMotion) private var reduceMotion

    var body: some View {
        VStack(alignment: .leading, spacing: isGroup ? 12 : 6) {
            HStack(alignment: .firstTextBaseline, spacing: 4) {
                Text(label).font(isGroup ? Craft.title : Craft.small).foregroundStyle(isGroup ? Craft.ink : Craft.ink2)
                if isRequired && !isAnswered { Text(verbatim: "*").font(Craft.small).foregroundStyle(Craft.danger) }
            }
            .accessibilityElement(children: .ignore)
            .accessibilityLabel(isRequired ? Text(verbatim: "\(label), \(requiredWord)") : Text(label))
            .accessibilityAddTraits(isGroup ? .isHeader : [])

            if isGroup {
                VStack(spacing: 8) { content }
                    .background { if error != nil { ring.fill(Craft.dangerTint) } }
                    .overlay { if error != nil { ring.stroke(Craft.danger, lineWidth: 1.5).allowsHitTesting(false) } }
                    .modifier(Asking(signal: .pulse, attention: reduceMotion ? 0 : attention, isRejected: error != nil))
            } else {
                content
                    .font(Craft.body)
                    .padding(.horizontal, 14)
                    .frame(minHeight: 48)
                    .background(Craft.surface, in: .rect(cornerRadius: 14))
                    .overlay { if error != nil { RoundedRectangle(cornerRadius: 14).stroke(Craft.danger, lineWidth: 2) } }
                    .modifier(Asking(signal: .shake, attention: reduceMotion ? 0 : attention))
                    .accessibilityHint(error ?? help ?? "")
            }
            if let error {
                Label(error, systemImage: "exclamationmark.circle.fill").font(Craft.small.weight(.medium)).foregroundStyle(Craft.danger)
            }
            if let help { Text(help).font(Craft.small).foregroundStyle(Craft.ink2) }
        }
        .sensoryFeedback(.impact(weight: .light), trigger: attention) { _, new in new > 0 }
    }

    private var ring: some Shape { RoundedRectangle(cornerRadius: 20).inset(by: -6) }
}

/// One shake, or three red beats that stop by themselves.
private struct Asking: ViewModifier {
    let signal: Signal
    let attention: Int
    /// Fixed while it beats: the red leaves at once.
    var isRejected = true

    func body(content: Content) -> some View {
        switch signal {
        case .shake:
            content.keyframeAnimator(initialValue: 0.0, trigger: attention) { view, x in
                view.offset(x: x)
            } keyframes: { _ in
                KeyframeTrack {
                    LinearKeyframe(7.0, duration: 0.06)
                    LinearKeyframe(-6.0, duration: 0.06)
                    LinearKeyframe(5.0, duration: 0.06)
                    LinearKeyframe(-3.0, duration: 0.06)
                    LinearKeyframe(2.0, duration: 0.06)
                    LinearKeyframe(0.0, duration: 0.05)
                }
            }
        case .pulse:
            content.keyframeAnimator(initialValue: 1.0, trigger: attention) { view, beat in
                view.overlay {
                    RoundedRectangle(cornerRadius: 22).inset(by: -6 - 8 * beat)
                        .stroke(Craft.danger.opacity(isRejected ? 0.55 * (1 - beat) : 0), lineWidth: 3).allowsHitTesting(false)
                }
            } keyframes: { _ in
                KeyframeTrack {
                    MoveKeyframe(0.0)
                    LinearKeyframe(1.0, duration: 0.6)
                    MoveKeyframe(0.0)
                    LinearKeyframe(1.0, duration: 0.6)
                    MoveKeyframe(0.0)
                    LinearKeyframe(1.0, duration: 0.6)
                }
            }
        }
    }
}

// MARK: Choices (references/surfaces.md §4)

struct ChoiceTile: View {
    let label: String
    var detail: String?
    let isSelected: Bool
    let action: () -> Void

    var body: some View {
        Button(action: action) {
            HStack(spacing: 12) {
                VStack(alignment: .leading, spacing: 2) {
                    Text(label).font(Craft.body.weight(isSelected ? .medium : .regular)).foregroundStyle(Craft.ink)
                    if let detail { Text(detail).font(Craft.small).foregroundStyle(Craft.ink2) }
                }
                Spacer(minLength: 0)
                Image(systemName: "checkmark.circle.fill")
                    .foregroundStyle(Craft.onPrimary, Craft.primary)
                    .opacity(isSelected ? 1 : 0)
            }
            .padding(.horizontal, 14)
            .padding(.vertical, 10)
            .frame(minHeight: 60)
            .background(isSelected ? Craft.tint : Craft.surface, in: .rect(cornerRadius: 14))
            .overlay { if isSelected { RoundedRectangle(cornerRadius: 14).strokeBorder(Craft.primary, lineWidth: 2) } }
        }
        .buttonStyle(PressStyle())
        .accessibilityAddTraits(isSelected ? .isSelected : [])
        .sensoryFeedback(.selection, trigger: isSelected)
    }
}

// MARK: Message sheet (references/components.md §4)

extension View {
    /// A question, warning or outcome, rising from the bottom. Swiping it away means nothing happened.
    func messageSheet(
        isPresented: Binding<Bool>, title: String, message: String? = nil, subject: String? = nil, confirm: String,
        keep: String? = nil, loses: Bool = false, onConfirm: @escaping () -> Void
    ) -> some View {
        sheet(isPresented: isPresented) {
            MessageSheet(title: title, message: message, subject: subject, confirm: confirm, keep: keep, loses: loses, onConfirm: onConfirm)
        }
    }
}

private struct MessageSheet: View {
    let title: String
    let message: String?
    let subject: String?
    let confirm: String
    let keep: String?
    let loses: Bool
    let onConfirm: () -> Void

    @Environment(\.dismiss) private var dismiss
    @Environment(\.dynamicTypeSize) private var textSize
    @State private var height: CGFloat = 240

    var body: some View {
        ScrollView {
            VStack(spacing: 6) {
                Text(title).font(Craft.title).foregroundStyle(loses ? Craft.danger : Craft.ink).accessibilityAddTraits(.isHeader)
                if let message { Text(message).font(Craft.body).foregroundStyle(Craft.ink2) }
                if let subject {
                    Text(subject).font(Craft.small).foregroundStyle(Craft.ink).padding(.horizontal, 12).padding(.vertical, 8)
                        .frame(maxWidth: .infinity).background(Craft.raisedInset, in: .rect(cornerRadius: 12)).padding(.top, 8)
                }
                // Side by side, or stacked when the text is large.
                let layout = textSize.isAccessibilitySize ? AnyLayout(VStackLayout(spacing: 10)) : AnyLayout(HStackLayout(spacing: 10))
                layout { answers }.padding(.top, 14)
            }
            .multilineTextAlignment(.center)
            .padding(.horizontal, 16)
            .padding(.top, 24)
            .padding(.bottom, 8) // the home indicator's own space comes after it
            .background(GeometryReader { box in Color.clear.onAppear { height = box.size.height } })
        }
        .scrollBounceBehavior(.basedOnSize)
        .presentationDetents([.height(height)])
        .presentationDragIndicator(.visible)
        .presentationCornerRadius(22)
        .presentationBackground(Craft.raised)
    }

    @ViewBuilder private var answers: some View {
        if let keep { CraftButton(title: keep, kind: .plain) { dismiss() } }
        CraftButton(title: confirm, kind: loses ? .stop : .main) { dismiss(); onConfirm() }
    }
}
