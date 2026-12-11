//
//  DownloadLiveActivityWidgetBundle.swift
//  DownloadLiveActivityWidget
//
//  Created by Gokul on 09/12/2026.
//

import WidgetKit
import SwiftUI

@main
struct DownloadLiveActivityWidgetBundle: WidgetBundle {
    var body: some Widget {
        DownloadLiveActivityWidget()
        DownloadLiveActivityWidgetControl()
        DownloadLiveActivityWidgetLiveActivity()
    }
}
