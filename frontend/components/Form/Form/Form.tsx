'use client'

import { useForm } from '@/hooks/form'
import { FC, useCallback, useMemo } from 'react'

import type { ResultOf } from '@/graphql/client'
import type { FormFragment } from '@/graphql/queries/fragments'
import { postContact, sendEmail, uploadFile } from '@/util/actions'
import { stripHtml, uniqueStrings } from '@/util/formatters'

import FileInput from '@/components/Form/FileInput/FileInput'
import Input from '@/components/Form/Input/Input'
import Select from '@/components/Form/Select/Select'
import TextArea from '@/components/Form/TextArea/TextArea'

import styles from './Form.module.scss'

type Props = ResultOf<typeof FormFragment>

const isLarge = (field: Props['fields'][number]) => {
  if (field?.__typename === 'ComponentFormFormInput') {
    return field.inputSize === 'Linha_inteira'
  } else if (field?.__typename === 'ComponentFormFormSelect') {
    return field.size === 'Linha_inteira'
  } else {
    return true
  }
}
const Form: FC<Props> = ({ type, fields, emails, button }) => {
  const { onSubmit, register, state, error } = useForm(fields)

  const fileFields = useMemo(() => {
    return fields
      .filter((f) => f?.__typename === 'ComponentFormFormFile')
      .map((f) => f.name)
  }, [fields])

  const handleSubmit = useCallback(
    async (data: Record<string, string>) => {
      let text = `<h1>Novo contato institucional recebido</h1>\n<h2>Tipo: ${type}</h2><br>\n<strong>URL: </strong>${window.location.href}<br><br>\n`

      for (const key in data) {
        if (fileFields.includes(key)) {
          const fileSrc = await uploadFile(data[key])
          text += `<strong>${key}: </strong><a href="${fileSrc}">${fileSrc}</a><br><br>\n`
        } else {
          text += `<strong>${key}: </strong>${data[key]}<br><br>\n`
        }
      }

      await postContact({
        text: stripHtml(text),
        type,
        url: window.location.href,
      })

      if (emails) {
        sendEmail(type || '', text, uniqueStrings(emails.split('\n')))
      }
    },
    [emails, fileFields, type],
  )

  return (
    <form onSubmit={onSubmit(handleSubmit)} className={styles.grid}>
      {fields.map((f, i) => (
        <div key={i} className={styles.gridItem} data-large={isLarge(f)}>
          {f?.__typename === 'ComponentFormFormFile' && (
            <FileInput
              label={f.label}
              placeholder={f.placeholder}
              accept={f.type === 'PDF' ? 'pdf' : 'img'}
              {...register(f.name)}
            />
          )}

          {f?.__typename === 'ComponentFormFormInput' && (
            <Input
              label={f.label}
              placeholder={f.placeholder}
              {...register(f.name)}
            />
          )}

          {f?.__typename === 'ComponentFormFormSelect' && (
            <Select
              label={f.label}
              placeholder={f.placeholder}
              options={f.options
                .split('\n')
                .map((v) => ({ value: v, label: v }))}
              {...register(f.name)}
            />
          )}

          {f?.__typename === 'ComponentFormFormText' && (
            <TextArea
              label={f.label}
              placeholder={f.placeholder}
              {...register(f.name)}
            />
          )}
        </div>
      ))}

      <button
        type='submit'
        className={styles.button}
        disabled={state === 'loading'}
      >
        {state === 'loading' ? 'ENVIANDO...' : button}
      </button>

      {error && (
        <div className={styles.message} data-type='error'>
          {error}
        </div>
      )}

      {state === 'success' && (
        <div className={styles.message} data-type='success'>
          Contato enviado com sucesso. Retornaremos o mais rápido possível
        </div>
      )}
    </form>
  )
}

export default Form
