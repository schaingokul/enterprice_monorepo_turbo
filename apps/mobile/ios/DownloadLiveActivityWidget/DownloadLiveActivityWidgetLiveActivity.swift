//
//  DownloadLiveActivityWidgetLiveActivity.swift
//  DownloadLiveActivityWidget
//
//  Created by Gokul on 09/12/2026.
//

import ActivityKit
import WidgetKit
import SwiftUI

struct DownloadLiveActivityWidgetAttributes: ActivityAttributes {
    public struct ContentState: Codable, Hashable {
        // Dynamic stateful properties about your activity go here!
        var emoji: String
    }

    // Fixed non-changing properties about your activity go here!
    var name: String
}

struct DownloadLiveActivityWidgetLiveActivity: Widget {
    var body: some WidgetConfiguration {
        ActivityConfiguration(for: DownloadLiveActivityWidgetAttributes.self) { context in
            // Lock screen/banner UI goes here
            VStack {
                Text("Hello \(context.state.emoji)")
            }
            .activityBackgroundTint(Color.cyan)
            .activitySystemActionForegroundColor(Color.black)

        } dynamicIsland: { context in
            DynamicIsland {
                // Expanded UI goes here.  Compose the expanded UI through
                // various regions, like leading/trailing/center/bottom
                DynamicIslandExpandedRegion(.leading) {
                    Text("Leading")
                }
                DynamicIslandExpandedRegion(.trailing) {
                    Text("Trailing")
                }
                DynamicIslandExpandedRegion(.bottom) {
                    Text("Bottom \(context.state.emoji)")
                    // more content
                }
            } compactLeading: {
                Text("L")
            } compactTrailing: {
                Text("T \(context.state.emoji)")
            } minimal: {
                Text(context.state.emoji)
            }
            .widgetURL(URL(string: "http://www.apple.com"))
            .keylineTint(Color.red)
        }
    }
}

extension DownloadLiveActivityWidgetAttributes {
    fileprivate static var preview: DownloadLiveActivityWidgetAttributes {
        DownloadLiveActivityWidgetAttributes(name: "World")
    }
}

extension DownloadLiveActivityWidgetAttributes.ContentState {
    fileprivate static var smiley: DownloadLiveActivityWidgetAttributes.ContentState {
        DownloadLiveActivityWidgetAttributes.ContentState(emoji: "😀")
     }
     
     fileprivate static var starEyes: DownloadLiveActivityWidgetAttributes.ContentState {
         DownloadLiveActivityWidgetAttributes.ContentState(emoji: "🤩")
     }
}

#Preview("Notification", as: .content, using: DownloadLiveActivityWidgetAttributes.preview) {
   DownloadLiveActivityWidgetLiveActivity()
} contentStates: {
    DownloadLiveActivityWidgetAttributes.ContentState.smiley
    DownloadLiveActivityWidgetAttributes.ContentState.starEyes
}
