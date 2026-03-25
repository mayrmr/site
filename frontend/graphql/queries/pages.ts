import { graphql } from '@/graphql/client'
import * as fragments from '@/graphql/queries/fragments'

export const JOB_PAGE_QUERY = graphql(
  `
    query ($code: String!, $id: ID!) {
      embeddedForm(id: 11) {
        data {
          attributes {
            code
          }
        }
      }
      jobs(filters: { or: [{ code: { eq: $code } }, { id: { eq: $id } }] }) {
        data {
          attributes {
            title
            code
            description
            details
            role
            contract
            remote
            salary
            location
            seniorityLevel
            companyDescription
            companyLocation
            email
            benefits {
              label
            }
            requirements {
              label
            }
            embeddedForm {
              ...EmbeddedForm
            }
          }
        }
      }
    }
  `,
  [fragments.EmbeddedFormFragment, fragments.EmbeddedFormFragment],
)

export const CANDIDATE_PAGE_QUERY = graphql(`
  query ($id: ID) {
    candidate(id: $id) {
      data {
        id
        attributes {
          code
          about
          publishedAt
          role
          move
          location
          seniorityLevel
          gender
          age
          profile
          remote
          whatsApp
          seeking {
            label
          }
          experience {
            label
          }
          education {
            label
          }
        }
      }
    }
  }
`)

export const POST_PAGE_QUERY = graphql(`
  query ($id: ID) {
    post(id: $id) {
      data {
        attributes {
          title
          publishedAt
          category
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

export const DYNAMIC_PAGE_QUERY = graphql(
  `
    query ($slug: String!, $state: PublicationState) {
      pages(filters: { slug: { eq: $slug } }, publicationState: $state) {
        data {
          attributes {
            structure {
              whatsApp
            }
            sections {
              # Banners
              ... on ComponentBannersBannerWithCustomLinks {
                ...BannerWithCustomLinks
              }

              ... on ComponentBannersBannerWithLinks {
                ...BannerWithLinks
              }

              ... on ComponentBannersCenteredBannerWithLinks {
                ...CenteredBannerWithLinks
              }

              # Cards
              ... on ComponentCardsCardWithIconGrid {
                ...CardWithIconGrid
              }

              ... on ComponentCardsCardWithImageGrid {
                ...CardWithImageGrid
              }

              # Form
              ... on ComponentFormEmbeddedForm {
                ...EmbeddedForm
              }

              ... on ComponentFormGenericForm {
                ...GenericForm
              }

              # General
              ... on ComponentGeneralBooks {
                ...Books
              }

              ... on ComponentGeneralCourseGrid {
                ...CourseGrid
              }

              ... on ComponentGeneralContact {
                ...Contact
              }

              ... on ComponentGeneralEmployees {
                ...Employees
              }

              ... on ComponentGeneralFaq {
                ...FAQ
              }

              ... on ComponentGeneralLogos {
                ...Logos
              }

              ... on ComponentGeneralRatings {
                ...Ratings
              }

              # Map
              ... on ComponentMapMap {
                ...Map
              }

              # Post
              ... on ComponentPostDarkPostGrid {
                ...DarkPostGrid
              }

              ... on ComponentPostFeaturedPosts {
                ...FeaturedPosts
              }

              ... on ComponentPostPostGrid {
                ...PostGrid
              }

              # Text
              ... on ComponentTextCenteredTextWithLink {
                ...CenteredTextWithLink
              }

              ... on ComponentTextDarkTextWithButton {
                ...DarkTextWithButton
              }

              ... on ComponentTextDarkTextWithImage {
                ...DarkTextWithImage
              }

              ... on ComponentTextDarkTextWithSteps {
                ...DarkTextWithSteps
              }

              ... on ComponentTextTextWithCards {
                ...TextWithCards
              }

              ... on ComponentTextImageAndChecklist {
                ...ImageAndChecklist
              }

              ... on ComponentTextSimpleText {
                ...SimpleText
              }

              ... on ComponentTextTextWithChecklist {
                ...TextWithChecklist
              }

              ... on ComponentTextTextWithComposedImage {
                ...TextWithComposedImage
              }

              ... on ComponentTextTextWithImage {
                ...TextWithImage
              }

              ... on ComponentTextTextWithSteps {
                ...TextWithSteps
              }

              ... on ComponentTextTextWithTableAndCards {
                ...TextWithTableAndCards
              }

              ... on ComponentTextTextWithTableAndLink {
                ...TextWithTableAndLink
              }
            }
          }
        }
      }
    }
  `,
  [
    fragments.BannerWithCustomLinksFragment,
    fragments.BannerWithLinksFragment,
    fragments.CenteredBannerWithLinksFragment,
    fragments.CardWithIconGridFragment,
    fragments.CardWithImageGridFragment,
    fragments.EmbeddedFormFragment,
    fragments.GenericFormFragment,
    fragments.BooksFragment,
    fragments.ContactFragment,
    fragments.CourseGridFragment,
    fragments.EmployeesFragment,
    fragments.FAQFragment,
    fragments.LogosFragment,
    fragments.RatingsFragment,
    fragments.MapFragment,
    fragments.DarkPostGridFragment,
    fragments.FeaturedPostsFragment,
    fragments.PostGridFragment,
    fragments.CenteredTextWithLinkFragment,
    fragments.DarkTextWithButtonFragment,
    fragments.DarkTextWithImageFragment,
    fragments.DarkTextWithStepsFragment,
    fragments.ImageAndChecklistFragment,
    fragments.SimpleTextFragment,
    fragments.TextWithCardsFragment,
    fragments.TextWithChecklistFragment,
    fragments.TextWithComposedImageFragment,
    fragments.TextWithImageFragment,
    fragments.TextWithStepsFragment,
    fragments.TextWithTableAndCardsFragment,
    fragments.TextWithTableAndLinkFragment,
  ],
)
