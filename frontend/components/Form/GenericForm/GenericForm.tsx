import { readFragment } from 'gql.tada'
import { FC } from 'react'

import type { ResultOf } from '@/graphql/client'
import { FormFragment } from '@/graphql/queries/fragments'
import type { GenericFormFragment } from '@/graphql/queries/fragments'

import Container from '@/components/Container/Container'
import Form from '@/components/Form/Form/Form'
import Heading from '@/components/Heading/Heading'

import styles from './GenericForm.module.scss'

type Props = ResultOf<typeof GenericFormFragment>

const GenericForm: FC<Props> = ({ form, header }) => (
  <div className={styles.wrapper}>
    <Container size={800}>
      <Heading subtitle={header.title} text={header.subtitle} centered />
    </Container>
    <Container size={500}>
      {form?.data?.attributes && (
        <Form {...readFragment(FormFragment, form.data.attributes)} />
      )}
    </Container>
  </div>
)

export default GenericForm
