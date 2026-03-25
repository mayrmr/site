import { FC } from 'react'

import type { graphql } from '@/graphql/client'

import styles from './ThemeContainer.module.scss'

interface Props extends Children {
  theme?: {
    background: ReturnType<
      typeof graphql.scalar<'ENUM_COMPONENTGENERALTHEME_BACKGROUND'>
    > | null
  } | null
}

const colorMap = {
  Branco: 'white',
  Cinza: 'gray',
  Escuro: 'dark',
}

const ThemeContainer: FC<Props> = ({ children, theme }) => (
  <div
    className={styles.wrapper}
    data-theme={colorMap[theme?.background || 'Branco']}
  >
    {children}
  </div>
)

export default ThemeContainer
