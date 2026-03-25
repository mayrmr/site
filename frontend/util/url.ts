export const whatsAppUrl = (whatsApp: null | string = '') => {
  const domain = String(process.env.NEXT_PUBLIC_DOMAIN)
  const formattedNumber = whatsApp?.replace(/[^0-9]/g, '')
  const text = `${'Olá, estou no seu site e gostaria de mais informações.'} ${domain}`

  return `https://api.whatsapp.com/send?phone=${formattedNumber}&text=${encodeURIComponent(text)}`
}

const slugify = (string: string | null | undefined) =>
  encodeURIComponent(
    (string || '')
      .toLowerCase()
      .replace(/[^\w\s]/gi, '')
      .replace(/-/g, '_')
      .replace(/\s+/g, '-'),
  )

export const postUrl = (title = '', id: string | null = '') => {
  return `/postagem/${slugify(title)}/${id}`
}

export const jobUrl = (title = '', id: string = '') => {
  return `/vaga/${slugify(title)}/${id}`
}

export const candidateUrl = (
  seeking: (string | undefined)[] = [],
  id: string | null = '',
) => {
  return `/candidato/${slugify(seeking.join('-'))}/${id}`
}
