'use client'

import Image from 'next/image'
import { FC, useCallback, useEffect, useRef, useState } from 'react'

import Container from '@/components/Container/Container'
import Link from '@/components/Link/Link'

import RightArrowIcon from '@/icons/RightArrow'
import ThreeArrowsDownIcon from '@/icons/ThreeArrowsDown'

import styles from './NavbarLinks.module.scss'

interface Props {
  logo?: string
  links?: ApiLink[] | null
  dropdownLabel?: string
  dropdownLinks?: ApiLink[] | null
}

const NavbarLinks: FC<Props> = ({
  logo,
  links,
  dropdownLabel,
  dropdownLinks,
}) => {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const dropdownRef = useRef<HTMLButtonElement>(null)

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 150)
    dropdownRef.current?.blur()
  }, [])

  useEffect(() => {
    window.addEventListener('scroll', handleScroll)
    const t = setTimeout(handleScroll, 150)

    return () => {
      window.removeEventListener('scroll', handleScroll)
      clearTimeout(t)
    }
  }, [handleScroll])

  return (
    <nav className={styles.navbar} data-scrolled={scrolled}>
      <Container size={1700} className={styles.container}>
        <Link href='/' aria-label='Página inicial'>
          <Image
            className={styles.logo}
            src={logo || ''}
            alt=''
            width={220}
            height={68}
            data-scrolled={scrolled}
          />
        </Link>

        <div className={styles.right}>
          <div className={styles.links} data-open={open}>
            {links?.map((l, i) => (
              <Link
                href={l?.url}
                key={`${i}_1`}
                className={styles.link}
                onClick={() => setOpen(false)}
              >
                {l?.label}
              </Link>
            ))}
          </div>

          <button
            type='button'
            aria-label='Exibir menu'
            className={styles.button}
            ref={dropdownRef}
            tabIndex={1}
          >
            {dropdownLabel}
            <ThreeArrowsDownIcon width={15} className={styles.buttonIcon} />
            <div className={styles.dropdownSpacer} />
            <div className={styles.dropdown}>
              {dropdownLinks?.map((l, i) => (
                <Link
                  href={l?.url}
                  key={`${i}_2`}
                  className={styles.dropdownLink}
                  onClick={() => dropdownRef.current?.blur()}
                >
                  {l?.label}
                  <RightArrowIcon width={30} className={styles.dropdownIcon} />
                </Link>
              ))}
            </div>
          </button>

          <button
            onClick={() => setOpen(!open)}
            type='button'
            aria-label='Exibir menu'
            className={styles.hamburger}
          >
            <div className={styles.hamburgerDetail} data-open={open} />
          </button>
        </div>
      </Container>
    </nav>
  )
}

export default NavbarLinks
