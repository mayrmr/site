import { FC } from 'react'

import styles from './HTMLContent.module.scss'

interface Props {
  content?: string
  className?: string
}

const embedIframe = (content = '') => {
  const links = content.match(/<a ([\s\S]*?)a>/gm)
  let formatted = content
    .replaceAll(`"color:rgb(0,0,0);"`, `""`)
    .replaceAll(`;color:rgb(0,0,0);`, `;`)

  links?.forEach((aTag) => {
    let src = ''
    let type = ''
    const href = aTag
      .match(/href="([\s\S]*?)"/)?.[0]
      .slice(6)
      .slice(0, -1)

    if (!href) {
      return
    } else if (href.includes('youtu.be')) {
      const id = href.split('?')[0].split('/').pop()
      src = `https://www.youtube.com/embed/${id}`
      type = 'youtube'
    } else if (href.includes('youtube')) {
      const id = new URL(href).searchParams.get('v')
      src = `https://www.youtube.com/embed/${id}`
      type = 'youtube'
    } else if (href.includes('open.spotify')) {
      const id = href.split('?')[0].split('/').pop()
      src = `https://open.spotify.com/embed/track/${id}`
      type = 'spotify'
    }

    if (src) {
      formatted = formatted.replace(
        aTag,
        `<iframe data-type="${type}" src="${src}"></iframe>`,
      )
    }
  })

  return formatted
}

const HTMLContent: FC<Props> = ({ content, className }) => (
  <div
    className={`${className || ''} ${styles.content}`}
    dangerouslySetInnerHTML={{ __html: embedIframe(content) }}
  />
)

export default HTMLContent
