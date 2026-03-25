import type { ResultOf } from 'gql.tada'
import { FormEvent, useCallback, useState } from 'react'

import type { FormFragment } from '@/graphql/queries/fragments'

export const useForm = (fields: ResultOf<typeof FormFragment>['fields']) => {
  const [data, setData] = useState<Record<string, string>>({})
  const [error, setError] = useState<string>()
  const [state, setState] = useState<'loading' | 'success'>()

  const onSubmit = useCallback(
    (callback: (formData: typeof data) => Promise<void>) => {
      return async (e: FormEvent) => {
        e.preventDefault()

        let missingFieldsError = ''

        for (const f of fields) {
          if (f && 'required' in f && f.required && !data[f.name]) {
            missingFieldsError += `O campo ${f.label} é obrigatório\n`
          }
        }

        if (missingFieldsError) {
          setError(missingFieldsError)
          setState(undefined)
          return
        }

        setState('loading')

        try {
          await callback(data)
          setData({})
          setError(undefined)
          setState('success')
        } catch {
          setState(undefined)
          setError(
            'Erro ao enviar formulário, por favor, entre em contato através do nosso WhatsApp',
          )
        }
      }
    },
    [data, fields],
  )

  const register = useCallback(
    (key: string) => {
      return {
        value: data[key] || '',
        onChange: (value: string) => {
          setData((oldState) => ({ ...oldState, [key]: value }))
        },
      }
    },
    [data],
  )

  return { onSubmit, register, state, error }
}
