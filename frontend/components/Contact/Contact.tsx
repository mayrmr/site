import { readFragment } from 'gql.tada'
import { FC } from 'react'

import type { ResultOf } from '@/graphql/client'
import { FormFragment } from '@/graphql/queries/fragments'
import type { ContactFragment } from '@/graphql/queries/fragments'
import { whatsAppUrl } from '@/util/url'

import Container from '@/components/Container/Container'
import Form from '@/components/Form/Form/Form'
import Heading from '@/components/Heading/Heading'
import Link from '@/components/Link/Link'

import EnvelopeIcon from '@/icons/EnvelopeIcon'
import PhoneIcon from '@/icons/PhoneIcon'
import WhatsAppIcon from '@/icons/WhatsApp'

import styles from './Contact.module.scss'

type Props = ResultOf<typeof ContactFragment>

const Contact: FC<Props> = ({
  header,
  whatsApp,
  phone,
  email,
  officeHours,
  form,
}) => (
  <Container size={1000} className={styles.wrapper}>
    <Heading subtitle={header.title} text={header.subtitle} centered />
    <div className={styles.contact}>
      <div className={styles.left}>
        {whatsApp && (
          <Link href={whatsAppUrl(whatsApp)} aria-label='Chamar no WhatsApp'>
            <strong className={styles.linkStrong}>WhatsApp</strong>
            {whatsApp}
            <div className={styles.linkRow} data-spaced>
              <WhatsAppIcon
                width={15}
                className={styles.icon}
                data-color='green'
              />
              <small className={styles.small}>
                Clique para iniciar uma conversa
              </small>
            </div>
          </Link>
        )}

        {phone && (
          <Link href={`tel:${phone}`} aria-label='Logar para nós'>
            <strong className={styles.linkStrong}>Telefone</strong>
            {phone}
            <div className={styles.linkRow} data-spaced>
              <PhoneIcon
                width={15}
                className={styles.icon}
                data-color='orange'
              />
              <small className={styles.small}>
                Clique para iniciar uma ligação
              </small>
            </div>
          </Link>
        )}

        {email && (
          <Link href={`mailto:${email}`} aria-label='Enviar um email'>
            <strong className={styles.linkStrong}>E-mail</strong>
            {email}
            <div className={styles.linkRow} data-spaced>
              <EnvelopeIcon
                width={15}
                className={styles.icon}
                data-color='yellow'
              />
              <small className={styles.small}>
                Clique para nos enviar um email
              </small>
            </div>
          </Link>
        )}

        {officeHours && (
          <div>
            <strong className={styles.linkStrong}>Atendimento</strong>
            <div className={styles.linkRow} data-spaced>
              <small className={styles.small}>{officeHours}</small>
            </div>
          </div>
        )}
      </div>

      <div className={styles.right}>
        {form?.data?.attributes && (
          <Form {...readFragment(FormFragment, form.data.attributes)} />
        )}
      </div>
    </div>
  </Container>
)

export default Contact
