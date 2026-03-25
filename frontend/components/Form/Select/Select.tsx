import { FC, useId } from 'react'

import AngleDownIcon from '@/icons/AngleDown'

import styles from '../Input/Input.module.scss'

interface SelectOption {
  label: string
  value: string
}

interface Props {
  label?: string
  placeholder: string
  value: string
  onChange(v: string): void
  options: SelectOption[]
}

const Select: FC<Props> = ({
  label,
  onChange,
  options,
  placeholder,
  ...selectProps
}) => {
  const id = useId()

  return (
    <div className={styles.wrapper}>
      {label && (
        <label htmlFor={id} className={styles.label}>
          {label}
        </label>
      )}
      <AngleDownIcon width={12} className={styles.icon} />
      <select
        {...selectProps}
        id={id}
        aria-label={label}
        className={styles.input}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value=''>{placeholder}</option>
        {options.map((o, i) => (
          <option value={o.value} key={i}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  )
}

export default Select
