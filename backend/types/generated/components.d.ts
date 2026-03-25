import type { Schema, Attribute } from '@strapi/strapi';

export interface TextTextWithTableAndLink extends Schema.Component {
  collectionName: 'components_text_text_with_table_and_links';
  info: {
    displayName: 'Text With Table And Link';
  };
  attributes: {
    title: Attribute.String & Attribute.Required;
    table: Attribute.Component<'table.table'> & Attribute.Required;
    footer: Attribute.RichText &
      Attribute.Required &
      Attribute.CustomField<
        'plugin::ckeditor.CKEditor',
        {
          output: 'HTML';
          preset: 'rich';
        }
      >;
    link: Attribute.Component<'general.link'> & Attribute.Required;
  };
}

export interface TextTextWithTableAndCards extends Schema.Component {
  collectionName: 'components_text_text_with_table_and_cards';
  info: {
    displayName: 'Text With Table And Cards';
  };
  attributes: {
    header: Attribute.Component<'general.title-and-subtitle'> &
      Attribute.Required;
    text: Attribute.Text & Attribute.Required;
    cards: Attribute.Component<'cards.card-with-button', true> &
      Attribute.Required;
    tableTitle: Attribute.String & Attribute.Required;
    table: Attribute.Component<'table.table'> & Attribute.Required;
    footer: Attribute.RichText &
      Attribute.CustomField<
        'plugin::ckeditor.CKEditor',
        {
          output: 'HTML';
          preset: 'rich';
        }
      >;
  };
}

export interface TextTextWithSteps extends Schema.Component {
  collectionName: 'components_text_text_with_steps';
  info: {
    displayName: 'Text With Steps';
    description: '';
  };
  attributes: {
    header: Attribute.Component<'general.title-and-subtitle'> &
      Attribute.Required;
    steps: Attribute.Component<'general.title-and-bold-subtitle', true> &
      Attribute.Required;
    button: Attribute.Component<'general.link'>;
    text: Attribute.RichText &
      Attribute.Required &
      Attribute.CustomField<
        'plugin::ckeditor.CKEditor',
        {
          output: 'HTML';
          preset: 'rich';
        }
      >;
  };
}

export interface TextTextWithImage extends Schema.Component {
  collectionName: 'components_text_text_with_images';
  info: {
    displayName: 'Text With Image';
    description: '';
  };
  attributes: {
    image: Attribute.Media<'images'> & Attribute.Required;
    whatsApp: Attribute.String;
    whatsAppLabel: Attribute.String;
    header: Attribute.Component<'general.title-and-subtitle'> &
      Attribute.Required;
    text: Attribute.RichText &
      Attribute.Required &
      Attribute.CustomField<
        'plugin::ckeditor.CKEditor',
        {
          output: 'HTML';
          preset: 'rich';
        }
      >;
    theme: Attribute.Component<'general.theme'>;
  };
}

export interface TextTextWithComposedImage extends Schema.Component {
  collectionName: 'components_text_text_with_composed_images';
  info: {
    displayName: 'Text With Composed Image';
  };
  attributes: {
    mainImage: Attribute.Media<'images'> & Attribute.Required;
    secondaryImage: Attribute.Media<'images'> & Attribute.Required;
    header: Attribute.Component<'general.title-and-subtitle'> &
      Attribute.Required;
    text: Attribute.RichText &
      Attribute.Required &
      Attribute.CustomField<
        'plugin::ckeditor.CKEditor',
        {
          output: 'HTML';
          preset: 'rich';
        }
      >;
    theme: Attribute.Component<'general.theme'>;
  };
}

export interface TextTextWithChecklist extends Schema.Component {
  collectionName: 'components_text_text_with_checklists';
  info: {
    displayName: 'Text With Checklist';
  };
  attributes: {
    header: Attribute.Component<'general.title-and-subtitle'> &
      Attribute.Required;
    text: Attribute.RichText &
      Attribute.Required &
      Attribute.CustomField<
        'plugin::ckeditor.CKEditor',
        {
          output: 'HTML';
          preset: 'rich';
        }
      >;
    checklist: Attribute.Component<'general.title-and-bold-subtitle', true>;
    theme: Attribute.Component<'general.theme'>;
  };
}

