interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl'
  className?: string
  glow?: boolean
}

const sizeClasses = {
  sm: 'text-2xl',
  md: 'text-4xl',
  lg: 'text-6xl',
  xl: 'text-8xl',
}

export default function Logo({ size = 'lg', className = '', glow = true }: LogoProps) {
  return (
    <h1
      className={`font-blogh ${sizeClasses[size]} font-bold text-razer-green ${className}`}
      style={{
        fontFamily: "'Orbitron', 'Rajdhani', sans-serif",
        textShadow: glow ? '0 0 10px #39FF14, 0 0 20px #39FF14, 0 0 40px #39FF14' : 'none'
      }}
    >
      AHDER
    </h1>
  )
}
