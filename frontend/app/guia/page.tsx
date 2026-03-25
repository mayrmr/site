import { maskFragments } from 'gql.tada'
import { FC } from 'react'

import * as f from '@/graphql/queries/fragments'

import Collapsible from '@/components/Collapsible/Collapsible'
import DynamicZone from '@/components/DynamicZone/DynamicZone'
import type { PostType } from '@/components/PostGridCard/PostGridCard'

import styles from './page.module.scss'

const lorem = (length: number) =>
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.'
    .repeat(10)
    .split(' ')
    .slice(0, length)
    .join(' ')

const image = (icon = false) => ({
  data: {
    attributes: {
      url: icon ? '/images/guide/icon.png' : '/images/guide/background.jpg',
    },
  },
})

const link = (length = 2) => ({ label: lorem(length), url: '/' })

const post = (type: PostType) => ({
  data: {
    id: String(Date.now()),
    attributes: {
      type,
      title: lorem(20),
      image: image(),
      content: lorem(50),
      category: lorem(3),
    },
  },
})

const step = () => ({ title: lorem(7), subtitle: lorem(13) })

const tableColumn = () => ({
  cells: [
    { checkIcon: true, value: lorem(3) },
    { checkIcon: false, value: lorem(5) },
    { checkIcon: true, value: lorem(3) },
    { checkIcon: false, value: lorem(2) },
  ],
})

const employee = {
  attributes: {
    image: image(),
    name: lorem(3),
    role: lorem(2),
    phone: '(41) 9 9999-9999',
    email: 'email@domain.com',
    description: lorem(50),
    linkedin: lorem(5),
  },
}

const theme = () => {
  const arr = ['Branco', 'Cinza', 'Escuro'] as const
  const i = Math.floor(Math.random() * 3)
  return {
    background: arr[i],
  }
}

const fileField = {
  __typename: 'ComponentFormFormFile',
  label: 'Arquivo',
  name: 'arquivo-exemplo',
  placeholder: 'Selecione seu arquivo',
  type: 'Imagem',
  required: false,
} as const

const inputField = {
  __typename: 'ComponentFormFormInput',
  label: 'Texto',
  name: 'texto-exemplo',
  placeholder: 'Insira o texto',
  inputSize: 'Meia_linha',
  required: false,
} as const

const textField = {
  __typename: 'ComponentFormFormText',
  label: 'Texto longo',
  name: 'texto-longo-exemplo',
  placeholder: 'Insira o texto longo',
  required: false,
} as const

const selectField = {
  __typename: 'ComponentFormFormSelect',
  label: 'Opções',
  name: 'opcoes-exemplo',
  placeholder: 'Selecione uma opção',
  size: 'Meia_linha',
  options: 'Opção 1\nOpção 2',
  required: false,
} as const

