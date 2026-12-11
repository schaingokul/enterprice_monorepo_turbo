//
//  DownloadActivityAttributes.swift
//  smart_hrms_app
//
//  Created by Gokul on 09/12/2026.
//


import ActivityKit
import Foundation

struct DownloadActivityAttributes: ActivityAttributes {

    struct ContentState: Codable, Hashable {
        var percentage: Int
        var receivedBytes: Int64
        var totalBytes: Int64
        var status: String
    }

    var fileName: String
    var mimeType: String
}
