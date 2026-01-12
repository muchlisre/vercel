import React from 'react'
import { Navigation } from 'lucide-react'
import { cn } from '@/lib/utils'

interface CompassProps {
  heading: number | null
  qibla: number | null
}

const Compass: React.FC<CompassProps> = ({ heading, qibla }) => {
  const rotation = heading !== null ? -heading : 0
  const qiblaRotation = qibla !== null ? qibla : 0

  return (
    <div className="relative w-64 h-64 mx-auto my-8">
      {/* Compass Circle */}
      <div
        className="absolute inset-0 w-full h-full border-4 border-gray-300 rounded-full bg-white shadow-lg transition-transform duration-300 ease-out"
        style={{ transform: `rotate(${rotation}deg)` }}
      >
        {/* Cardinal Points */}
        <div className="absolute top-2 left-1/2 transform -translate-x-1/2 font-bold text-gray-800">N</div>
        <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 font-bold text-gray-500">S</div>
        <div className="absolute left-2 top-1/2 transform -translate-y-1/2 font-bold text-gray-500">W</div>
        <div className="absolute right-2 top-1/2 transform -translate-y-1/2 font-bold text-gray-500">E</div>

        {/* Ticks */}
        <div className="absolute top-0 left-1/2 w-0.5 h-3 bg-gray-400 transform -translate-x-1/2"></div>
        <div className="absolute bottom-0 left-1/2 w-0.5 h-3 bg-gray-400 transform -translate-x-1/2"></div>
        <div className="absolute left-0 top-1/2 w-3 h-0.5 bg-gray-400 transform -translate-y-1/2"></div>
        <div className="absolute right-0 top-1/2 w-3 h-0.5 bg-gray-400 transform -translate-y-1/2"></div>

        {/* Qibla Indicator (Needle) */}
        {qibla !== null && (
          <div
            className="absolute top-1/2 left-1/2 w-1 h-1/2 origin-bottom transition-transform duration-500 ease-out z-10"
            style={{ transform: `translateX(-50%) translateY(-100%) rotate(${qiblaRotation}deg)` }}
          >
            <div className="w-full h-full flex flex-col items-center justify-start">
              <div className="w-4 h-4 bg-green-500 rounded-full mb-1 shadow-sm"></div>
              <div className="w-1 flex-1 bg-green-500 opacity-50"></div>
            </div>
            {/* Ka'bah Icon or label could go here */}
            <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 whitespace-nowrap bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full border border-green-200 shadow-sm font-medium">
              Ka'bah
            </div>
          </div>
        )}
      </div>

      {/* Center Pin */}
      <div className="absolute top-1/2 left-1/2 w-4 h-4 bg-gray-800 rounded-full transform -translate-x-1/2 -translate-y-1/2 z-20 shadow-md border-2 border-white"></div>

      {/* Static Indicator for Device Heading (Current Facing) */}
      <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 text-red-500 z-30">
        <Navigation className="w-8 h-8 fill-current rotate-180" />
      </div>
    </div>
  )
}

export default Compass
