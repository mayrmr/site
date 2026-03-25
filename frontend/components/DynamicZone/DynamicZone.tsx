import { ResultOf } from 'gql.tada'
import { FC } from 'react'

import { parseFragment } from '@/graphql/client'
import * as f from '@/graphql/queries/fragments'
import type { DYNAMIC_PAGE_QUERY } from '@/graphql/queries/pages'

import BannerWithCustomLinks from '@/components/BannerWithCustomLinks/BannerWithCustomLinks'
import BannerWithLinks from '@/components/BannerWithLinks/BannerWithLinks'
import Books from '@/components/Books/Books'
import BrazilMap from '@/components/BrazilMap/BrazilMap'
import CardWithIconGrid from '@/components/CardWithIconGrid/CardWithIconGrid'
import CardWithImageGrid from '@/components/CardWithImageGrid/CardWithImageGrid'
import CenteredBannerWithLinks from '@/components/CenteredBannerWithLinks/CenteredBannerWithLinks'
import CenteredTextWithLink from '@/components/CenteredTextWithLink/CenteredTextWithLink'
import Contact from '@/components/Contact/Contact'
import CourseGrid from '@/components/CourseGrid/CourseGrid'
import DarkPostGrid from '@/components/DarkPostGrid/DarkPostGrid'
import DarkTextWithButton from '@/components/DarkTextWithButton/DarkTextWithButton'
import DarkTextWithImage from '@/components/DarkTextWithImage/DarkTextWithImage'
import DarkTextWithSteps from '@/components/DarkTextWithSteps/DarkTextWithSteps'
import Employees from '@/components/Employees/Employees'
import FAQ from '@/components/FAQ/FAQ'
import FeaturedPosts from '@/components/FeaturedPosts/FeaturedPosts'
import EmbeddedForm from '@/components/Form/EmbeddedForm/EmbeddedForm'
import GenericForm from '@/components/Form/GenericForm/GenericForm'
import ImageAndChecklist from '@/components/ImageAndChecklist/ImageAndChecklist'
import Logos from '@/components/Logos/Logos'
import PostGrid from '@/components/PostGrid/PostGrid'
import Ratings from '@/components/Ratings/Ratings'
import SimpleText from '@/components/SimpleText/SimpleText'
import TextWithCards from '@/components/TextWithCards/TextWithCards'
import TextWithChecklist from '@/components/TextWithChecklist/TextWithChecklist'
import TextWithComposedImage from '@/components/TextWithComposedImage/TextWithComposedImage'
import TextWithImage from '@/components/TextWithImage/TextWithImage'
import TextWithSteps from '@/components/TextWithSteps/TextWithSteps'
import TextWithTableAndCards from '@/components/TextWithTableAndCards/TextWithTableAndCards'
import TextWithTableAndLink from '@/components/TextWithTableAndLink/TextWithTableAndLink'
import WhatsAppButton from '@/components/WhatsAppButton/WhatsAppButton'

type QueryResult = NonNullable<
  NonNullable<
    ResultOf<typeof DYNAMIC_PAGE_QUERY>['pages']
  >['data'][number]['attributes']
>

interface Props {
  sections?: QueryResult['sections']
  structure?: QueryResult['structure']
}

