'use client'

import { useEffect } from 'react'
import { MotionConfig } from 'motion/react'

export default function MotionProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    document.documentElement.classList.add('motion-ready')
  }, [])
  return (
    <MotionConfig reducedMotion="user" transition={{ type: 'spring', stiffness: 260, damping: 30 }}>
      {children}
    </MotionConfig>
  )
}
