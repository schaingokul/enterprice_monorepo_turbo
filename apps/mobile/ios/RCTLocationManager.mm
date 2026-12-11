
#import "RCTLocationManager.h"

#import <CoreLocation/CoreLocation.h>
#import <React/RCTLog.h>

#import <memory>

using namespace facebook;

@interface RCTLocationManager () <CLLocationManagerDelegate>

@property (nonatomic, strong) CLLocationManager *locationManager;

@property (nonatomic, copy) RCTPromiseResolveBlock permissionResolve;
@property (nonatomic, copy) RCTPromiseRejectBlock permissionReject;

@property (nonatomic, copy) RCTPromiseResolveBlock currentLocationResolve;
@property (nonatomic, copy) RCTPromiseRejectBlock currentLocationReject;

@property (nonatomic, assign) BOOL isTracking;

@end

@implementation RCTLocationManager

#pragma mark - Initialization

- (instancetype)init
{
    self = [super init];

    if (self) {
        _locationManager = [[CLLocationManager alloc] init];
        _locationManager.delegate = self;
        _locationManager.desiredAccuracy = kCLLocationAccuracyBest;
        _locationManager.distanceFilter = kCLDistanceFilterNone;
        _isTracking = NO;
    }

    return self;
}

#pragma mark - Permission

- (void)requestPermission:(RCTPromiseResolveBlock)resolve
                   reject:(RCTPromiseRejectBlock)reject
{
    self.permissionResolve = resolve;
    self.permissionReject = reject;

    CLAuthorizationStatus status =
        self.locationManager.authorizationStatus;

    switch (status) {

        case kCLAuthorizationStatusNotDetermined:
            [self.locationManager requestWhenInUseAuthorization];
            break;

        case kCLAuthorizationStatusAuthorizedWhenInUse:
        case kCLAuthorizationStatusAuthorizedAlways:
        case kCLAuthorizationStatusDenied:
        case kCLAuthorizationStatusRestricted:
            resolve([self permissionResult]);
            self.permissionResolve = nil;
            self.permissionReject = nil;
            break;
    }
}

- (void)getPermissionStatus:(RCTPromiseResolveBlock)resolve
                     reject:(RCTPromiseRejectBlock)reject
{
    resolve([self permissionResult]);
}

- (NSDictionary *)permissionResult
{
    CLAuthorizationStatus status =
        self.locationManager.authorizationStatus;

    NSString *statusString = @"notDetermined";
    BOOL canRequestAgain = YES;

    switch (status) {

        case kCLAuthorizationStatusNotDetermined:
            statusString = @"notDetermined";
            break;

        case kCLAuthorizationStatusRestricted:
            statusString = @"restricted";
            canRequestAgain = NO;
            break;

        case kCLAuthorizationStatusDenied:
            statusString = @"denied";
            canRequestAgain = NO;
            break;

        case kCLAuthorizationStatusAuthorizedWhenInUse:
            statusString = @"whenInUse";
            canRequestAgain = NO;
            break;

        case kCLAuthorizationStatusAuthorizedAlways:
            statusString = @"always";
            canRequestAgain = NO;
            break;
    }

    return @{
        @"status": statusString,
        @"canRequestAgain": @(canRequestAgain)
    };
}

#pragma mark - Current Location

- (void)getCurrentLocation:(RCTPromiseResolveBlock)resolve
                    reject:(RCTPromiseRejectBlock)reject
{
    CLAuthorizationStatus status =
        self.locationManager.authorizationStatus;

    if (status != kCLAuthorizationStatusAuthorizedWhenInUse &&
        status != kCLAuthorizationStatusAuthorizedAlways) {

        reject(
            @"LOCATION_PERMISSION_DENIED",
            @"Location permission has not been granted.",
            nil
        );

        return;
    }

    self.currentLocationResolve = resolve;
    self.currentLocationReject = reject;

    [self.locationManager requestLocation];
}

