import { FC } from 'react'

import type { ResultOf } from '@/graphql/client'
import type { ImageAndChecklistFragment } from '@/graphql/queries/fragments'

import Heading from '@/components/Heading/Heading'
import ResponsiveImage from '@/components/ResponsiveImage/ResponsiveImage'

import CheckIcon from '@/icons/Check'

import styles from './ImageAndChecklist.module.scss'

type Props = ResultOf<typeof ImageAndChecklistFragment>

const ImageAndChecklist: FC<Props> = ({ title, image, columnCount, list }) => (
  <section className={styles.wrapper}>
    <div className={styles.left}>
      <ResponsiveImage
        src={image.data?.attributes?.url}
        width={950}
        height={450}
        className={styles.image}
      />
    </div>
    <div className={styles.right}>
      <Heading subtitle={title} />
      <ul className={styles.list} data-columns={columnCount}>
        {list?.map((l, i) => (
          <li key={i} className={styles.listItem}>
            <CheckIcon className={styles.listIcon} width={22} />
            <span dangerouslySetInnerHTML={{ __html: l?.label || '' }} />
          </li>
        ))}
      </ul>
    </div>
  </section>
)

export default ImageAndChecklist
