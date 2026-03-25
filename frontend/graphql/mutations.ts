import { graphql } from '@/graphql/client'

export const CONTACT_MUTATION = graphql(`
  mutation ($data: ContactInput!) {
    createContact(data: $data) {
      data {
        id
      }
    }
  }
`)
