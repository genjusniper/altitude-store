import './globals.css'
import { Inter } from 'next/font/google'
import CommandMenu from '@/components/ui/CommandMenu'
import CyberGrid from '@/components/ui/CyberGrid'
import SmoothScroll from '@/components/ui/SmoothScroll'
import Spotlight from '@/components/ui/Spotlight'
import LiquidTransition from '@/components/ui/LiquidTransition'
import ThermalSwitch from '@/components/ui/ThermalSwitch'
import WeatherSystem from '@/components/ui/WeatherSystem'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'ALTITUDE | Techwear',
  description: 'Engineered for the peaks, refined for the streets.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.className}>
      <body>
        <SmoothScroll>
          <LiquidTransition />
          <Spotlight />
          <CyberGrid />
          <WeatherSystem />
          <ThermalSwitch />
          <CommandMenu />
          {children}
        </SmoothScroll>
      </body>
    </html>
  )
}

