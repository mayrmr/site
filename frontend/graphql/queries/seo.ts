import { graphql } from '@/graphql/client'

export const JOB_PAGE_SEO_QUERY = graphql(`
  query ($code: String!, $id: ID!) {
    jobs(filters: { or: [{ code: { eq: $code } }, { id: { eq: $id } }] }) {
      data {
        attributes {
          title
          description
          role
          remote
          location
        }
      }
    }
  }
`)

export const CANDIDATE_PAGE_SEO_QUERY = graphql(`
  query ($id: ID) {
    candidate(id: $id) {
      data {
        attributes {
          about
          seeking {
            label
          }
        }
      }
    }
  }
`)

export const POST_PAGE_SEO_QUERY = graphql(`
  query ($id: ID) {
    post(id: $id) {
      data {
        attributes {
          title
          content
        }
      }
    }
  }
`)

export const DYNAMIC_PAGE_SEO_QUERY = graphql(`
  query ($slug: String!, $state: PublicationState) {
    pages(filters: { slug: { eq: $slug } }, publicationState: $state) {
      data {
        attributes {
          structure {
            seoTitle
            seoDescription
            ogImage {
              data {
                attributes {
                  url
                  width
                  height
                }
              }
            }
          }
        }
      }
    }
  }
`)

export const SITEMAP_SEO_QUERY = graphql(`
  query {
    pages(pagination: { limit: -1 }) {
      data {
        attributes {
          slug
        }
      }
    }
    candidates(pagination: { limit: -1 }) {
      data {
        id
        attributes {
          seeking {
            label
          }
        }
      }
    }
    posts(pagination: { limit: -1 }) {
      data {
        id
        attributes {
          title
        }
      }
    }
    jobs(pagination: { limit: -1 }) {
      data {
        attributes {
          title
          code
        }
      }
    }
  }
`)