export interface TextTextWithCards extends Schema.Component {
  collectionName: 'components_text_text_with_cards';
  info: {
    displayName: 'Text With Cards';
  };
  attributes: {
    header: Attribute.Component<'general.title-and-subtitle'> &
      Attribute.Required;
    text: Attribute.Text & Attribute.Required;
    cards: Attribute.Component<'cards.card-with-button', true> &
      Attribute.Required;
  };
}

export interface TextSimpleText extends Schema.Component {
  collectionName: 'components_text_simple_texts';
  info: {
    displayName: 'Simple Text';
    description: '';
  };
  attributes: {
    content: Attribute.RichText &
      Attribute.Required &
      Attribute.CustomField<
        'plugin::ckeditor.CKEditor',
        {
          output: 'HTML';
          preset: 'rich';
        }
      >;
  };
}

export interface TextImageAndChecklist extends Schema.Component {
  collectionName: 'components_text_image_and_checklists';
  info: {
    displayName: 'Image And Checklist';
    description: '';
  };
  attributes: {
    title: Attribute.String & Attribute.Required;
    image: Attribute.Media<'images'> & Attribute.Required;
    columns: Attribute.Integer &
      Attribute.Required &
      Attribute.SetMinMax<
        {
          min: 1;
          max: 2;
        },
        number
      >;
    list: Attribute.Component<'general.bold-text', true> & Attribute.Required;
  };
}

export interface TextDarkTextWithSteps extends Schema.Component {
  collectionName: 'components_text_dark_text_with_steps';
  info: {
    displayName: 'Dark Text With Steps';
  };
  attributes: {
    columns: Attribute.Component<'text.dark-text-with-steps-column', true> &
      Attribute.Required;
    header: Attribute.Component<'general.title-and-subtitle'> &
      Attribute.Required;
  };
}

export interface TextDarkTextWithStepsColumn extends Schema.Component {
  collectionName: 'components_text_dark_text_with_steps_columns';
  info: {
    displayName: 'Dark Text With Steps Column';
  };
  attributes: {
    title: Attribute.String & Attribute.Required;
    text: Attribute.Text & Attribute.Required;
    steps: Attribute.Component<'general.title-and-bold-subtitle', true> &
      Attribute.Required;
  };
}

export interface TextDarkTextWithImage extends Schema.Component {
  collectionName: 'components_text_dark_text_with_images';
  info: {
    displayName: 'Dark Text With Image';
    description: '';
  };
  attributes: {
    title: Attribute.String & Attribute.Required;
    text: Attribute.RichText &
      Attribute.Required &
      Attribute.CustomField<
        'plugin::ckeditor.CKEditor',
        {
          output: 'HTML';
          preset: 'rich';
        }
      >;
    image: Attribute.Media<'images'> & Attribute.Required;
  };
}

export interface TextDarkTextWithButton extends Schema.Component {
  collectionName: 'components_text_dark_text_with_buttons';
  info: {
    displayName: 'Dark Text With Button';
    description: '';
  };
  attributes: {
    button: Attribute.Component<'general.link'>;
    header: Attribute.Component<'general.title-and-subtitle'> &
      Attribute.Required;
    text: Attribute.RichText &
      Attribute.Required &
      Attribute.CustomField<
        'plugin::ckeditor.CKEditor',
        {
          output: 'HTML';
          preset: 'rich';
        }
      >;
  };
}

export interface TextCenteredTextWithLink extends Schema.Component {
  collectionName: 'components_text_centered_text_with_links';
  info: {
    displayName: 'Centered Text With Link';
  };
  attributes: {
    header: Attribute.Component<'general.title-and-subtitle'> &
      Attribute.Required;
    text: Attribute.RichText &
      Attribute.Required &
      Attribute.CustomField<
        'plugin::ckeditor.CKEditor',
        {
          output: 'HTML';
          preset: 'rich';
        }
      >;
    link: Attribute.Component<'general.link'>;
    theme: Attribute.Component<'general.theme'>;
  };
}

