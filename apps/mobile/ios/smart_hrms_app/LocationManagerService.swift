//
//  LocationManagerService.swift
//  smart_hrms_app
//
//  Created by Gokul on 10/12/2026.
//

import Foundation
import CoreLocation

@objc(LocationManagerService)
public final class LocationManagerService: NSObject {

    private let locationManager = CLLocationManager()

    @objc
    public override init() {
        super.init()
        locationManager.delegate = self
    }
}

extension LocationManagerService: CLLocationManagerDelegate {

    public func locationManager(
        _ manager: CLLocationManager,
        didChangeAuthorization status: CLAuthorizationStatus
    ) {
        // Authorization handling will be connected to the TurboModule.
    }

    public func locationManager(
        _ manager: CLLocationManager,
        didUpdateLocations locations: [CLLocation]
    ) {
        // Location updates will be forwarded to the TurboModule.
    }

    public func locationManager(
        _ manager: CLLocationManager,
        didFailWithError error: Error
    ) {
        // Location errors will be forwarded to the TurboModule.
    }
}
