//
//  DownloadLiveActivity.swift
//  smart_hrms_app
//
//  Created by Gokul on 09/12/2026.
//


import ActivityKit
import Foundation

@available(iOS 16.1, *)
@objc(DownloadLiveActivity)
class DownloadLiveActivity: NSObject {

    private var activities: [String: Activity<DownloadActivityAttributes>] = [:]

    // MARK: - Start Activity

    @objc
    func start(
        _ fileName: String,
        mimeType: String,
        resolver resolve: @escaping (String) -> Void,
        rejecter reject: @escaping (String, String, Error?) -> Void
    ) {

        guard ActivityAuthorizationInfo().areActivitiesEnabled else {
            reject("LIVE_ACTIVITY_DISABLED",
                   "Live Activities are disabled.", nil)
            return
        }

        let attributes = DownloadActivityAttributes(
            fileName: fileName,
            mimeType: mimeType
        )

        let state = DownloadActivityAttributes.ContentState(
            percentage: 0,
            receivedBytes: 0,
            totalBytes: 0,
            status: "Starting download"
        )

        do {
            let activity = try Activity.request(
                attributes: attributes,
                contentState: state,
                pushType: nil
            )

            activities[activity.id] = activity
            resolve(activity.id)

        } catch {
            reject(
                "LIVE_ACTIVITY_START_FAILED",
                error.localizedDescription,
                error
            )
        }
    }

    // MARK: - Update Activity

    @objc
    func update(
        _ activityId: String,
        percentage: Int,
        receivedBytes: Double,
        totalBytes: Double,
        status: String,
        resolver resolve: @escaping () -> Void,
        rejecter reject: @escaping (String, String, Error?) -> Void
    ) {

        guard let activity = findActivity(activityId) else {
            reject(
                "LIVE_ACTIVITY_NOT_FOUND",
                "Download Live Activity was not found.",
                nil
            )
            return
        }

        let state = DownloadActivityAttributes.ContentState(
            percentage: min(max(percentage, 0), 100),
            receivedBytes: Int64(max(0, receivedBytes)),
            totalBytes: Int64(max(0, totalBytes)),
            status: status
        )

        Task {
            await activity.update(using: state)
            resolve()
        }
    }

    // MARK: - End Activity

    @objc
    func end(
        _ activityId: String,
        status: String,
        resolver resolve: @escaping () -> Void,
        rejecter reject: @escaping (String, String, Error?) -> Void
    ) {

        guard let activity = findActivity(activityId) else {
            reject(
                "LIVE_ACTIVITY_NOT_FOUND",
                "Download Live Activity was not found.",
                nil
            )
            return
        }

        let finalState = DownloadActivityAttributes.ContentState(
            percentage: status == "Download Completed" ? 100 : 0,
            receivedBytes: 0,
            totalBytes: 0,
            status: status
        )

        Task {
            await activity.end(
                using: finalState,
                dismissalPolicy: .after(Date().addingTimeInterval(5))
            )

            activities.removeValue(forKey: activityId)
            resolve()
        }
    }

    // MARK: - Find Activity

    private func findActivity(
        _ activityId: String
    ) -> Activity<DownloadActivityAttributes>? {

        if let activity = activities[activityId] {
            return activity
        }

        let existing = Activity<DownloadActivityAttributes>.activities
            .first { $0.id == activityId }

        if let existing {
            activities[activityId] = existing
        }

        return existing
    }
}
