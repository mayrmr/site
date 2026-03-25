import { RefObject, useEffect, useState } from 'react'

export const useVisible = (ref: RefObject<HTMLDivElement>) => {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      const isIntersecting =
        entry.boundingClientRect.top < (entry.rootBounds?.bottom || 0)

      setVisible((oldState) => isIntersecting || oldState)
    })

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => {
      observer.disconnect()
    }
  }, [ref])

  return visible
}
