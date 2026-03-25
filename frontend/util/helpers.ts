export const isNumeric = (value: string | undefined) =>
  typeof value !== 'undefined' && !isNaN(Number(value))
