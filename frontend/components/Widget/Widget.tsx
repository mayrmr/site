import { FC } from 'react'

import { query } from '@/graphql/client'
import { WIDGET_QUERY } from '@/graphql/queries/components'

import WidgetContent from '@/components/WidgetContent/WidgetContent'

const getData = async () => {
  const res = await query(WIDGET_QUERY)
  return res.widget?.data?.attributes
}

const Widget: FC = async () => {
  const data = await getData()

  if (!data) {
    return
  }

  return (
    <WidgetContent
      endDate={data.endDate}
      title={data.content.title}
      subtitle={data.content.subtitle}
      link={data.link}
    />
  )
}

export default Widget
