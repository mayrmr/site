import { graphql } from '@/graphql/client'

export const FormFragment = graphql(`
  fragment FormFragment on Form {
    type
    emails
    button
    fields {
      ... on ComponentFormFormFile {
        __typename
        label
        placeholder
        name
        type
        required
      }

      ... on ComponentFormFormInput {
        __typename
        label
        placeholder
        name
        inputSize: size
        required
      }

      ... on ComponentFormFormSelect {
        __typename
        label
        placeholder
        name
        options
        size
        required
      }

      ... on ComponentFormFormText {
        __typename
        label
        placeholder
        name
        required
      }
    }
  }
`)

export const BannerWithCustomLinksFragment = graphql(`
  fragment BannerWithCustomLinks on ComponentBannersBannerWithCustomLinks {
    __typename
    content {
      title
      subtitle
    }
    links {
      label
      title
      url
      icon {
        data {
          attributes {
            url
          }
        }
      }
    }
  }
`)

export const BannerWithLinksFragment = graphql(`
  fragment BannerWithLinks on ComponentBannersBannerWithLinks {
    __typename
    content {
      title
      subtitle
    }
    images {
      desktop {
        data {
          attributes {
            url
          }
        }
      }
      mobile {
        data {
          attributes {
            url
          }
        }
      }
    }
    links {
      label
      url
    }
  }
`)

export const CenteredBannerWithLinksFragment = graphql(`
  fragment CenteredBannerWithLinks on ComponentBannersCenteredBannerWithLinks {
    __typename
    content {
      title
      subtitle
    }
    images {
      desktop {
        data {
          attributes {
            url
          }
        }
      }
      mobile {
        data {
          attributes {
            url
          }
        }
      }
    }
    links {
      label
      url
    }
  }
`)

export const CardWithIconGridFragment = graphql(`
  fragment CardWithIconGrid on ComponentCardsCardWithIconGrid {
    __typename
    columnCount: columns
    items {
      title
      text
      link {
        label
        url
      }
      icon {
        data {
          attributes {
            url
          }
        }
      }
    }
    theme {
      background
    }
  }
`)

export const CardWithImageGridFragment = graphql(`
  fragment CardWithImageGrid on ComponentCardsCardWithImageGrid {
    __typename
    columnCount: columns
    header {
      title
      subtitle
    }
    items {
      requiredLink: link {
        label
        url
      }
      image {
        data {
          attributes {
            url
          }
        }
      }
    }
    theme {
      background
    }
  }
`)

export const EmbeddedFormFragment = graphql(`
  fragment EmbeddedForm on ComponentFormEmbeddedForm {
    __typename
    formHeader: header {
      title
      subtitle
    }
    form {
      data {
        attributes {
          code
        }
      }
    }
  }
`)

