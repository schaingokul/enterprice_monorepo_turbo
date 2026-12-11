
//
//  DownloadLiveActivityWidget.swift
//  DownloadLiveActivityWidget
//

import ActivityKit
import WidgetKit
import SwiftUI

struct DownloadLiveActivityWidget: Widget {

    var body: some WidgetConfiguration {

        ActivityConfiguration(
            for: DownloadActivityAttributes.self
        ) { context in

            // MARK: - Lock Screen UI

            VStack(alignment: .leading, spacing: 12) {

                HStack(spacing: 10) {

                    Image(systemName: "arrow.down.circle.fill")
                        .font(.title2)
                        .foregroundStyle(.blue)

                    VStack(alignment: .leading, spacing: 3) {

                        Text(context.attributes.fileName)
                            .font(.headline)
                            .lineLimit(1)

                        Text(context.state.status)
                            .font(.caption)
                            .foregroundStyle(.secondary)
                    }

                    Spacer()

                    Text("\(context.state.percentage)%")
                        .font(.headline)
                        .foregroundStyle(.blue)
                }

                ProgressView(
                    value: Double(context.state.percentage),
                    total: 100
                )
                .tint(.blue)

                HStack {

                    Text(
                        ByteCountFormatter.string(
                            fromByteCount: context.state.receivedBytes,
                            countStyle: .file
                        )
                    )

                    Spacer()

                    Text(
                        ByteCountFormatter.string(
                            fromByteCount: context.state.totalBytes,
                            countStyle: .file
                        )
                    )
                }
                .font(.caption2)
                .foregroundStyle(.secondary)
            }
            .padding()
            .activityBackgroundTint(Color(.systemBackground))
            .activitySystemActionForegroundColor(.blue)

        } dynamicIsland: { context in

            // MARK: - Dynamic Island

            DynamicIsland {

                DynamicIslandExpandedRegion(.leading) {

                    Image(systemName: "arrow.down.circle.fill")
                        .foregroundStyle(.blue)
                }

                DynamicIslandExpandedRegion(.trailing) {

                    Text("\(context.state.percentage)%")
                        .font(.headline)
                }

                DynamicIslandExpandedRegion(.center) {

                    Text(context.attributes.fileName)
                        .font(.caption)
                        .lineLimit(1)
                }

                DynamicIslandExpandedRegion(.bottom) {

                    ProgressView(
                        value: Double(context.state.percentage),
                        total: 100
                    )
                    .tint(.blue)
                }

            } compactLeading: {

                Image(systemName: "arrow.down")
                    .foregroundStyle(.blue)

            } compactTrailing: {

                Text("\(context.state.percentage)%")
                    .font(.caption2)

            } minimal: {

                Image(systemName: "arrow.down")
                    .foregroundStyle(.blue)
            }
        }
    }
}

#Preview("Download Live Activity", as: .content, using: DownloadActivityAttributes(
    fileName: "Employee_Report.pdf",
    mimeType: "application/pdf"
)) {
    DownloadLiveActivityWidget()
} contentStates: {
    DownloadActivityAttributes.ContentState(
        percentage: 45,
        receivedBytes: 4500000,
        totalBytes: 10000000,
        status: "Downloading"
    )

    DownloadActivityAttributes.ContentState(
        percentage: 100,
        receivedBytes: 10000000,
        totalBytes: 10000000,
        status: "Download Completed"
    )
}


// //
// //  DownloadLiveActivityWidget.swift
// //  DownloadLiveActivityWidget
// //
// //  Created by Gokul on 09/12/2026.
// //

// import ActivityKit
// import WidgetKit
// import SwiftUI

// struct Provider: AppIntentTimelineProvider {
//     func placeholder(in context: Context) -> SimpleEntry {
//         SimpleEntry(date: Date(), configuration: ConfigurationAppIntent())
//     }

//     func snapshot(for configuration: ConfigurationAppIntent, in context: Context) async -> SimpleEntry {
//         SimpleEntry(date: Date(), configuration: configuration)
//     }
    
//     func timeline(for configuration: ConfigurationAppIntent, in context: Context) async -> Timeline<SimpleEntry> {
//         var entries: [SimpleEntry] = []

//         // Generate a timeline consisting of five entries an hour apart, starting from the current date.
//         let currentDate = Date()
//         for hourOffset in 0 ..< 5 {
//             let entryDate = Calendar.current.date(byAdding: .hour, value: hourOffset, to: currentDate)!
//             let entry = SimpleEntry(date: entryDate, configuration: configuration)
//             entries.append(entry)
//         }

//         return Timeline(entries: entries, policy: .atEnd)
//     }

// //    func relevances() async -> WidgetRelevances<ConfigurationAppIntent> {
// //        // Generate a list containing the contexts this widget is relevant in.
// //    }
// }

// struct SimpleEntry: TimelineEntry {
//     let date: Date
//     let configuration: ConfigurationAppIntent
// }

// struct DownloadLiveActivityWidgetEntryView : View {
//     var entry: Provider.Entry

//     var body: some View {
//         VStack {
//             Text("Time:")
//             Text(entry.date, style: .time)

//             Text("Favorite Emoji:")
//             Text(entry.configuration.favoriteEmoji)
//         }
//     }
// }

// struct DownloadLiveActivityWidget: Widget {
//     let kind: String = "DownloadLiveActivityWidget"

//     var body: some WidgetConfiguration {
//         AppIntentConfiguration(kind: kind, intent: ConfigurationAppIntent.self, provider: Provider()) { entry in
//             DownloadLiveActivityWidgetEntryView(entry: entry)
//                 .containerBackground(.fill.tertiary, for: .widget)
//         }
//     }
// }

// extension ConfigurationAppIntent {
//     fileprivate static var smiley: ConfigurationAppIntent {
//         let intent = ConfigurationAppIntent()
//         intent.favoriteEmoji = "😀"
//         return intent
//     }
    
//     fileprivate static var starEyes: ConfigurationAppIntent {
//         let intent = ConfigurationAppIntent()
//         intent.favoriteEmoji = "🤩"
//         return intent
//     }
// }

// #Preview(as: .systemSmall) {
//     DownloadLiveActivityWidget()
// } timeline: {
//     SimpleEntry(date: .now, configuration: .smiley)
//     SimpleEntry(date: .now, configuration: .starEyes)
// }
