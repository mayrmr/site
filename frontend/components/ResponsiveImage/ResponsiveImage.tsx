import Image, { ImageProps, StaticImageData } from 'next/image'
import { FC } from 'react'

import styles from './ResponsiveImage.module.scss'

interface Props extends Omit<ImageProps, 'src' | 'alt' | 'width' | 'height'> {
  src?: string | StaticImageData
  mobileSrc?: string | StaticImageData
  alt?: string
  width: number
  height: number
}

const ResponsiveImage: FC<Props> = ({
  src,
  mobileSrc,
  alt,
  width,
  height,
  className,
  ...rest
}) => {
  // If no mobile src provided, return image with sizes attr
  if (src && !mobileSrc) {
    return (
      <Image
        {...rest}
        src={src}
        alt={alt || ''}
        width={width}
        height={height}
        sizes='(min-width: 1001px) 1920px, (max-width: 1000px) 400px'
        className={`${styles.image} ${className || ''}`}
      />
    )
  }

  // if src and mobile src provided, return two images, one for each device
  return (
    <>
      <Image
        {...rest}
        src={src || mobileSrc || ''}
        alt={alt || ''}
        width={width}
        height={height}
        data-type='desktop'
        className={`${styles.image} ${className || ''}`}
      />

      <Image
        {...rest}
        src={mobileSrc || src || ''}
        alt={alt || ''}
        width={400}
        height={Math.round((400 * height) / width)}
        data-type='mobile'
        className={`${styles.image} ${className || ''}`}
      />
    </>
  )
}

export default ResponsiveImage