const DynamicZone: FC<Props> = ({ sections, structure }) => (
  <>
    {sections?.map((s, i) => {
      if (!s?.__typename) {
        return
      } else if (s.__typename === 'ComponentBannersBannerWithCustomLinks') {
        const data = parseFragment(f.BannerWithCustomLinksFragment, s)
        return <BannerWithCustomLinks key={i} {...data} />
      } else if (s.__typename === 'ComponentBannersBannerWithLinks') {
        const data = parseFragment(f.BannerWithLinksFragment, s)
        return <BannerWithLinks key={i} {...data} />
      } else if (s.__typename === 'ComponentBannersCenteredBannerWithLinks') {
        const data = parseFragment(f.CenteredBannerWithLinksFragment, s)
        return <CenteredBannerWithLinks key={i} {...data} />
      } else if (s.__typename === 'ComponentCardsCardWithIconGrid') {
        const data = parseFragment(f.CardWithIconGridFragment, s)
        return <CardWithIconGrid key={i} {...data} />
      } else if (s.__typename === 'ComponentCardsCardWithImageGrid') {
        const data = parseFragment(f.CardWithImageGridFragment, s)
        return <CardWithImageGrid key={i} {...data} />
      } else if (s.__typename === 'ComponentFormEmbeddedForm') {
        const data = parseFragment(f.EmbeddedFormFragment, s)
        return <EmbeddedForm key={i} {...data} />
      } else if (s.__typename === 'ComponentFormGenericForm') {
        const data = parseFragment(f.GenericFormFragment, s)
        return <GenericForm key={i} {...data} />
      } else if (s.__typename === 'ComponentGeneralBooks') {
        const data = parseFragment(f.BooksFragment, s)
        return <Books key={i} {...data} />
      } else if (s.__typename === 'ComponentGeneralCourseGrid') {
        const data = parseFragment(f.CourseGridFragment, s)
        return <CourseGrid key={i} {...data} />
      } else if (s.__typename === 'ComponentGeneralContact') {
        const data = parseFragment(f.ContactFragment, s)
        return <Contact key={i} {...data} />
      } else if (s.__typename === 'ComponentGeneralEmployees') {
        const data = parseFragment(f.EmployeesFragment, s)
        return <Employees key={i} {...data} />
      } else if (s.__typename === 'ComponentGeneralFaq') {
        const data = parseFragment(f.FAQFragment, s)
        return <FAQ key={i} {...data} />
      } else if (s.__typename === 'ComponentGeneralLogos') {
        const data = parseFragment(f.LogosFragment, s)
        return <Logos key={i} {...data} />
      } else if (s.__typename === 'ComponentGeneralRatings') {
        const data = parseFragment(f.RatingsFragment, s)
        return <Ratings key={i} {...data} />
      } else if (s.__typename === 'ComponentMapMap') {
        const data = parseFragment(f.MapFragment, s)
        return <BrazilMap key={i} {...data} />
      } else if (s.__typename === 'ComponentPostDarkPostGrid') {
        const data = parseFragment(f.DarkPostGridFragment, s)
        return <DarkPostGrid key={i} {...data} />
      } else if (s.__typename === 'ComponentPostFeaturedPosts') {
        const data = parseFragment(f.FeaturedPostsFragment, s)
        return <FeaturedPosts key={i} {...data} />
      } else if (s.__typename === 'ComponentPostPostGrid') {
        const data = parseFragment(f.PostGridFragment, s)
        return <PostGrid key={i} {...data} />
      } else if (s.__typename === 'ComponentTextCenteredTextWithLink') {
        const data = parseFragment(f.CenteredTextWithLinkFragment, s)
        return <CenteredTextWithLink key={i} {...data} />
      } else if (s.__typename === 'ComponentTextDarkTextWithButton') {
        const data = parseFragment(f.DarkTextWithButtonFragment, s)
        return <DarkTextWithButton key={i} {...data} />
      } else if (s.__typename === 'ComponentTextDarkTextWithImage') {
        const data = parseFragment(f.DarkTextWithImageFragment, s)
        return <DarkTextWithImage key={i} {...data} />
      } else if (s.__typename === 'ComponentTextDarkTextWithSteps') {
        const data = parseFragment(f.DarkTextWithStepsFragment, s)
        return <DarkTextWithSteps key={i} {...data} />
      } else if (s.__typename === 'ComponentTextImageAndChecklist') {
        const data = parseFragment(f.ImageAndChecklistFragment, s)
        return <ImageAndChecklist key={i} {...data} />
      } else if (s.__typename === 'ComponentTextSimpleText') {
        const data = parseFragment(f.SimpleTextFragment, s)
        return <SimpleText key={i} {...data} />
      } else if (s.__typename === 'ComponentTextTextWithCards') {
        const data = parseFragment(f.TextWithCardsFragment, s)
        return <TextWithCards key={i} {...data} />
      } else if (s.__typename === 'ComponentTextTextWithChecklist') {
        const data = parseFragment(f.TextWithChecklistFragment, s)
        return <TextWithChecklist key={i} {...data} />
      } else if (s.__typename === 'ComponentTextTextWithComposedImage') {
        const data = parseFragment(f.TextWithComposedImageFragment, s)
        return <TextWithComposedImage key={i} {...data} />
      } else if (s.__typename === 'ComponentTextTextWithImage') {
        const data = parseFragment(f.TextWithImageFragment, s)
        return <TextWithImage key={i} {...data} />
      } else if (s.__typename === 'ComponentTextTextWithSteps') {
        const data = parseFragment(f.TextWithStepsFragment, s)
        return <TextWithSteps key={i} {...data} />
      } else if (s.__typename === 'ComponentTextTextWithTableAndCards') {
        const data = parseFragment(f.TextWithTableAndCardsFragment, s)
        return <TextWithTableAndCards key={i} {...data} />
      } else if (s.__typename === 'ComponentTextTextWithTableAndLink') {
        const data = parseFragment(f.TextWithTableAndLinkFragment, s)
        return <TextWithTableAndLink key={i} {...data} />
      }
    })}

    <WhatsAppButton whatsApp={structure?.whatsApp} />
  </>
)

export default DynamicZone
