import { useCallback, useEffect, useState } from 'react'

export const useDevice = () => {
  const [device, setDevice] = useState<'mobile' | 'desktop'>()

  const handler = useCallback(() => {
    setDevice(window.innerWidth > 1000 ? 'desktop' : 'mobile')
  }, [])

  useEffect(() => {
    handler()
    window.addEventListener('resize', handler)

    return () => {
      window.removeEventListener('resize', handler)
    }
  }, [handler])

  return device
}
