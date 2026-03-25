import { FC } from 'react'

import BuildingIcon from '@/icons/Building'
import CalendarIcon from '@/icons/Calendar'
import GenderIcon from '@/icons/Gender'
import LocationIcon from '@/icons/Location'
import MoneyIcon from '@/icons/Money'
import PaperIcon from '@/icons/Paper'
import SuitcaseIcon from '@/icons/Suitcase'
import UserIcon from '@/icons/User'

import styles from './InfoIcons.module.scss'

export interface Props {
  suitcase?: string
  paper?: string
  building?: string
  money?: string | null
  location?: string
  user?: string
  gender?: string | null
  calendar?: string | null
}

const InfoIcons: FC<Props> = ({
  suitcase,
  paper,
  building,
  money,
  location,
  user,
  gender,
  calendar,
}) => (
  <div className={styles.list}>
    {suitcase && (
      <div className={styles.listItem}>
        <SuitcaseIcon height={14} className={styles.listIcon} />
        {suitcase}
      </div>
    )}

    {paper && (
      <div className={styles.listItem}>
        <PaperIcon height={14} className={styles.listIcon} />
        {paper}
      </div>
    )}

    {building && (
      <div className={styles.listItem}>
        <BuildingIcon height={14} className={styles.listIcon} />
        {building}
      </div>
    )}

    {money && (
      <div className={styles.listItem}>
        <MoneyIcon height={14} className={styles.listIcon} />
        {money}
      </div>
    )}

    {location && (
      <div className={styles.listItem}>
        <LocationIcon height={14} className={styles.listIcon} />
        {location}
      </div>
    )}

    {user && (
      <div className={styles.listItem}>
        <UserIcon height={14} className={styles.listIcon} />
        {user}
      </div>
    )}

    {gender && (
      <div className={styles.listItem}>
        <GenderIcon height={14} className={styles.listIcon} />
        {gender}
      </div>
    )}

    {calendar && (
      <div className={styles.listItem}>
        <CalendarIcon height={14} className={styles.listIcon} />
        {calendar}
      </div>
    )}
  </div>
)

export default InfoIcons
