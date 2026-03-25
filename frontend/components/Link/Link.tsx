import NextLink, { LinkProps } from 'next/link'
import { AnchorHTMLAttributes, FC } from 'react'

interface Props
  extends Omit<LinkProps, 'href' | 'target' | 'rel'>,
    Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'target' | 'rel'> {
  href?: string | null
  className?: string
}

const isSameDomain = (href: string) => {
  const domain = String(process.env.NEXT_PUBLIC_DOMAIN)

  if (!href.includes('http')) {
    return true
  }

  return href
    .replace(/(http:\/\/|https:\/\/)/, '')
    .includes(domain.replace(/(http:\/\/|https:\/\/)/, ''))
}

const Link: FC<Props> = ({ href, ...props }) => {
  if (!href) {
    return
  }

  const sameDomain = isSameDomain(href)

  return (
    <NextLink
      href={href}
      target={sameDomain ? undefined : '_blank'}
      rel={sameDomain ? undefined : 'noopener'}
      {...props}
    />
  )
}

export default Link
