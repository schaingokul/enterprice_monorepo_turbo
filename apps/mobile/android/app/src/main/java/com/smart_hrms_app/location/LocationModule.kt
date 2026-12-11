
package smart_hrms_app.location

import android.Manifest
import android.content.Context
import android.content.pm.PackageManager
import android.location.Criteria
import android.location.Location
import android.location.LocationListener
import android.location.LocationManager
import android.os.Build
import android.os.Handler
import android.os.Looper

import androidx.core.content.ContextCompat

import com.facebook.fbreact.specs.NativeLocationManagerSpec
import com.facebook.react.bridge.Arguments
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReadableMap
import com.facebook.react.bridge.WritableMap
import com.facebook.react.modules.core.PermissionAwareActivity
import com.facebook.react.modules.core.PermissionListener

class LocationModule(
    private val context: ReactApplicationContext
) : NativeLocationManagerSpec(context) {

    companion object {
        private const val PERMISSION_REQUEST_CODE = 7812
        private const val LOCATION_TIMEOUT = 20_000L
        private const val DEFAULT_INTERVAL = 5_000L
        private const val DEFAULT_DISTANCE_FILTER = 10f
    }

    private val locationManager =
        context.getSystemService(Context.LOCATION_SERVICE) as LocationManager

    private val handler = Handler(Looper.getMainLooper())

    private var trackingListener: LocationListener? = null
    private var oneShotListener: LocationListener? = null

    private var timeoutRunnable: Runnable? = null
    private var pendingPromise: Promise? = null

    private var permissionPromise: Promise? = null
    private var pendingPermissionLevel: String? = null

    // ---------------------------------------------------------
    // MODULE NAME
    // ---------------------------------------------------------

    override fun getName(): String = NAME

    // ---------------------------------------------------------
    // PERMISSION HELPERS
    // ---------------------------------------------------------

    private fun hasFinePermission(): Boolean {
        return ContextCompat.checkSelfPermission(
            context,
            Manifest.permission.ACCESS_FINE_LOCATION
        ) == PackageManager.PERMISSION_GRANTED
    }

    private fun hasCoarsePermission(): Boolean {
        return ContextCompat.checkSelfPermission(
            context,
            Manifest.permission.ACCESS_COARSE_LOCATION
        ) == PackageManager.PERMISSION_GRANTED
    }

    private fun hasForegroundPermission(): Boolean {
        return hasFinePermission() || hasCoarsePermission()
    }

    private fun hasBackgroundPermission(): Boolean {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.Q) {
            return hasForegroundPermission()
        }

        return ContextCompat.checkSelfPermission(
            context,
            Manifest.permission.ACCESS_BACKGROUND_LOCATION
        ) == PackageManager.PERMISSION_GRANTED
    }

    private fun hasPermission(): Boolean {
        return hasForegroundPermission()
    }

    private fun permissionResult(): WritableMap {
        val foregroundGranted = hasForegroundPermission()
        val backgroundGranted = hasBackgroundPermission()

        val status = when {
            backgroundGranted -> "always"
            foregroundGranted -> "whenInUse"
            else -> "denied"
        }

        return Arguments.createMap().apply {
            putString("status", status)
            putBoolean(
                "canRequestAgain",
                foregroundGranted || !isPermissionPermanentlyDenied()
            )
        }
    }

    private fun isPermissionPermanentlyDenied(): Boolean {
        val activity = context.currentActivity
            ?: return false

        return !activity.shouldShowRequestPermissionRationale(
            Manifest.permission.ACCESS_FINE_LOCATION
        ) && !activity.shouldShowRequestPermissionRationale(
            Manifest.permission.ACCESS_COARSE_LOCATION
        )
    }

    private fun emitPermissionChange() {
        if (context.hasActiveReactInstance()) {
            emitOnPermissionChange(permissionResult())
        }
    }

    // ---------------------------------------------------------
    // REQUEST PERMISSION
    // ---------------------------------------------------------

    override fun requestPermission(
        level: String,
        promise: Promise
    ) {
        if (level != "whenInUse" && level != "always") {
            promise.reject(
                "INVALID_PERMISSION_LEVEL",
                "Permission level must be whenInUse or always"
            )
            return
        }

        if (level == "whenInUse" && hasForegroundPermission()) {
            promise.resolve(permissionResult())
            return
        }

        if (level == "always" && hasBackgroundPermission()) {
            promise.resolve(permissionResult())
            return
        }

        if (permissionPromise != null) {
            promise.reject(
                "PERMISSION_REQUEST_IN_PROGRESS",
                "Another permission request is already running"
            )
            return
        }

        val activity = context.currentActivity as? PermissionAwareActivity

        if (activity == null) {
            promise.reject(
                "ACTIVITY_NOT_AVAILABLE",
                "Cannot request location permission without an active activity"
            )
            return
        }

        permissionPromise = promise
        pendingPermissionLevel = level

        val permissions = mutableListOf(
            Manifest.permission.ACCESS_FINE_LOCATION,
            Manifest.permission.ACCESS_COARSE_LOCATION
        )

        // Request background permission only after foreground permission.
        if (
            level == "always" &&
            Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q &&
            hasForegroundPermission()
        ) {
            permissions.clear()
            permissions.add(
                Manifest.permission.ACCESS_BACKGROUND_LOCATION
            )
        }

        try {
            activity.requestPermissions(
                permissions.toTypedArray(),
                PERMISSION_REQUEST_CODE,
                permissionListener
            )
        } catch (exception: Exception) {
            permissionPromise?.reject(
                "PERMISSION_REQUEST_FAILED",
                exception.message,
                exception
            )

            permissionPromise = null
            pendingPermissionLevel = null
        }
    }

    private val permissionListener = PermissionListener {
            requestCode,
            _,
            _ ->

        if (requestCode != PERMISSION_REQUEST_CODE) {
            false
        } else {
            val promise = permissionPromise
            val level = pendingPermissionLevel

            permissionPromise = null
            pendingPermissionLevel = null

            if (promise != null && level != null) {
                if (!hasForegroundPermission()) {
                    promise.reject(
                        "PERMISSION_DENIED",
                        "Location permission was not granted"
                    )
                } else if (
                    level == "always" &&
                    !hasBackgroundPermission()
                ) {
                    promise.reject(
                        "BACKGROUND_PERMISSION_DENIED",
                        "Foreground permission granted, but background permission was not granted"
                    )
                } else {
                    promise.resolve(permissionResult())
                }

                emitPermissionChange()
            }

            true
        }
    }

    // ---------------------------------------------------------
    // GET PERMISSION STATUS
    // ---------------------------------------------------------

    override fun getPermissionStatus(promise: Promise) {
        try {
            promise.resolve(permissionResult())
        } catch (exception: Exception) {
            promise.reject(
                "PERMISSION_STATUS_ERROR",
                exception.message,
                exception
            )
        }
    }

    // ---------------------------------------------------------
    // LOCATION PROVIDER
    // ---------------------------------------------------------

    private fun getProvider(accuracyLevel: String = "high"): String? {

    val criteria = Criteria().apply {
        this.accuracy = when (accuracyLevel.lowercase()) {
            "low", "balanced" -> Criteria.ACCURACY_COARSE
            else -> Criteria.ACCURACY_FINE
        }
    }

    return try {
        locationManager.getBestProvider(criteria, true)
            ?: if (
                locationManager.isProviderEnabled(
                    LocationManager.NETWORK_PROVIDER
                )
            ) {
                LocationManager.NETWORK_PROVIDER
            } else {
                null
            }
    } catch (exception: SecurityException) {
        null
    }
}

    // ---------------------------------------------------------
    // LOCATION DATA CONVERSION
    // ---------------------------------------------------------

    private fun locationToMap(location: Location): WritableMap {
        return Arguments.createMap().apply {

            putDouble("latitude", location.latitude)

            putDouble("longitude", location.longitude)

            putDouble(
                "accuracy",
                location.accuracy.toDouble()
            )

            putDouble(
                "altitude",
                location.altitude
            )

            putDouble(
                "speed",
                location.speed.toDouble()
            )

            putDouble(
                "heading",
                location.bearing.toDouble()
            )

            putDouble(
                "timestamp",
                location.time.toDouble()
            )
        }
    }

    // ---------------------------------------------------------
    // LOCATION CLEANUP HELPERS
    // ---------------------------------------------------------

    private fun removeOneShotUpdates() {
        oneShotListener?.let {
            try {
                locationManager.removeUpdates(it)
            } catch (_: SecurityException) {
            }
        }

        oneShotListener = null

        timeoutRunnable?.let {
            handler.removeCallbacks(it)
        }

        timeoutRunnable = null
    }

    private fun stopTrackingInternal() {
        trackingListener?.let {
            try {
                locationManager.removeUpdates(it)
            } catch (_: SecurityException) {
            }
        }

        trackingListener = null
    }

    private fun cancelPendingLocationRequest() {
        removeOneShotUpdates()

        pendingPromise?.reject(
            "LOCATION_CANCELLED",
            "Previous location request was replaced"
        )

        pendingPromise = null
    }

    // ---------------------------------------------------------
    // GET CURRENT LOCATION
    // ---------------------------------------------------------

    override fun getCurrentLocation(promise: Promise) {

        if (!hasPermission()) {
            promise.reject(
                "PERMISSION_DENIED",
                "Location permission not granted"
            )
            return
        }

        val provider = getProvider()

        if (provider == null) {
            promise.reject(
                "LOCATION_DISABLED",
                "Location services are disabled"
            )
            return
        }

        cancelPendingLocationRequest()

        pendingPromise = promise

        val listener = object : LocationListener {

            override fun onLocationChanged(location: Location) {

                pendingPromise?.resolve(
                    locationToMap(location)
                )

                pendingPromise = null

                removeOneShotUpdates()
            }

            override fun onProviderDisabled(provider: String) {

                pendingPromise?.reject(
                    "LOCATION_DISABLED",
                    "Location provider disabled"
                )

                pendingPromise = null

                removeOneShotUpdates()
            }
        }

        oneShotListener = listener

        timeoutRunnable = Runnable {

            pendingPromise?.reject(
                "LOCATION_TIMEOUT",
                "Unable to retrieve location within 20 seconds"
            )

            pendingPromise = null

            removeOneShotUpdates()
        }

        try {

            locationManager.requestLocationUpdates(
                provider,
                1000L,
                0f,
                listener,
                Looper.getMainLooper()
            )

            handler.postDelayed(
                timeoutRunnable!!,
                LOCATION_TIMEOUT
            )

        } catch (exception: SecurityException) {

            pendingPromise = null

            removeOneShotUpdates()

            promise.reject(
                "PERMISSION_DENIED",
                exception.message,
                exception
            )

        } catch (exception: Exception) {

            pendingPromise = null

            removeOneShotUpdates()

            promise.reject(
                "LOCATION_ERROR",
                exception.message,
                exception
            )
        }
    }

    // ---------------------------------------------------------
    // START TRACKING
    // ---------------------------------------------------------

    override fun startTracking(
        options: ReadableMap,
        promise: Promise
    ) {

        if (!hasPermission()) {

            promise.reject(
                "PERMISSION_DENIED",
                "Location permission not granted"
            )

            emitOnLocationError(
                "Location permission not granted"
            )

            return
        }

        val backgroundUpdates =
            options.getBooleanSafe("backgroundUpdates", false)

        if (backgroundUpdates && !hasBackgroundPermission()) {

            promise.reject(
                "BACKGROUND_PERMISSION_DENIED",
                "Background location permission is required"
            )

            emitOnLocationError(
                "Background location permission is required"
            )

            return
        }

        stopTrackingInternal()

        val accuracy = options.getStringSafe(
            "accuracy",
            "high"
        )

        val provider = getProvider(accuracy)

        if (provider == null) {

            promise.reject(
                "LOCATION_DISABLED",
                "Location services are disabled"
            )

            emitOnLocationError(
                "Location services are disabled"
            )

            return
        }

        val distanceFilter = options.getDoubleSafe(
            "distanceFilter",
            DEFAULT_DISTANCE_FILTER.toDouble()
        ).toFloat().coerceAtLeast(0f)

        // The current TypeScript specification does not expose
        // an interval property, so use the native default.
        val interval = DEFAULT_INTERVAL

        val listener = object : LocationListener {

            override fun onLocationChanged(location: Location) {

                if (context.hasActiveReactInstance()) {
                    emitOnLocationUpdate(
                        locationToMap(location)
                    )
                }
            }

            override fun onProviderDisabled(provider: String) {

                if (context.hasActiveReactInstance()) {
                    emitOnLocationError(
                        "Location provider disabled"
                    )
                }
            }
        }

        trackingListener = listener

        try {

            locationManager.requestLocationUpdates(
                provider,
                interval,
                distanceFilter,
                listener,
                Looper.getMainLooper()
            )

            promise.resolve(true)

        } catch (exception: SecurityException) {

            trackingListener = null

            promise.reject(
                "PERMISSION_DENIED",
                exception.message,
                exception
            )

            emitOnLocationError(
                exception.message ?: "Location permission denied"
            )

        } catch (exception: Exception) {

            trackingListener = null

            promise.reject(
                "TRACKING_ERROR",
                exception.message,
                exception
            )

            emitOnLocationError(
                exception.message ?: "Unable to start location tracking"
            )
        }
    }

    // ---------------------------------------------------------
    // STOP TRACKING
    // ---------------------------------------------------------

    override fun stopTracking(promise: Promise) {

        try {

            stopTrackingInternal()

            promise.resolve(true)

        } catch (exception: Exception) {

            promise.reject(
                "STOP_TRACKING_ERROR",
                exception.message,
                exception
            )
        }
    }

    // ---------------------------------------------------------
    // SAFE READABLE MAP HELPERS
    // ---------------------------------------------------------

    private fun ReadableMap.getStringSafe(
        key: String,
        defaultValue: String
    ): String {

        return if (
            hasKey(key) &&
            !isNull(key)
        ) {
            getString(key) ?: defaultValue
        } else {
            defaultValue
        }
    }

    private fun ReadableMap.getDoubleSafe(
        key: String,
        defaultValue: Double
    ): Double {

        return if (
            hasKey(key) &&
            !isNull(key)
        ) {
            getDouble(key)
        } else {
            defaultValue
        }
    }

    private fun ReadableMap.getBooleanSafe(
        key: String,
        defaultValue: Boolean
    ): Boolean {

        return if (
            hasKey(key) &&
            !isNull(key)
        ) {
            getBoolean(key)
        } else {
            defaultValue
        }
    }

    // ---------------------------------------------------------
    // MODULE INVALIDATION / CLEANUP
    // ---------------------------------------------------------

    override fun invalidate() {

        stopTrackingInternal()

        removeOneShotUpdates()

        pendingPromise?.reject(
            "MODULE_DESTROYED",
            "Location module was destroyed"
        )

        pendingPromise = null

        permissionPromise?.reject(
            "MODULE_DESTROYED",
            "Location module was destroyed"
        )

        permissionPromise = null
        pendingPermissionLevel = null

        super.invalidate()
    }
}