export interface TableTable extends Schema.Component {
  collectionName: 'components_table_tables';
  info: {
    displayName: 'Table';
  };
  attributes: {
    columns: Attribute.Component<'table.table-column', true> &
      Attribute.Required;
  };
}

export interface TableTableColumn extends Schema.Component {
  collectionName: 'components_table_table_columns';
  info: {
    displayName: 'Table Column';
  };
  attributes: {
    cells: Attribute.Component<'table.table-cell', true> & Attribute.Required;
  };
}

export interface TableTableCell extends Schema.Component {
  collectionName: 'components_table_table_cells';
  info: {
    displayName: 'Table Cell';
  };
  attributes: {
    value: Attribute.String &
      Attribute.Required &
      Attribute.CustomField<
        'plugin::bold-title-editor.title',
        {
          output: 'html';
        }
      >;
    checkIcon: Attribute.Boolean &
      Attribute.Required &
      Attribute.DefaultTo<false>;
  };
}

export interface PostPostGrid extends Schema.Component {
  collectionName: 'components_post_post_grids';
  info: {
    displayName: 'Post Grid';
  };
  attributes: {
    items: Attribute.Component<'post.post-grid-item', true> &
      Attribute.Required;
  };
}

export interface PostPostGridItem extends Schema.Component {
  collectionName: 'components_post_post_grid_items';
  info: {
    displayName: 'Post Grid Item';
  };
  attributes: {
    columns: Attribute.Integer &
      Attribute.Required &
      Attribute.SetMinMax<
        {
          min: 1;
          max: 4;
        },
        number
      >;
    post: Attribute.Relation<
      'post.post-grid-item',
      'oneToOne',
      'api::post.post'
    >;
  };
}

export interface PostFeaturedPosts extends Schema.Component {
  collectionName: 'components_general_featured_posts';
  info: {
    displayName: 'Featured Posts';
    description: '';
  };
  attributes: {
    mainPost: Attribute.Relation<
      'post.featured-posts',
      'oneToOne',
      'api::post.post'
    >;
    featuredPosts: Attribute.Relation<
      'post.featured-posts',
      'oneToMany',
      'api::post.post'
    >;
  };
}

export interface PostDarkPostGrid extends Schema.Component {
  collectionName: 'components_post_dark_post_grids';
  info: {
    displayName: 'Dark Post Grid';
  };
  attributes: {
    items: Attribute.Component<'post.post-grid-item', true> &
      Attribute.Required;
    header: Attribute.Component<'general.title-and-subtitle'> &
      Attribute.Required;
  };
}

export interface MapMap extends Schema.Component {
  collectionName: 'components_map_maps';
  info: {
    displayName: 'Map';
    description: '';
  };
  attributes: {
    title: Attribute.String & Attribute.Required;
    states: Attribute.Component<'map.map-state', true>;
    numbers: Attribute.Component<'general.title-and-subtitle', true> &
      Attribute.Required;
  };
}

export interface MapMapState extends Schema.Component {
  collectionName: 'components_map_map_states';
  info: {
    displayName: 'Map State';
  };
  attributes: {
    state: Attribute.Enumeration<
      [
        'AC',
        'AL',
        'AM',
        'AP',
        'BA',
        'CE',
        'ES',
        'GO',
        'MA',
        'MG',
        'MS',
        'MT',
        'PA',
        'PB',
        'PE',
        'PI',
        'PR',
        'RJ',
        'RN',
        'RO',
        'RR',
        'RS',
        'SC',
        'SE',
        'SP',
        'TO'
      ]
    > &
      Attribute.Required;
    text: Attribute.String & Attribute.Required;
  };
}