export const GenericFormFragment = graphql(
  `
    fragment GenericForm on ComponentFormGenericForm {
      __typename
      header {
        title
        subtitle
      }
      form {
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

export const BooksFragment = graphql(`
  fragment Books on ComponentGeneralBooks {
    __typename
    header {
      title
      subtitle
    }
    books: items {
      data {
        attributes {
          name
          url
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

export const CourseGridFragment = graphql(`
  fragment CourseGrid on ComponentGeneralCourseGrid {
    __typename
    courses: items {
      data {
        attributes {
          title
          type
          url
          description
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

export const ContactFragment = graphql(
  `
    fragment Contact on ComponentGeneralContact {
      __typename
      whatsApp
      phone
      email
      officeHours
      header {
        title
        subtitle
      }
      form {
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

export const EmployeesFragment = graphql(`
  fragment Employees on ComponentGeneralEmployees {
    __typename
    header {
      title
      subtitle
    }
    featuredEmployees(pagination: { limit: 3 }) {
      data {
        attributes {
          name
          linkedin
          role
          phone
          email
          description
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
    employees {
      data {
        attributes {
          name
          linkedin
          role
          phone
          email
          description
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

export const FAQFragment = graphql(`
  fragment FAQ on ComponentGeneralFaq {
    __typename
    text
    header {
      title
      subtitle
    }
    faqs {
      data {
        attributes {
          question
          answer
        }
      }
    }
  }
`)

export const LogosFragment = graphql(`
  fragment Logos on ComponentGeneralLogos {
    __typename
    logos: items {
      data {
        attributes {
          label
          url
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

export const RatingsFragment = graphql(`
  fragment Ratings on ComponentGeneralRatings {
    __typename
    text
    header {
      title
      subtitle
    }
    ratings {
      data {
        attributes {
          company
          instagram
          rating
          user
          date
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

export const MapFragment = graphql(`
  fragment Map on ComponentMapMap {
    __typename
    title
    states {
      state
      text
    }
    numbers {
      title
      subtitle
    }
  }
`)

export const DarkPostGridFragment = graphql(`
  fragment DarkPostGrid on ComponentPostDarkPostGrid {
    __typename
    header {
      title
      subtitle
    }
    items {
      columns
      post {
        data {
          id
          attributes {
            type
            title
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
  }
`)

export const FeaturedPostsFragment = graphql(`
  fragment FeaturedPosts on ComponentPostFeaturedPosts {
    __typename
    mainPost {
      data {
        id
        attributes {
          title
          content
          category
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
    featuredPosts {
      data {
        id
        attributes {
          title
          content
          category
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

export const PostGridFragment = graphql(`
  fragment PostGrid on ComponentPostPostGrid {
    __typename
    items {
      columns
      post {
        data {
          id
          attributes {
            type
            title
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
  }
`)

export const CenteredTextWithLinkFragment = graphql(`
  fragment CenteredTextWithLink on ComponentTextCenteredTextWithLink {
    __typename
    text
    header {
      title
      subtitle
    }
    link {
      label
      url
    }
    theme {
      background
    }
  }
`)

export const DarkTextWithButtonFragment = graphql(`
  fragment DarkTextWithButton on ComponentTextDarkTextWithButton {
    __typename
    text
    header {
      title
      subtitle
    }
    button {
      label
      url
    }
  }
`)

export const DarkTextWithImageFragment = graphql(`
  fragment DarkTextWithImage on ComponentTextDarkTextWithImage {
    __typename
    title
    text
    image {
      data {
        attributes {
          url
        }
      }
    }
  }
`)

export const DarkTextWithStepsFragment = graphql(`
  fragment DarkTextWithSteps on ComponentTextDarkTextWithSteps {
    __typename
    header {
      title
      subtitle
    }
    columns {
      title
      text
      steps {
        title
        subtitle
      }
    }
  }
`)

export const ImageAndChecklistFragment = graphql(`
  fragment ImageAndChecklist on ComponentTextImageAndChecklist {
    __typename
    title
    columnCount: columns
    image {
      data {
        attributes {
          url
        }
      }
    }
    list {
      label
    }
  }
`)

export const SimpleTextFragment = graphql(`
  fragment SimpleText on ComponentTextSimpleText {
    __typename
    requiredContent: content
  }
`)

export const TextWithCardsFragment = graphql(`
  fragment TextWithCards on ComponentTextTextWithCards {
    __typename
    text
    header {
      title
      subtitle
    }
    cards {
      title
      text
      feature
      button {
        label
        url
      }
    }
  }
`)

export const TextWithChecklistFragment = graphql(`
  fragment TextWithChecklist on ComponentTextTextWithChecklist {
    __typename
    text
    header {
      title
      subtitle
    }
    checklist {
      title
      subtitle
    }
    theme {
      background
    }
  }
`)

export const TextWithComposedImageFragment = graphql(`
  fragment TextWithComposedImage on ComponentTextTextWithComposedImage {
    __typename
    text
    header {
      title
      subtitle
    }
    mainImage {
      data {
        attributes {
          url
        }
      }
    }
    secondaryImage {
      data {
        attributes {
          url
        }
      }
    }
    theme {
      background
    }
  }
`)

export const TextWithImageFragment = graphql(`
  fragment TextWithImage on ComponentTextTextWithImage {
    __typename
    text
    whatsAppNumber: whatsApp
    whatsAppLabel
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
    theme {
      background
    }
  }
`)

export const TextWithStepsFragment = graphql(`
  fragment TextWithSteps on ComponentTextTextWithSteps {
    __typename
    text
    header {
      title
      subtitle
    }
    steps {
      title
      subtitle
    }
    button {
      label
      url
    }
  }
`)

export const TextWithTableAndCardsFragment = graphql(`
  fragment TextWithTableAndCards on ComponentTextTextWithTableAndCards {
    __typename
    text
    footer
    tableTitle
    header {
      title
      subtitle
    }
    table {
      columns {
        cells {
          value
          checkIcon
        }
      }
    }
    cards {
      title
      text
      feature
      button {
        label
        url
      }
    }
  }
`)

export const TextWithTableAndLinkFragment = graphql(`
  fragment TextWithTableAndLink on ComponentTextTextWithTableAndLink {
    __typename
    title
    footerText: footer
    requiredLink: link {
      label
      url
    }
    table {
      columns {
        cells {
          value
          checkIcon
        }
      }
    }
  }
`)
