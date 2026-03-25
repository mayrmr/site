import { FC, useCallback, useEffect, useId, useState } from 'react'

import styles from '../Input/Input.module.scss'

interface Props {
  label?: string
  placeholder: string
  value: string
  onChange(v: string): void
  accept?: 'pdf' | 'img'
}

const FileInput: FC<Props> = ({
  label,
  onChange,
  placeholder,
  value,
  accept,
}) => {
  const [fn, setFn] = useState('')
  const id = useId()

  const handleChange = useCallback(
    (file?: File) => {
      const name = file?.name || ''
      setFn(name.length > 15 ? `${name.slice(0, 28)}...` : name)
      const reader = new FileReader()
      reader.readAsDataURL(file as Blob)
      reader.onload = () => onChange(reader.result as string)
    },
    [onChange],
  )

  useEffect(() => {
    if (!value) {
      setFn('')
    }
  }, [value])

  return (
    <label className={styles.wrapper} htmlFor={id}>
      {label && <span className={styles.label}>{label}</span>}
      <div className={styles.input}>
        <span className={styles.placeholder} data-has-value={!!fn}>
          {fn || placeholder}
        </span>
      </div>
      <input
        id={id}
        onChange={(e) => handleChange(e.target.files?.[0])}
        type='file'
        hidden
        accept={accept === 'pdf' ? 'application/pdf' : 'image/*'}
      />
    </label>
  )
}

export default FileInput
