import React from 'react';

interface LiquidGlassBoxProps {
  children?: React.ReactNode;
  className?: string;
  noPadding?: boolean;
}

export default function LiquidGlassBox({ children, className = '', noPadding = false }: LiquidGlassBoxProps) {
  return (
    <>
      {/* SVG Filters */}
      <svg className="absolute w-0 h-0">
        <defs>
          <filter id="rounded-bump" x="-50%" y="-50%" width="200%" height="200%">
            <feImage
              xlinkHref="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Cdefs%3E%3Cfilter id='blurTop'%3E%3CfeGaussianBlur in='SourceGraphic' stdDeviation='20' result='blurred'/%3E%3C/filter%3E%3C/defs%3E%3Crect x='0' y='0' width='400' height='400' rx='50' ry='50' fill='%23808080'/%3E%3Crect x='60' y='60' width='280' height='280' rx='40' ry='40' fill='%23FFFFFF' filter='url(%23blurTop)'/%3E%3C/svg%3E"
              result="map"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="map"
              scale="30"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      <div className={`relative rounded-md shadow-lg border border-white/20 overflow-clip pointer-events-none ${className}`}>
        {/* Background blur layer */}
        <div className="absolute inset-0 rounded-md bg-white/10 "></div>

        {/* Diagonal gradient overlay */}
        <div
          className="absolute inset-0 rounded-md pointer-events-none"
          style={{
            background: "linear-gradient(to bottom right, rgba(255,255,255,0.3), rgba(0,0,0,0.2))"
          }}
        ></div>

        {/* Optional inset border using border-image */}
        <div
          className="absolute inset-0 rounded-md border-4 border-transparent"
          style={{
            borderImage: "linear-gradient(to bottom right, #ffffff80, #00000040) 1"
          }}
        ></div>

        {/* Content layer with distortion */}
        <div 
          className="absolute inset-0 rounded-md backdrop-brightness-[110%] backdrop-saturate-150 z-10 flex items-center  justify-center p-4"
          style={{
            backdropFilter: 'url(#liquid-glass-chromatic) blur(4px) brightness(0.9) saturate(1.5)'
          }}
        >
          
        </div>

        <div className={`relative z-20 rounded-md backdrop-brightness-[90%] backdrop-blur backdrop-saturate-150 pointer-events-auto ${noPadding ? '' : 'p-6'}`}>
          {children}
        </div>
      </div>
    </>
  )
}
