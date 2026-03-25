import Image from 'next/image'
import { FC } from 'react'

import { query } from '@/graphql/client'
import { FOOTER_QUERY } from '@/graphql/queries/components'

import Container from '@/components/Container/Container'
import Link from '@/components/Link/Link'

import InstagramIcon from '@/icons/Instagram'
import LinkedinIcon from '@/icons/Linkedin'
import SpotifyIcon from '@/icons/Spotify'
import YouTubeIcon from '@/icons/YouTube'

import styles from './Footer.module.scss'

const getData = async () => {
  const res = await query(FOOTER_QUERY)
  return res.footer?.data?.attributes
}

const Footer: FC = async () => {
  const data = await getData()

  return (
    <>
      <footer className={styles.footer}>
        <Container size={1700} className={styles.container}>
          <div>
            <div className={styles.title}>Links úteis</div>
            <div className={styles.links}>
              {data?.links.map((l, i) => (
                <Link key={`${i}l`} href={l?.url} className={styles.text}>
                  {l?.label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <div className={styles.title}>Contatos</div>
            {data?.contacts.map((c, i) => (
              <div key={`${i}c`} className={styles.text}>
                {c?.label}
              </div>
            ))}
          </div>
          <div>
            <div className={styles.title}>Redes sociais</div>
            <div className={styles.icons}>
              {data?.instagram && (
                <Link
                  href={data.instagram}
                  className={styles.iconWrapper}
                  aria-label='Nosso Instagram'
                >
                  <InstagramIcon width={20} className={styles.icon} />
                </Link>
              )}

              {data?.spotify && (
                <Link
                  href={data.spotify}
                  className={styles.iconWrapper}
                  aria-label='Nosso Spotify'
                >
                  <SpotifyIcon width={20} className={styles.icon} />
                </Link>
              )}

              {data?.youtube && (
                <Link
                  href={data.youtube}
                  className={styles.iconWrapper}
                  aria-label='Nosso YouTube'
                >
                  <YouTubeIcon width={20} className={styles.icon} />
                </Link>
              )}

              {data?.linkedin && (
                <Link
                  href={data.linkedin}
                  className={styles.iconWrapper}
                  aria-label='Nosso Linkedin'
                >
                  <LinkedinIcon width={20} className={styles.icon} />
                </Link>
              )}
            </div>
          </div>
          <div>
            <div className={styles.title}>Atendimento</div>
            <div className={styles.text}>{data?.officeHours}</div>
          </div>
        </Container>
      </footer>

      <div>
        <Container size={1700} className={styles.bottomContainer}>
          <div className={styles.bottomLeft}>
            <Image
              src={data?.logo.data?.attributes?.url || ''}
              alt=''
              width={120}
              height={40}
              className={styles.logo}
            />
            <span className={styles.copyright}>{data?.copyright}</span>
          </div>
          <div className={styles.bottomRight}>
            <div className={styles.bottomLinks}>
              {data?.gdprLinks.map((l, i) => (
                <Link key={`${i}g`} href={l?.url} className={styles.bottomLink}>
                  {l?.label}
                </Link>
              ))}
            </div>
            <div className={styles.ratingsWrapper}>
              <iframe
                src='https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31797592.267034497!2d-73.06903111873321!3d-13.378728808467502!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94dce698607f64db%3A0x76d60f1a65a2e801!2sRadar%20da%20Gest%C3%A3o!5e0!3m2!1sen!2sbr!4v1736552921839!5m2!1sen!2sbr'
                width='600'
                height='450'
                loading='lazy'
                className={styles.ratings}
              />
            </div>
          </div>
        </Container>
      </div>
    </>
  )
}

export default Footer
