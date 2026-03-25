import { FC, useId } from 'react'

import styles from '../Input/Input.module.scss'

interface Props {
  label?: string
  placeholder: string
  value: string
  onChange(v: string): void
}

const TextArea: FC<Props> = ({ label, onChange, ...textAreaProps }) => {
  const id = useId()

  return (
    <div className={styles.wrapper}>
      {label && (
        <label htmlFor={id} className={styles.label}>
          {label}
        </label>
      )}
      <textarea
        {...textAreaProps}
        id={id}
        aria-label={label}
        rows={6}
        className={styles.input}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  )
}

export default TextArea
