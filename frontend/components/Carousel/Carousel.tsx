'use client'

import { FC } from 'react'
import MultiCarousel from 'react-multi-carousel'
import type { CarouselProps } from 'react-multi-carousel'

import './Carousel.scss'

interface Props extends Children {
  showDots?: boolean
  autoPlay?: boolean
  showArrows?: boolean
  responsive: CarouselProps['responsive']
  className?: string
  itemClassName?: string
  containerClassName?: string
}

const Carousel: FC<Props> = ({
  children,
  showDots,
  autoPlay,
  showArrows,
  responsive,
  className,
  itemClassName,
  containerClassName,
}) => (
  <MultiCarousel
    ssr
    infinite
    showDots={showDots}
    responsive={responsive}
    itemClass={itemClassName}
    className={className}
    autoPlay={autoPlay}
    containerClass={containerClassName}
    customLeftArrow={showArrows ? undefined : <></>}
    customRightArrow={showArrows ? undefined : <></>}
  >
    {children}
  </MultiCarousel>
)

export default Carousel
