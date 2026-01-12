import { useState, useEffect } from 'react'
import Compass from '@/components/Compass'
import { MapPin, RotateCcw, AlertCircle, Loader2, Compass as CompassIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Coordinates {
  latitude: number
  longitude: number
}

interface QiblaData {
  direction: number
  coordinates: Coordinates
  kabah: Coordinates
}

export default function Home() {
  const [coords, setCoords] = useState<Coordinates | null>(null)
  const [qiblaData, setQiblaData] = useState<QiblaData | null>(null)
  const [heading, setHeading] = useState<number | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [permissionGranted, setPermissionGranted] = useState(false)

  const getLocation = () => {
    setLoading(true)
    setError(null)

    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser')
      setLoading(false)
      return
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords
        setCoords({ latitude, longitude })
        fetchQiblaDirection(latitude, longitude)
      },
      (err) => {
        setLoading(false)
        setError(getErrorMessage(err))
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    )
  }

  const getErrorMessage = (err: GeolocationPositionError) => {
    switch (err.code) {
      case err.PERMISSION_DENIED:
        return 'User denied the request for Geolocation.'
      case err.POSITION_UNAVAILABLE:
        return 'Location information is unavailable.'
      case err.TIMEOUT:
        return 'The request to get user location timed out.'
      default:
        return 'An unknown error occurred.'
    }
  }

  const fetchQiblaDirection = async (lat: number, lng: number) => {
    try {
      const response = await fetch('/api/qibla/calculate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ latitude: lat, longitude: lng }),
      })

      if (!response.ok) {
        throw new Error('Failed to fetch Qibla direction')
      }

      const data = await response.json()
      if (data.success) {
        setQiblaData(data.data)
      } else {
        throw new Error(data.error || 'Unknown API error')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to connect to API')
    } finally {
      setLoading(false)
    }
  }

  const requestCompassPermission = async () => {
    if (typeof (DeviceOrientationEvent as any).requestPermission === 'function') {
      try {
        const permissionState = await (DeviceOrientationEvent as any).requestPermission()
        if (permissionState === 'granted') {
          setPermissionGranted(true)
        } else {
          setError('Compass permission denied')
        }
      } catch (err) {
        console.error(err)
        // Fallback for non-iOS or older browsers
        setPermissionGranted(true)
      }
    } else {
      // Non-iOS devices usually don't need explicit permission
      setPermissionGranted(true)
    }
  }

  useEffect(() => {
    const handleOrientation = (event: DeviceOrientationEvent) => {
      if (event.alpha !== null) {
        // alpha is the direction the device is pointing, in degrees
        // 0 is North, 90 is East, etc. (on Android usually)
        // iOS webkitCompassHeading might be needed
        let heading = event.alpha
        
        // specific for iOS
        if ((event as any).webkitCompassHeading) {
            heading = (event as any).webkitCompassHeading
        } else {
             // Basic alpha correction for Android (absolute orientation)
             // This is simplified; real implementation needs 'deviceorientationabsolute' or careful calibration
             heading = 360 - heading; 
        }
        
        setHeading(heading)
      }
    }

    if (permissionGranted) {
      window.addEventListener('deviceorientation', handleOrientation, true)
    }

    return () => {
      window.removeEventListener('deviceorientation', handleOrientation, true)
    }
  }, [permissionGranted])

  // Initial load
  useEffect(() => {
    // Check if we need permission button (iOS 13+)
    if (typeof (DeviceOrientationEvent as any).requestPermission !== 'function') {
        setPermissionGranted(true);
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-10 px-4">
      <header className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-800 flex items-center justify-center gap-2">
          <CompassIcon className="w-8 h-8 text-green-600" />
          Qibla Finder
        </h1>
        <p className="text-gray-500 mt-2">Find the direction to the Ka'bah</p>
      </header>

      <main className="w-full max-w-md bg-white rounded-2xl shadow-xl p-6 transition-all duration-300">
        
        {/* Error Display */}
        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex items-start gap-2 animate-in fade-in slide-in-from-top-4">
            <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <p className="text-sm">{error}</p>
          </div>
        )}

        {/* Compass Visualization */}
        <div className="bg-gray-100 rounded-xl p-4 mb-6 flex justify-center">
            {qiblaData ? (
                 <Compass heading={heading} qibla={qiblaData.direction} />
            ) : (
                <div className="w-64 h-64 flex items-center justify-center text-gray-400 border-2 border-dashed border-gray-300 rounded-full">
                    <span className="text-sm">Location required</span>
                </div>
            )}
        </div>

        {/* Info Cards */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
            <div className="text-blue-500 text-xs font-semibold uppercase tracking-wider mb-1">Your Location</div>
            <div className="text-gray-900 font-medium truncate">
                {coords ? `${coords.latitude.toFixed(4)}°` : '--'}
            </div>
            <div className="text-gray-900 font-medium truncate">
                {coords ? `${coords.longitude.toFixed(4)}°` : '--'}
            </div>
          </div>
          <div className="bg-green-50 p-4 rounded-xl border border-green-100">
            <div className="text-green-500 text-xs font-semibold uppercase tracking-wider mb-1">Qibla Angle</div>
            <div className="text-gray-900 font-bold text-xl">
                {qiblaData ? `${qiblaData.direction.toFixed(1)}°` : '--'}
            </div>
            <div className="text-xs text-green-700 mt-1">from North</div>
          </div>
        </div>

        {/* Controls */}
        <div className="space-y-3">
          <button
            onClick={getLocation}
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2 shadow-sm disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? (
                <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Getting Location...
                </>
            ) : (
                <>
                    <MapPin className="w-5 h-5" />
                    {coords ? 'Update Location' : 'Get My Location'}
                </>
            )}
          </button>

          {!permissionGranted && typeof (DeviceOrientationEvent as any).requestPermission === 'function' && (
              <button
                onClick={requestCompassPermission}
                className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                  <RotateCcw className="w-5 h-5" />
                  Enable Compass
              </button>
          )}
        </div>

        {/* Footer Info */}
        <div className="mt-6 text-center text-xs text-gray-400">
            Ensure GPS is enabled and allow location access.
            <br />
            For best compass accuracy, move your phone in a figure-8 motion.
        </div>
      </main>
    </div>
  )
}