export interface GeneralTitleAndSubtitle extends Schema.Component {
  collectionName: 'components_general_title_and_subtitles';
  info: {
    displayName: 'Title And Subtitle';
    description: '';
  };
  attributes: {
    title: Attribute.String;
    subtitle: Attribute.String;
  };
}

export interface GeneralTitleAndBoldSubtitle extends Schema.Component {
  collectionName: 'components_general_title_and_bold_subtitles';
  info: {
    displayName: 'Title And Bold Subtitle';
    description: '';
  };
  attributes: {
    title: Attribute.String;
    subtitle: Attribute.String &
      Attribute.CustomField<
        'plugin::bold-title-editor.title',
        {
          output: 'html';
        }
      >;
  };
}

export interface GeneralTheme extends Schema.Component {
  collectionName: 'components_general_themes';
  info: {
    displayName: 'Theme';
  };
  attributes: {
    background: Attribute.Enumeration<['Branco', 'Cinza', 'Escuro']>;
  };
}

export interface GeneralText extends Schema.Component {
  collectionName: 'components_general_texts';
  info: {
    displayName: 'Text';
  };
  attributes: {
    label: Attribute.String & Attribute.Required;
  };
}

export interface GeneralStructure extends Schema.Component {
  collectionName: 'components_general_structures';
  info: {
    displayName: 'Structure';
  };
  attributes: {
    seoTitle: Attribute.String & Attribute.Required;
    seoDescription: Attribute.Text & Attribute.Required;
    whatsApp: Attribute.String;
    ogImage: Attribute.Media<'images'>;
  };
}

export interface GeneralRatings extends Schema.Component {
  collectionName: 'components_general_ratings';
  info: {
    displayName: 'Ratings';
    description: '';
  };
  attributes: {
    ratings: Attribute.Relation<
      'general.ratings',
      'oneToMany',
      'api::rating.rating'
    >;
    text: Attribute.String &
      Attribute.Required &
      Attribute.CustomField<
        'plugin::bold-title-editor.title',
        {
          output: 'html';
        }
      >;
    header: Attribute.Component<'general.title-and-subtitle'> &
      Attribute.Required;
  };
}

export interface GeneralMobileAndDesktopImages extends Schema.Component {
  collectionName: 'components_general_mobile_and_desktop_images';
  info: {
    displayName: 'Mobile And Desktop Images';
  };
  attributes: {
    mobile: Attribute.Media<'images'> & Attribute.Required;
    desktop: Attribute.Media<'images'> & Attribute.Required;
  };
}

export interface GeneralLogos extends Schema.Component {
  collectionName: 'components_general_logos';
  info: {
    displayName: 'Logos';
    description: '';
  };
  attributes: {
    items: Attribute.Relation<'general.logos', 'oneToMany', 'api::logo.logo'>;
  };
}

export interface GeneralLink extends Schema.Component {
  collectionName: 'components_general_links';
  info: {
    displayName: 'Link';
  };
  attributes: {
    label: Attribute.String & Attribute.Required;
    url: Attribute.String & Attribute.Required;
  };
}

export interface GeneralLinkWithImage extends Schema.Component {
  collectionName: 'components_general_link_with_images';
  info: {
    displayName: 'Link With Image';
  };
  attributes: {
    label: Attribute.String & Attribute.Required;
    url: Attribute.String & Attribute.Required;
    image: Attribute.Media<'images'> & Attribute.Required;
  };
}

export interface GeneralFaq extends Schema.Component {
  collectionName: 'components_general_faqs';
  info: {
    displayName: 'FAQ';
    description: '';
  };
  attributes: {
    faqs: Attribute.Relation<'general.faq', 'oneToMany', 'api::faq.faq'>;
    text: Attribute.String &
      Attribute.Required &
      Attribute.CustomField<
        'plugin::bold-title-editor.title',
        {
          output: 'html';
        }
      >;
    header: Attribute.Component<'general.title-and-subtitle'> &
      Attribute.Required;
  };
}

