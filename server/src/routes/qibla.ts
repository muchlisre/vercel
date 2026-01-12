import { Router, type Request, type Response } from 'express'

const router = Router()

const KABAH_LAT = 21.4225
const KABAH_LNG = 39.8262

function toRadians(degrees: number): number {
  return degrees * (Math.PI / 180)
}

function toDegrees(radians: number): number {
  return radians * (180 / Math.PI)
}

function calculateQiblaDirection(latitude: number, longitude: number): number {
  const phi1 = toRadians(latitude)
  const phi2 = toRadians(KABAH_LAT)
  const deltaLambda = toRadians(KABAH_LNG - longitude)

  const y = Math.sin(deltaLambda) * Math.cos(phi2)
  const x =
    Math.cos(phi1) * Math.sin(phi2) -
    Math.sin(phi1) * Math.cos(phi2) * Math.cos(deltaLambda)

  let qibla = toDegrees(Math.atan2(y, x))
  return (qibla + 360) % 360
}

/**
 * Calculate Qibla Direction
 * POST /api/qibla/calculate
 * Body: { latitude: number, longitude: number }
 */
router.post('/calculate', async (req: Request, res: Response): Promise<void> => {
  try {
    const { latitude, longitude } = req.body

    if (latitude === undefined || longitude === undefined) {
      res.status(400).json({
        success: false,
        error: 'Latitude and longitude are required',
      })
      return
    }

    const direction = calculateQiblaDirection(Number(latitude), Number(longitude))

    res.status(200).json({
      success: true,
      data: {
        direction,
        coordinates: {
          latitude,
          longitude,
        },
        kabah: {
          latitude: KABAH_LAT,
          longitude: KABAH_LNG,
        },
      },
    })
  } catch (error) {
    console.error('Qibla calculation error:', error)
    res.status(500).json({
      success: false,
      error: 'Internal server error',
    })
  }
})

export default router