#pragma mark - Tracking

- (void)startTracking:(JS::NativeLocationManager::LocationOptions &)options
              resolve:(RCTPromiseResolveBlock)resolve
               reject:(RCTPromiseRejectBlock)reject
{
    CLAuthorizationStatus status =
        self.locationManager.authorizationStatus;

    if (status != kCLAuthorizationStatusAuthorizedWhenInUse &&
        status != kCLAuthorizationStatusAuthorizedAlways) {

        reject(
            @"LOCATION_PERMISSION_DENIED",
            @"Location permission is required to start tracking.",
            nil
        );

        return;
    }

    NSString *accuracy = options.accuracy();

    if ([accuracy isEqualToString:@"low"]) {
        self.locationManager.desiredAccuracy =
            kCLLocationAccuracyKilometer;
    } else if ([accuracy isEqualToString:@"medium"]) {
        self.locationManager.desiredAccuracy =
            kCLLocationAccuracyHundredMeters;
    } else {
        self.locationManager.desiredAccuracy =
            kCLLocationAccuracyBest;
    }

    self.locationManager.distanceFilter =
        options.distanceFilter();

    BOOL backgroundUpdates = options.backgroundUpdates();

    if (backgroundUpdates) {
        if (status != kCLAuthorizationStatusAuthorizedAlways) {
            reject(
                @"LOCATION_ALWAYS_PERMISSION_REQUIRED",
                @"Always location permission is required for this background tracking configuration.",
                nil
            );
            return;
        }

        self.locationManager.allowsBackgroundLocationUpdates = YES;
        self.locationManager.pausesLocationUpdatesAutomatically = NO;
    } else {
        self.locationManager.allowsBackgroundLocationUpdates = NO;
    }

    self.isTracking = YES;

    [self.locationManager startUpdatingLocation];

    resolve(@YES);
}

- (void)stopTracking:(RCTPromiseResolveBlock)resolve
              reject:(RCTPromiseRejectBlock)reject
{
    [self.locationManager stopUpdatingLocation];

    self.locationManager.allowsBackgroundLocationUpdates = NO;
    self.isTracking = NO;

    resolve(@YES);
}

#pragma mark - CLLocationManagerDelegate

- (void)locationManagerDidChangeAuthorization:
    (CLLocationManager *)manager
{
    NSDictionary *result = [self permissionResult];

    [self emitOnPermissionChange:result];

    if (self.permissionResolve != nil) {
        self.permissionResolve(result);

        self.permissionResolve = nil;
        self.permissionReject = nil;
    }
}

- (void)locationManager:(CLLocationManager *)manager
     didUpdateLocations:(NSArray<CLLocation *> *)locations
{
    CLLocation *location = locations.lastObject;

    if (location == nil) {
        return;
    }

    NSDictionary *locationData = @{
        @"latitude": @(location.coordinate.latitude),
        @"longitude": @(location.coordinate.longitude),
        @"accuracy": @(location.horizontalAccuracy),
        @"altitude": @(location.altitude),
        @"speed": @(location.speed),
        @"heading": @(location.course),
        @"timestamp": @([location.timestamp timeIntervalSince1970] * 1000)
    };

    if (self.currentLocationResolve != nil) {
        self.currentLocationResolve(locationData);

        self.currentLocationResolve = nil;
        self.currentLocationReject = nil;
    }

    if (self.isTracking) {
        [self emitOnLocationUpdate:locationData];
    }
}

- (void)locationManager:(CLLocationManager *)manager
       didFailWithError:(NSError *)error
{
    NSString *message = error.localizedDescription ?: @"Unknown location error";

    [self emitOnLocationError:message];

    if (self.currentLocationReject != nil) {
        self.currentLocationReject(
            @"LOCATION_ERROR",
            message,
            error
        );

        self.currentLocationResolve = nil;
        self.currentLocationReject = nil;
    }
}

@end