const sections = [
  {
    component: 'Banner Com Links Customizados',
    data: maskFragments([f.BannerWithCustomLinksFragment], {
      __typename: 'ComponentBannersBannerWithCustomLinks',
      content: { title: lorem(2), subtitle: lorem(13) },
      links: [{ icon: image(true), title: lorem(2), ...link() }],
    }),
  },
  {
    component: 'Banner Com Links',
    data: maskFragments([f.BannerWithLinksFragment], {
      __typename: 'ComponentBannersBannerWithLinks',
      content: { title: lorem(2), subtitle: lorem(7) },
      images: { desktop: image(), mobile: image() },
      links: [link(), link(4)],
    }),
  },
  {
    component: 'Banner Centralizado Com Links',
    data: maskFragments([f.CenteredBannerWithLinksFragment], {
      __typename: 'ComponentBannersCenteredBannerWithLinks',
      content: { title: lorem(2), subtitle: lorem(7) },
      images: { desktop: image(), mobile: image() },
      links: [link(), link(4)],
    }),
  },
  {
    component: 'Grade de Cartões Com Ícone',
    data: maskFragments([f.CardWithIconGridFragment], {
      __typename: 'ComponentCardsCardWithIconGrid',
      theme: theme(),
      columnCount: 4,
      items: [
        { title: lorem(4), text: lorem(20), link: link(), icon: image(true) },
        { title: lorem(4), text: lorem(20), link: link(), icon: image(true) },
        { title: lorem(4), text: lorem(20), link: link(), icon: image(true) },
        { title: lorem(4), text: lorem(20), link: link(), icon: image(true) },
      ],
    }),
  },
  {
    component: 'Grade de Cartões Com Imagem',
    data: maskFragments([f.CardWithImageGridFragment], {
      __typename: 'ComponentCardsCardWithImageGrid',
      theme: theme(),
      columnCount: 3,
      header: { title: lorem(5), subtitle: lorem(15) },
      items: [
        { requiredLink: link(), image: image() },
        { requiredLink: link(), image: image() },
        { requiredLink: link(), image: image() },
        { requiredLink: link(), image: image() },
        { requiredLink: link(), image: image() },
        { requiredLink: link(), image: image() },
      ],
    }),
  },
  {
    component: 'Formulário Incorporado',
    data: maskFragments([f.EmbeddedFormFragment], {
      __typename: 'ComponentFormEmbeddedForm',
      form: {
        data: {
          attributes: {
            code: `<script data-b24-form="inline/7/0ent44" data-skip-moving="true">(function(w,d,u){var s=d.createElement('script');s.async=true;s.src=u+'?'+(Date.now()/180000|0);var h=d.getElementsByTagName('script')[0];h.parentNode.insertBefore(s,h);})(window,document,'https://cdn.bitrix24.com.br/b31096959/crm/form/loader_7.js');</script>`,
          },
        },
      },
      formHeader: { title: lorem(6), subtitle: lorem(10) },
    }),
  },
  {
    component: 'Formulário Genérico',
    data: maskFragments([f.GenericFormFragment], {
      __typename: 'ComponentFormGenericForm',
      header: { title: lorem(4), subtitle: lorem(50) },
      form: {
        data: {
          attributes: maskFragments([f.FormFragment], {
            button: 'ENVIAR CONTATO',
            emails: '',
            fields: [
              fileField,
              inputField,
              textField,
              selectField,
              inputField,
              textField,
              selectField,
            ],
            type: 'Exemplo',
          }),
        },
      },
    }),
  },
  {
    component: 'Livros',
    data: maskFragments([f.BooksFragment], {
      __typename: 'ComponentGeneralBooks',
      header: { title: lorem(5), subtitle: lorem(15) },
      books: {
        data: [
          { attributes: { name: lorem(10), url: '/', image: image() } },
          { attributes: { name: lorem(10), url: '/', image: image() } },
          { attributes: { name: lorem(10), url: '/', image: image() } },
          { attributes: { name: lorem(10), url: '/', image: image() } },
        ],
      },
    }),
  },
  {
    component: 'Grade de Cursos',
    data: maskFragments([f.CourseGridFragment], {
      __typename: 'ComponentGeneralCourseGrid',
      courses: {
        data: [
          {
            attributes: {
              title: lorem(10),
              type: 'Curso_ao_vivo',
              url: '/',
              description: lorem(50),
              image: image(),
            },
          },
          {
            attributes: {
              title: lorem(10),
              type: 'Curso_gravado',
              url: '/',
              description: lorem(50),
              image: image(),
            },
          },
        ],
      },
    }),
  },
  {
    component: 'Contatos',
    data: maskFragments([f.ContactFragment], {
      __typename: 'ComponentGeneralContact',
      whatsApp: '(41) 9 9999-9999',
      phone: '(41) 9 9999-9999',
      email: 'radar@radargestao.com.br',
      officeHours: 'Todos os dias, das 09:00 as 18:00 ',
      header: { title: lorem(4), subtitle: lorem(50) },
      form: {
        data: {
          attributes: maskFragments([f.FormFragment], {
            button: 'ENVIAR CONTATO',
            emails: '',
            fields: [fileField, inputField, textField, selectField],
            type: 'Exemplo',
          }),
        },
      },
    }),
  },
  {
    component: 'Colaboradores',
    data: maskFragments([f.EmployeesFragment], {
      __typename: 'ComponentGeneralEmployees',
      header: { title: lorem(8), subtitle: lorem(10) },
      featuredEmployees: {
        data: [employee, employee, employee],
      },
      employees: {
        data: [
          employee,
          employee,
          employee,
          employee,
          employee,
          employee,
          employee,
          employee,
          employee,
          employee,
          employee,
          employee,
          employee,
        ],
      },
    }),
  },
  {
    component: 'FAQ',
    data: maskFragments([f.FAQFragment], {
      __typename: 'ComponentGeneralFaq',
      text: lorem(30),
      header: { title: lorem(8), subtitle: lorem(10) },
      faqs: {
        data: [
          { attributes: { question: lorem(10), answer: lorem(30) } },
          { attributes: { question: lorem(13), answer: lorem(30) } },
          { attributes: { question: lorem(9), answer: lorem(30) } },
          { attributes: { question: lorem(4), answer: lorem(30) } },
          { attributes: { question: lorem(10), answer: lorem(30) } },
        ],
      },
    }),
  },
  {
    component: 'Logos',
    data: maskFragments([f.LogosFragment], {
      __typename: 'ComponentGeneralLogos',
      logos: {
        data: [
          { attributes: { ...link(), image: image(true) } },
          { attributes: { ...link(), image: image(true) } },
          { attributes: { ...link(), image: image(true) } },
          { attributes: { ...link(), image: image(true) } },
        ],
      },
    }),
  },
  {
    component: 'Avaliações',
    data: maskFragments([f.RatingsFragment], {
      __typename: 'ComponentGeneralRatings',
      text: lorem(30),
      header: { title: lorem(6), subtitle: lorem(10) },
      ratings: {
        data: [
          {
            attributes: {
              company: lorem(3),
              instagram: lorem(2),
              rating: lorem(50),
              user: lorem(3),
              date: new Date().toISOString(),
              logo: image(true),
            },
          },
        ],
      },
    }),
  },
  {
    component: 'Mapa',
    data: maskFragments([f.MapFragment], {
      __typename: 'ComponentMapMap',
      title: lorem(7),
      states: [{ state: 'PR', text: lorem(8) }],
      numbers: [
        { title: '2000', subtitle: lorem(5) },
        { title: '2000', subtitle: lorem(5) },
        { title: '2000', subtitle: lorem(5) },
        { title: '2000', subtitle: lorem(5) },
        { title: '2000', subtitle: lorem(5) },
        { title: '2000', subtitle: lorem(5) },
      ],
    }),
  },
  {
    component: 'Grade Escura de Posts',
    data: maskFragments([f.DarkPostGridFragment], {
      __typename: 'ComponentPostDarkPostGrid',
      header: { title: lorem(6), subtitle: lorem(10) },
      items: [
        { columns: 1, post: post('Postagem') },
        { columns: 2, post: post('Podcast') },
        { columns: 1, post: post('Video') },
      ],
    }),
  },
  {
    component: 'Posts Em Destaque',
    data: maskFragments([f.FeaturedPostsFragment], {
      __typename: 'ComponentPostFeaturedPosts',
      mainPost: post('Postagem'),
      featuredPosts: {
        data: [
          post('Postagem').data,
          post('Postagem').data,
          post('Postagem').data,
        ],
      },
    }),
  },
  {
    component: 'Grade de Posts',
    data: maskFragments([f.PostGridFragment], {
      __typename: 'ComponentPostPostGrid',
      items: [
        { columns: 1, post: post('Postagem') },
        { columns: 2, post: post('Podcast') },
        { columns: 1, post: post('Video') },
      ],
    }),
  },
  {
    component: 'Texto Centralizado Com Link',
    data: maskFragments([f.CenteredTextWithLinkFragment], {
      __typename: 'ComponentTextCenteredTextWithLink',
      theme: theme(),
      text: lorem(50),
      header: { title: lorem(6), subtitle: lorem(10) },
      link: link(3),
    }),
  },
  {
    component: 'Texto Escuro Com Botão',
    data: maskFragments([f.DarkTextWithButtonFragment], {
      __typename: 'ComponentTextDarkTextWithButton',
      text: lorem(50),
      header: { title: lorem(6), subtitle: lorem(10) },
      button: link(3),
    }),
  },
  {
    component: 'Texto Escuro Com Imagem',
    data: maskFragments([f.DarkTextWithImageFragment], {
      __typename: 'ComponentTextDarkTextWithImage',
      title: lorem(3),
      text: lorem(250),
      image: image(),
    }),
  },
  {
    component: 'Texto Escuro Com Passo a Passo',
    data: maskFragments([f.DarkTextWithStepsFragment], {
      __typename: 'ComponentTextDarkTextWithSteps',
      header: { title: lorem(6), subtitle: lorem(10) },
      columns: [
        {
          title: lorem(5),
          text: lorem(100),
          steps: [step(), step(), step()],
        },
        {
          title: lorem(5),
          text: lorem(100),
          steps: [step(), step(), step(), step()],
        },
        {
          title: lorem(5),
          text: lorem(100),
          steps: [step(), step(), step(), step(), step()],
        },
      ],
    }),
  },
  {
    component: 'Texto e Checklist',
    data: maskFragments([f.ImageAndChecklistFragment], {
      __typename: 'ComponentTextImageAndChecklist',
      title: lorem(10),
      columnCount: 2,
      image: image(),
      list: [
        { label: lorem(10) },
        { label: lorem(10) },
        { label: lorem(10) },
        { label: lorem(10) },
        { label: lorem(10) },
        { label: lorem(10) },
      ],
    }),
  },
  {
    component: 'Texto Simples',
    data: maskFragments([f.SimpleTextFragment], {
      __typename: 'ComponentTextSimpleText',
      requiredContent: `<h1>Lorem ipsum</h1>${lorem(500)}`,
    }),
  },
  {
    component: 'Texto Com Cartões',
    data: maskFragments([f.TextWithCardsFragment], {
      __typename: 'ComponentTextTextWithCards',
      text: lorem(50),
      header: { title: lorem(6), subtitle: lorem(10) },
      cards: [
        {
          title: lorem(2),
          text: lorem(17),
          button: link(),
          feature: '',
        },
        {
          title: lorem(3),
          text: lorem(17),
          feature: 'Mais vendido',
          button: link(),
        },
        {
          title: lorem(2),
          text: lorem(17),
          button: link(),
          feature: '',
        },
      ],
    }),
  },
  {
    component: 'Texto Com Checklist',
    data: maskFragments([f.TextWithChecklistFragment], {
      __typename: 'ComponentTextTextWithChecklist',
      theme: theme(),
      text: lorem(50),
      header: { title: lorem(6), subtitle: lorem(10) },
      checklist: [
        { title: lorem(10), subtitle: lorem(20) },
        { title: lorem(10), subtitle: lorem(20) },
        { title: lorem(10), subtitle: lorem(20) },
        { title: lorem(10), subtitle: lorem(20) },
      ],
    }),
  },
  {
    component: 'Texto Com Imagens Compostas',
    data: maskFragments([f.TextWithComposedImageFragment], {
      __typename: 'ComponentTextTextWithComposedImage',
      theme: theme(),
      text: lorem(50),
      header: { title: lorem(6), subtitle: lorem(10) },
      mainImage: image(),
      secondaryImage: image(),
    }),
  },
  {
    component: 'Texto Com Imagem',
    data: maskFragments([f.TextWithImageFragment], {
      __typename: 'ComponentTextTextWithImage',
      theme: theme(),
      text: lorem(50),
      header: { title: lorem(6), subtitle: lorem(10) },
      image: image(),
      whatsAppLabel: 'Entre em contato',
      whatsAppNumber: '(41) 9 9999-9999',
    }),
  },
  {
    component: 'Texto Com Passo a Passo',
    data: maskFragments([f.TextWithStepsFragment], {
      __typename: 'ComponentTextTextWithSteps',
      text: lorem(50),
      header: { title: lorem(6), subtitle: lorem(10) },
      steps: [step(), step(), step()],
      button: link(),
    }),
  },
  {
    component: 'Texto Com Tabela e Cartões',
    data: maskFragments([f.TextWithTableAndCardsFragment], {
      __typename: 'ComponentTextTextWithTableAndCards',
      text: lorem(50),
      footer: lorem(50),
      header: { title: lorem(6), subtitle: lorem(10) },
      tableTitle: lorem(8),
      cards: [
        {
          title: lorem(2),
          text: lorem(17),
          button: link(),
          feature: '',
        },
        {
          title: lorem(3),
          text: lorem(17),
          feature: 'Mais vendido',
          button: link(),
        },
        {
          title: lorem(2),
          text: lorem(17),
          button: link(),
          feature: '',
        },
      ],
      table: {
        columns: [tableColumn(), tableColumn(), tableColumn()],
      },
    }),
  },
  {
    component: 'Texto Com Tabela e Link',
    data: maskFragments([f.TextWithTableAndLinkFragment], {
      __typename: 'ComponentTextTextWithTableAndLink',
      title: lorem(8),
      footerText: lorem(50),
      table: {
        columns: [tableColumn(), tableColumn(), tableColumn()],
      },
      requiredLink: link(),
    }),
  },
]

const GuidePage: FC = async () => {
  return (
    <div className={styles.wrapper}>
      {sections.map((s, i) => (
        <Collapsible key={i} title={s.component}>
          <DynamicZone sections={[s.data]} />
        </Collapsible>
      ))}
    </div>
  )
}

export default GuidePage
