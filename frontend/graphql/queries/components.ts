import { graphql } from '@/graphql/client'
import { FormFragment } from '@/graphql/queries/fragments'

export const NAVBAR_QUERY = graphql(`
  query {
    navbar {
      data {
        attributes {
          logo {
            data {
              attributes {
                url
              }
            }
          }
          links {
            url
            label
          }
          dropdownLabel
          dropdownLinks {
            url
            label
          }
        }
      }
    }
  }
`)

export const FOOTER_QUERY = graphql(`
  query {
    footer {
      data {
        attributes {
          instagram
          spotify
          youtube
          linkedin
          officeHours
          copyright
          links {
            label
            url
          }
          contacts {
            label
          }
          gdprLinks {
            label
            url
          }
          logo {
            data {
              attributes {
                url
              }
            }
          }
        }
      }
    }
  }
`)

export const POSTS_QUERY = graphql(`
  query {
    posts(pagination: { limit: -1 }) {
      data {
        id
        attributes {
          title
          category
          publishedAt
          content
          image {
            data {
              attributes {
                url
              }
            }
          }
        }
      }
    }
  }
`)

export const CANDIDATES_QUERY = graphql(`
  query {
    candidates(pagination: { limit: -1 }) {
      data {
        id
        attributes {
          code
          about
          move
          role
          remote
          location
          seniorityLevel
          gender
          age
          seeking {
            label
          }
        }
      }
    }
  }
`)

export const JOBS_QUERY = graphql(`
  query {
    jobs(pagination: { limit: -1 }) {
      data {
        id
        attributes {
          title
          code
          description
          role
          contract
          remote
          salary
          location
          seniorityLevel
        }
      }
    }
  }
`)

export const SCRIPTS_QUERY = graphql(`
  query {
    script {
      data {
        attributes {
          value
        }
      }
    }
  }
`)

export const WIDGET_QUERY = graphql(`
  query {
    widget {
      data {
        attributes {
          endDate
          content {
            title
            subtitle
          }
          link {
            label
            url
          }
        }
      }
    }
  }
`)

export const POPUP_QUERY = graphql(
  `
    query {
      popup {
        data {
          attributes {
            imageLink
            header {
              title
              subtitle
            }
            image {
              data {
                attributes {
                  url
                }
              }
            }
            form {
              data {
                attributes {
                  ...FormFragment
                }
              }
            }
          }
        }
      }
    }
  `,
  [FormFragment],
)