export interface GeneralEmployees extends Schema.Component {
  collectionName: 'components_general_employees';
  info: {
    displayName: 'Employees';
    description: '';
  };
  attributes: {
    header: Attribute.Component<'general.title-and-subtitle'> &
      Attribute.Required;
    featuredEmployees: Attribute.Relation<
      'general.employees',
      'oneToMany',
      'api::employee.employee'
    >;
    employees: Attribute.Relation<
      'general.employees',
      'oneToMany',
      'api::employee.employee'
    >;
  };
}

export interface GeneralCustomLink extends Schema.Component {
  collectionName: 'components_general_custom_links';
  info: {
    displayName: 'Custom Link';
  };
  attributes: {
    icon: Attribute.Media<'images'> & Attribute.Required;
    label: Attribute.String & Attribute.Required;
    title: Attribute.String & Attribute.Required;
    url: Attribute.String & Attribute.Required;
  };
}

export interface GeneralCourseGrid extends Schema.Component {
  collectionName: 'components_general_course_grids';
  info: {
    displayName: 'Course Grid';
    description: '';
  };
  attributes: {
    items: Attribute.Relation<
      'general.course-grid',
      'oneToMany',
      'api::course.course'
    >;
  };
}

export interface GeneralContact extends Schema.Component {
  collectionName: 'components_general_contacts';
  info: {
    displayName: 'Contact';
    description: '';
  };
  attributes: {
    whatsApp: Attribute.String;
    phone: Attribute.String;
    email: Attribute.String;
    officeHours: Attribute.String;
    header: Attribute.Component<'general.title-and-bold-subtitle'> &
      Attribute.Required;
    form: Attribute.Relation<'general.contact', 'oneToOne', 'api::form.form'>;
  };
}

export interface GeneralBooks extends Schema.Component {
  collectionName: 'components_general_books';
  info: {
    displayName: 'Books';
    description: '';
  };
  attributes: {
    header: Attribute.Component<'general.title-and-bold-subtitle'> &
      Attribute.Required;
    items: Attribute.Relation<'general.books', 'oneToMany', 'api::book.book'>;
  };
}

export interface GeneralBoldText extends Schema.Component {
  collectionName: 'components_general_bold_texts';
  info: {
    displayName: 'Bold Text';
  };
  attributes: {
    label: Attribute.String &
      Attribute.Required &
      Attribute.CustomField<
        'plugin::bold-title-editor.title',
        {
          output: 'html';
        }
      >;
  };
}

export interface FormGenericForm extends Schema.Component {
  collectionName: 'components_form_generic_forms';
  info: {
    displayName: 'Generic Form';
    description: '';
  };
  attributes: {
    header: Attribute.Component<'general.title-and-bold-subtitle'> &
      Attribute.Required;
    form: Attribute.Relation<'form.generic-form', 'oneToOne', 'api::form.form'>;
  };
}

export interface FormFormText extends Schema.Component {
  collectionName: 'components_form_form_texts';
  info: {
    displayName: 'Form Text';
  };
  attributes: {
    label: Attribute.String & Attribute.Required;
    placeholder: Attribute.String & Attribute.Required;
    name: Attribute.String & Attribute.Required;
    required: Attribute.Boolean &
      Attribute.Required &
      Attribute.DefaultTo<false>;
  };
}

export interface FormFormSelect extends Schema.Component {
  collectionName: 'components_form_form_selects';
  info: {
    displayName: 'Form Select';
    description: '';
  };
  attributes: {
    label: Attribute.String & Attribute.Required;
    placeholder: Attribute.String & Attribute.Required;
    name: Attribute.String & Attribute.Required;
    options: Attribute.Text & Attribute.Required;
    size: Attribute.Enumeration<['Linha inteira', 'Meia linha']> &
      Attribute.Required;
    required: Attribute.Boolean &
      Attribute.Required &
      Attribute.DefaultTo<false>;
  };
}

