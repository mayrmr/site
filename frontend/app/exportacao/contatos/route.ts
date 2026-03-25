import { readFragment } from 'gql.tada'
import { NextRequest } from 'next/server'
import * as XLSX from 'xlsx'

import { query } from '@/graphql/client'
import { CONTACT_EXPORT_QUERY } from '@/graphql/queries/api'
import { FormFragment } from '@/graphql/queries/fragments'

export const GET = async (request: NextRequest) => {
  const key = request.nextUrl.searchParams.get('key')

  if (key !== 'wy5HQBK9pR4gmGWzFkYScn') {
    return Response.json('Unauthorized', { status: 400 })
  }

  const res = await query(CONTACT_EXPORT_QUERY)
  const contacts = res.contacts?.data.map((c) => c.attributes)

  const fields = res.forms?.data
    .map((f) => {
      const form = readFragment(FormFragment, f.attributes)
      return (
        form?.fields.map((f) => (f && 'name' in f ? String(f.name) : '')) || []
      )
    })
    .flat()

  if (!contacts || !fields) {
    throw new Error('Error fetching contacts')
  }

  fields.push('URL', 'Tipo') // This fields are not stored on DB but are sent by default in each contact submit

  const uniqueFields = Array.from(new Set(fields))
  const workbook = XLSX.utils.book_new()
  const data: Record<string, string>[] = []

  contacts.forEach((c, rowIndex) => {
    if (!c?.text) {
      return
    }

    const rows = c.text.split('\n')
    let lastField: string

    rows.forEach((field) => {
      const fieldName = field.split(' ')[0]?.replace(':', '')

      if (uniqueFields.includes(fieldName)) {
        data[rowIndex] = {
          ...data[rowIndex],
          [fieldName]: field.replace(fieldName, '').replace(': ', ''),
        }
        lastField = fieldName
      } else if (lastField) {
        data[rowIndex] = {
          ...data[rowIndex],
          [lastField]: `${data[rowIndex][lastField]}\n${field}`,
        }
      }
    })
  })

  workbook.SheetNames.push('Contatos')
  workbook.Sheets.Contatos = XLSX.utils.aoa_to_sheet([
    uniqueFields,
    ...data.map((d) => uniqueFields.map((fieldName) => d[fieldName])),
  ])

  const sheet = XLSX.writeXLSX(workbook, { bookType: 'xlsx', type: 'buffer' })

  return new Response(sheet, {
    headers: {
      'Content-Disposition': `attachment; filename=${new Date().toISOString()}.xlsx`,
      'Content-Type': `application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`,
    },
  })
}
