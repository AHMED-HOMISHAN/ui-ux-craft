import SwiftUI

struct BookingForm: View {
    private enum Part: Hashable { case name, time }
    @State private var name = ""
    @State private var time: String?
    @State private var rejected: Set<Part> = []
    @State private var asks: [Part: Int] = [:] // one counter each: a shared one would shake the field that was left behind
    @State private var isCancelling = false
    @FocusState private var focus: Part?
    @Environment(\.accessibilityReduceMotion) private var reduceMotion

    var body: some View {
        ScrollViewReader { page in
            ScrollView {
                VStack(spacing: 20) {
                    CraftField(label: "Your name", isRequired: true, error: rejected.contains(.name) ? "Enter your name" : nil,
                               isAnswered: !name.isEmpty, attention: asks[.name, default: 0]) {
                        TextField("", text: $name).focused($focus, equals: .name)
                    }
                    .id(Part.name)
                    CraftField(label: "When?", isGroup: true, isRequired: true, error: rejected.contains(.time) ? "Choose a time" : nil,
                               isAnswered: time != nil, attention: asks[.time, default: 0]) {
                        ForEach(["Morning", "Evening"], id: \.self) { option in
                            ChoiceTile(label: option, isSelected: time == option) { time = option }
                        }
                    }
                    .id(Part.time)
                    CraftButton(title: "Book") { submit(page) }
                    CraftButton(title: "Cancel the booking", kind: .second) { isCancelling = true }
                }
                .padding(16)
            }
        }
        .background(Craft.page)
        .onChange(of: name) { if !name.isEmpty { rejected.remove(.name) } }
        .onChange(of: time) { rejected.remove(.time) }
        .messageSheet(isPresented: $isCancelling, title: "Cancel this booking?", message: "You won't be charged.",
                      subject: "Friday 8 January, morning", confirm: "Cancel booking", keep: "Keep it", loses: true) {}
    }

    private func submit(_ page: ScrollViewProxy) {
        let wrong = [name.isEmpty ? Part.name : nil, time == nil ? .time : nil].compactMap { $0 } // in reading order
        rejected = Set(wrong)
        guard let first = wrong.first else { return }
        withAnimation(reduceMotion ? nil : .easeOut(duration: 0.3)) {
            page.scrollTo(first, anchor: UnitPoint(x: 0.5, y: 0.25))
        } completion: {
            focus = first
            asks[first, default: 0] += 1
        }
    }
}

@main struct Demo: App { var body: some Scene { WindowGroup { BookingForm() } } }