export interface FormFormInput extends Schema.Component {
  collectionName: 'components_form_form_inputs';
  info: {
    displayName: 'Form Input';
  };
  attributes: {
    label: Attribute.String & Attribute.Required;
    placeholder: Attribute.String & Attribute.Required;
    name: Attribute.String & Attribute.Required;
    size: Attribute.Enumeration<['Linha inteira', 'Meia linha']> &
      Attribute.Required;
    required: Attribute.Boolean &
      Attribute.Required &
      Attribute.DefaultTo<false>;
  };
}

export interface FormFormFile extends Schema.Component {
  collectionName: 'components_form_form_files';
  info: {
    displayName: 'Form File';
    description: '';
  };
  attributes: {
    label: Attribute.String & Attribute.Required;
    placeholder: Attribute.String & Attribute.Required;
    name: Attribute.String & Attribute.Required;
    type: Attribute.Enumeration<['PDF', 'Imagem']>;
    required: Attribute.Boolean &
      Attribute.Required &
      Attribute.DefaultTo<false>;
  };
}

export interface FormEmbeddedForm extends Schema.Component {
  collectionName: 'components_form_embedded_forms';
  info: {
    displayName: 'Embedded Form';
  };
  attributes: {
    header: Attribute.Component<'general.title-and-bold-subtitle'>;
    form: Attribute.Relation<
      'form.embedded-form',
      'oneToOne',
      'api::embedded-form.embedded-form'
    >;
  };
}

export interface CardsCardWithImage extends Schema.Component {
  collectionName: 'components_cards_card_with_images';
  info: {
    displayName: 'Card With Image';
    description: '';
  };
  attributes: {
    link: Attribute.Component<'general.link'> & Attribute.Required;
    image: Attribute.Media<'images'> & Attribute.Required;
  };
}

export interface CardsCardWithImageGrid extends Schema.Component {
  collectionName: 'components_cards_card_with_image_grids';
  info: {
    displayName: 'Card With Image Grid';
  };
  attributes: {
    header: Attribute.Component<'general.title-and-bold-subtitle'> &
      Attribute.Required;
    columns: Attribute.Integer &
      Attribute.Required &
      Attribute.SetMinMax<
        {
          min: 1;
          max: 4;
        },
        number
      >;
    items: Attribute.Component<'cards.card-with-image', true> &
      Attribute.Required;
    theme: Attribute.Component<'general.theme'>;
  };
}

export interface CardsCardWithIcon extends Schema.Component {
  collectionName: 'components_cards_card_with_icons';
  info: {
    displayName: 'Card With Icon';
    description: '';
  };
  attributes: {
    title: Attribute.String & Attribute.Required;
    text: Attribute.Text & Attribute.Required;
    link: Attribute.Component<'general.link'>;
    icon: Attribute.Media<'images'> & Attribute.Required;
  };
}

export interface CardsCardWithIconGrid extends Schema.Component {
  collectionName: 'components_cards_card_with_icon_grids';
  info: {
    displayName: 'Card With Icon Grid';
  };
  attributes: {
    columns: Attribute.Integer &
      Attribute.Required &
      Attribute.SetMinMax<
        {
          min: 1;
          max: 6;
        },
        number
      >;
    items: Attribute.Component<'cards.card-with-icon', true> &
      Attribute.Required;
    theme: Attribute.Component<'general.theme'>;
  };
}

export interface CardsCardWithButton extends Schema.Component {
  collectionName: 'components_cards_card_with_buttons';
  info: {
    displayName: 'Card With Button';
  };
  attributes: {
    title: Attribute.String & Attribute.Required;
    text: Attribute.Text & Attribute.Required;
    button: Attribute.Component<'general.link'> & Attribute.Required;
    feature: Attribute.String;
  };
}

export interface BannersCenteredBannerWithLinks extends Schema.Component {
  collectionName: 'components_banners_centered_banner_with_links';
  info: {
    displayName: 'Centered Banner With Links';
    description: '';
  };
  attributes: {
    links: Attribute.Component<'general.link', true>;
    images: Attribute.Component<'general.mobile-and-desktop-images'> &
      Attribute.Required;
    content: Attribute.Component<'general.title-and-bold-subtitle'> &
      Attribute.Required;
  };
}

