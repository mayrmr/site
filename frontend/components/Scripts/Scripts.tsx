import { FC } from 'react'

import { query } from '@/graphql/client'
import { SCRIPTS_QUERY } from '@/graphql/queries/components'

const getData = async () => {
  const res = await query(SCRIPTS_QUERY)
  return res.script?.data?.attributes?.value
}

const Scripts: FC = async () => {
  const data = await getData()

  if (!data) {
    return
  }

  return <span hidden dangerouslySetInnerHTML={{ __html: data }} />
}

export default Scripts
