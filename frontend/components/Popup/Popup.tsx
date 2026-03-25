import { readFragment } from 'gql.tada'
import { FC } from 'react'

import { query } from '@/graphql/client'
import { POPUP_QUERY } from '@/graphql/queries/components'
import { FormFragment } from '@/graphql/queries/fragments'

import PopupContent from '@/components/PopupContent/PopupContent'

const getData = async () => {
  const res = await query(POPUP_QUERY)
  return res.popup?.data?.attributes
}

const Popup: FC = async () => {
  const data = await getData()

  if (!data) {
    return
  }

  return (
    <PopupContent
      title={data.header?.title}
      subtitle={data.header?.subtitle}
      image={data.image?.data?.attributes?.url}
      imageLnk={data.imageLink}
      form={readFragment(FormFragment, data.form?.data?.attributes)}
    />
  )
}

export default Popup