export interface BannersBannerWithLinks extends Schema.Component {
  collectionName: 'components_banners_banner_with_links';
  info: {
    displayName: 'Banner With Links';
    description: '';
  };
  attributes: {
    links: Attribute.Component<'general.link', true>;
    images: Attribute.Component<'general.mobile-and-desktop-images'> &
      Attribute.Required;
    content: Attribute.Component<'general.title-and-subtitle'> &
      Attribute.Required;
  };
}

export interface BannersBannerWithCustomLinks extends Schema.Component {
  collectionName: 'components_banners_banner_with_custom_links';
  info: {
    displayName: 'Banner With Custom Links';
    description: '';
  };
  attributes: {
    links: Attribute.Component<'general.custom-link', true>;
    content: Attribute.Component<'general.title-and-subtitle'> &
      Attribute.Required;
  };
}

declare module '@strapi/types' {
  export module Shared {
    export interface Components {
      'text.text-with-table-and-link': TextTextWithTableAndLink;
      'text.text-with-table-and-cards': TextTextWithTableAndCards;
      'text.text-with-steps': TextTextWithSteps;
      'text.text-with-image': TextTextWithImage;
      'text.text-with-composed-image': TextTextWithComposedImage;
      'text.text-with-checklist': TextTextWithChecklist;
      'text.text-with-cards': TextTextWithCards;
      'text.simple-text': TextSimpleText;
      'text.image-and-checklist': TextImageAndChecklist;
      'text.dark-text-with-steps': TextDarkTextWithSteps;
      'text.dark-text-with-steps-column': TextDarkTextWithStepsColumn;
      'text.dark-text-with-image': TextDarkTextWithImage;
      'text.dark-text-with-button': TextDarkTextWithButton;
      'text.centered-text-with-link': TextCenteredTextWithLink;
      'table.table': TableTable;
      'table.table-column': TableTableColumn;
      'table.table-cell': TableTableCell;
      'post.post-grid': PostPostGrid;
      'post.post-grid-item': PostPostGridItem;
      'post.featured-posts': PostFeaturedPosts;
      'post.dark-post-grid': PostDarkPostGrid;
      'map.map': MapMap;
      'map.map-state': MapMapState;
      'general.title-and-subtitle': GeneralTitleAndSubtitle;
      'general.title-and-bold-subtitle': GeneralTitleAndBoldSubtitle;
      'general.theme': GeneralTheme;
      'general.text': GeneralText;
      'general.structure': GeneralStructure;
      'general.ratings': GeneralRatings;
      'general.mobile-and-desktop-images': GeneralMobileAndDesktopImages;
      'general.logos': GeneralLogos;
      'general.link': GeneralLink;
      'general.link-with-image': GeneralLinkWithImage;
      'general.faq': GeneralFaq;
      'general.employees': GeneralEmployees;
      'general.custom-link': GeneralCustomLink;
      'general.course-grid': GeneralCourseGrid;
      'general.contact': GeneralContact;
      'general.books': GeneralBooks;
      'general.bold-text': GeneralBoldText;
      'form.generic-form': FormGenericForm;
      'form.form-text': FormFormText;
      'form.form-select': FormFormSelect;
      'form.form-input': FormFormInput;
      'form.form-file': FormFormFile;
      'form.embedded-form': FormEmbeddedForm;
      'cards.card-with-image': CardsCardWithImage;
      'cards.card-with-image-grid': CardsCardWithImageGrid;
      'cards.card-with-icon': CardsCardWithIcon;
      'cards.card-with-icon-grid': CardsCardWithIconGrid;
      'cards.card-with-button': CardsCardWithButton;
      'banners.centered-banner-with-links': BannersCenteredBannerWithLinks;
      'banners.banner-with-links': BannersBannerWithLinks;
      'banners.banner-with-custom-links': BannersBannerWithCustomLinks;
    }
  }
}
