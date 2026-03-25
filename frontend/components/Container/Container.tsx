import { FC } from 'react'

import styles from './Container.module.scss'

interface Props extends Children {
  className?: string
  size: 1700 | 1300 | 1000 | 800 | 700 | 500
}

const Container: FC<Props> = ({ className, children, size }) => (
  <div className={`${styles.container} ${className || ''}`} data-size={size}>
    {children}
  </div>
)

export default Container
