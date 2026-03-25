import { graphql } from '@/graphql/client'
import { FormFragment } from '@/graphql/queries/fragments'

export const CONTACT_EXPORT_QUERY = graphql(
  `
    query {
      contacts(pagination: { limit: -1 }) {
        data {
          attributes {
            text
            type
            url
            createdAt
          }
        }
      }
      forms {
        data {
          attributes {
            ...FormFragment
          }
        }
      }
    }
  `,
  [FormFragment],
)
