import { FC, InputHTMLAttributes, useId } from 'react'

import styles from './Input.module.scss'

interface Props {
  label?: string
  placeholder: string
  value: string
  onChange(v: string): void
  inputMode?: InputHTMLAttributes<HTMLInputElement>['inputMode']
}

const Input: FC<Props> = ({ label, onChange, ...inputProps }) => {
  const id = useId()

  return (
    <div className={styles.wrapper}>
      {label && (
        <label htmlFor={id} className={styles.label}>
          {label}
        </label>
      )}
      <input
        {...inputProps}
        id={id}
        aria-label={label}
        className={styles.input}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  )
}

export default Input
