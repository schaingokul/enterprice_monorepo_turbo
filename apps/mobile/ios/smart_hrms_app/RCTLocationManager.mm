
#import "RCTLocationManager.h"

#import <CoreLocation/CoreLocation.h>
#import <React/RCTLog.h>
#import <memory>

@interface RCTLocationManager () <CLLocationManagerDelegate>

@property (nonatomic, strong) CLLocationManager *locationManager;

@property (nonatomic, copy) RCTPromiseResolveBlock permissionResolve;
@property (nonatomic, copy) RCTPromiseRejectBlock permissionReject;

@property (nonatomic, copy) RCTPromiseResolveBlock currentLocationResolve;
@property (nonatomic, copy) RCTPromiseRejectBlock currentLocationReject;

@property (nonatomic, assign) BOOL isTracking;
@property (nonatomic, assign) BOOL pendingAlwaysRequest;

@end

@implementation RCTLocationManager

RCT_EXPORT_MODULE(NativeLocationManager)

- (std::shared_ptr<facebook::react::TurboModule>)getTurboModule:
    (const facebook::react::ObjCTurboModule::InitParams &)params
{
    return std::make_shared<facebook::react::NativeLocationManagerSpecJSI>(params);
}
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
        _pendingAlwaysRequest = NO;
    }

    return self;
}

#pragma mark - Permission

- (void)requestPermission:(NSString *)level
                  resolve:(RCTPromiseResolveBlock)resolve
                   reject:(RCTPromiseRejectBlock)reject
{
    if (![level isEqualToString:@"whenInUse"] &&
        ![level isEqualToString:@"always"]) {

        reject(
            @"INVALID_PERMISSION_LEVEL",
            @"Permission level must be whenInUse or always.",
            nil
        );
        return;
    }

    CLAuthorizationStatus status =
        self.locationManager.authorizationStatus;

    self.permissionResolve = resolve;
    self.permissionReject = reject;

    if ([level isEqualToString:@"whenInUse"]) {

        switch (status) {
            case kCLAuthorizationStatusNotDetermined:
                [self.locationManager requestWhenInUseAuthorization];
                return;

            default:
                [self completePermissionRequest];
                return;
        }
    }

    // Always permission requested.

    switch (status) {

        case kCLAuthorizationStatusNotDetermined:
            self.pendingAlwaysRequest = YES;
            [self.locationManager requestWhenInUseAuthorization];
            return;

        case kCLAuthorizationStatusAuthorizedWhenInUse:
            self.pendingAlwaysRequest = YES;
            [self.locationManager requestAlwaysAuthorization];
            return;

        default:
            [self completePermissionRequest];
            return;
    }
}

- (void)completePermissionRequest
{
    if (self.permissionResolve == nil) {
        return;
    }

    NSDictionary *result = [self permissionResult];

    self.permissionResolve(result);

    self.permissionResolve = nil;
    self.permissionReject = nil;
    self.pendingAlwaysRequest = NO;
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
            break;

        case kCLAuthorizationStatusAuthorizedAlways:
            statusString = @"always";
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
                @"Always location permission is required for background tracking.",
                nil
            );
            return;
        }

        self.locationManager.allowsBackgroundLocationUpdates = YES;
        self.locationManager.pausesLocationUpdatesAutomatically = NO;

    } else {

        self.locationManager.allowsBackgroundLocationUpdates = NO;
        self.locationManager.pausesLocationUpdatesAutomatically = YES;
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

    if (_eventEmitterCallback) {
        [self emitOnPermissionChange:[self permissionResult]];
    }
    // [self emitOnPermissionChange:result];

    if (self.pendingAlwaysRequest &&
        manager.authorizationStatus == kCLAuthorizationStatusAuthorizedWhenInUse) {

        // The first authorization stage succeeded.
        // Now request Always authorization.
        [manager requestAlwaysAuthorization];
        return;
    }

    if (self.permissionResolve != nil) {

        // Resolve only when the requested permission stage is complete.
        if (self.pendingAlwaysRequest &&
            manager.authorizationStatus == kCLAuthorizationStatusNotDetermined) {
            return;
        }

        [self completePermissionRequest];
    }
}

- (void)locationManager:(CLLocationManager *)manager
     didUpdateLocations:(NSArray<CLLocation *> *)locations
{
    CLLocation *location = locations.lastObject;

    if (location == nil || location.horizontalAccuracy < 0) {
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

    if (self.isTracking && _eventEmitterCallback) {
        [self emitOnLocationUpdate:locationData];
    }
}

- (void)locationManager:(CLLocationManager *)manager
       didFailWithError:(NSError *)error
{
    NSString *message =
        error.localizedDescription ?: @"Unknown location error";

if (_eventEmitterCallback) {
    [self emitOnLocationError:message];
}
    // [self emitOnLocationError:message];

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
