export const formatDate = (date: string | null | undefined) => {
  const [y, m, d] = date?.split(/[-T]/g) || []
  return `${d}/${m}/${y}`
}

export const formatDateTime = (date: string | null | undefined) => {
  const [y, m, d, h, min] = date?.split(/[-T:]/g) || []
  return `${d}/${m}/${y} - ${h}:${min}`
}

export const uniqueStrings = (arr: (string | undefined)[] = []) => {
  return [
    ...Array.from(new Set(arr.filter((item) => typeof item === 'string'))),
  ]
    .filter((i) => !!i)
    .sort((a, b) => (a > b ? 1 : -1))
    .map((s) => s.trim())
}

export const stripHtml = (html: string | null | undefined) =>
  (html || '').replace(/<[^>]*>?/gm, '').replaceAll('&nbsp;', ' ')
