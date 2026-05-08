import type { Schema, Struct } from '@strapi/strapi';

export interface BlocksBuildSection extends Struct.ComponentSchema {
  collectionName: 'components_blocks_build_sections';
  info: {
    description: 'Build your drone section content';
    displayName: 'Build Section';
    icon: 'layout';
  };
  attributes: {
    buttons: Schema.Attribute.Component<'shared.button', true>;
    description: Schema.Attribute.RichText;
    heading: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images'>;
  };
}

export interface BlocksCtaSection extends Struct.ComponentSchema {
  collectionName: 'components_blocks_cta_sections';
  info: {
    description: 'Call-to-action block with heading, rich text, and buttons';
    displayName: 'CTA Section';
    icon: 'bullhorn';
  };
  attributes: {
    buttons: Schema.Attribute.Component<'shared.button', true>;
    description: Schema.Attribute.RichText;
    title: Schema.Attribute.String;
  };
}

export interface BlocksDroneCard extends Struct.ComponentSchema {
  collectionName: 'components_blocks_drone_cards';
  info: {
    description: 'Reusable drone card with media, variants, and CTA links';
    displayName: 'Drone Card';
    icon: 'apps';
  };
  attributes: {
    description: Schema.Attribute.RichText;
    image: Schema.Attribute.Media<'images'>;
    links: Schema.Attribute.Component<'shared.button', true>;
    theme: Schema.Attribute.Enumeration<['light', 'dark']> &
      Schema.Attribute.DefaultTo<'light'>;
    title: Schema.Attribute.String;
    variant: Schema.Attribute.Enumeration<['large', 'small']> &
      Schema.Attribute.DefaultTo<'small'>;
  };
}

export interface BlocksDroneComponentsSection extends Struct.ComponentSchema {
  collectionName: 'components_blocks_drone_components_sections';
  info: {
    description: 'Drone components slider section';
    displayName: 'Drone Components Section';
    icon: 'grid';
  };
  attributes: {
    buttons: Schema.Attribute.Component<'shared.button', true>;
    description: Schema.Attribute.RichText;
    heading: Schema.Attribute.String;
    items: Schema.Attribute.Component<'home.drone-component-item', true>;
  };
}

export interface BlocksFaqSection extends Struct.ComponentSchema {
  collectionName: 'components_blocks_faq_sections';
  info: {
    description: 'Frequently asked questions section';
    displayName: 'FAQ Section';
    icon: 'question';
  };
  attributes: {
    description: Schema.Attribute.String;
    heading: Schema.Attribute.String;
    items: Schema.Attribute.Component<'home.faq-item', true>;
  };
}

export interface BlocksIndustryLogosSection extends Struct.ComponentSchema {
  collectionName: 'components_blocks_industry_logos_sections';
  info: {
    description: 'Industry logos slider section';
    displayName: 'Industry Logos Section';
    icon: 'apps';
  };
  attributes: {
    logos: Schema.Attribute.Component<'home.logo-item', true>;
  };
}

export interface BlocksNewsSection extends Struct.ComponentSchema {
  collectionName: 'components_blocks_news_sections';
  info: {
    description: 'News carousel section for homepage';
    displayName: 'News Section';
    icon: 'file';
  };
  attributes: {
    ctaLink: Schema.Attribute.String;
    ctaText: Schema.Attribute.String;
    description: Schema.Attribute.RichText;
    heading: Schema.Attribute.String;
    items: Schema.Attribute.Component<'home.news-item', true>;
  };
}

export interface BlocksOurDrones extends Struct.ComponentSchema {
  collectionName: 'components_blocks_our_drones';
  info: {
    description: 'Section block containing a repeatable list of drone cards';
    displayName: 'Our Drones';
    icon: 'grid';
  };
  attributes: {
    drones: Schema.Attribute.Component<'blocks.drone-card', true>;
    sectionTitle: Schema.Attribute.String;
  };
}

export interface BlocksPartnerLogosSection extends Struct.ComponentSchema {
  collectionName: 'components_blocks_partner_logos_sections';
  info: {
    description: 'Partner logos marquee section';
    displayName: 'Partner Logos Section';
    icon: 'landscape';
  };
  attributes: {
    description: Schema.Attribute.RichText;
    heading: Schema.Attribute.String;
    logos: Schema.Attribute.Component<'home.logo-item', true>;
  };
}

export interface BlocksSoftwareFeaturesSection extends Struct.ComponentSchema {
  collectionName: 'components_blocks_software_features_sections';
  info: {
    description: 'Software features cards for homepage';
    displayName: 'Software Features Section';
    icon: 'monitor';
  };
  attributes: {
    description: Schema.Attribute.RichText;
    heading: Schema.Attribute.String;
    items: Schema.Attribute.Component<'home.software-feature-item', true>;
  };
}

export interface BlocksSolutionsSection extends Struct.ComponentSchema {
  collectionName: 'components_blocks_solutions_sections';
  info: {
    description: 'Solutions slider section for homepage';
    displayName: 'Solutions Section';
    icon: 'apps';
  };
  attributes: {
    description: Schema.Attribute.RichText;
    heading: Schema.Attribute.String;
    items: Schema.Attribute.Component<'home.solution-item', true>;
  };
}

export interface BlocksSplitRevealSection extends Struct.ComponentSchema {
  collectionName: 'components_blocks_split_reveal_sections';
  info: {
    description: 'Intro split reveal content for homepage';
    displayName: 'Split Reveal Section';
    icon: 'heading';
  };
  attributes: {
    description: Schema.Attribute.Text;
    highlightedTextHtml: Schema.Attribute.RichText;
    subHead: Schema.Attribute.String;
  };
}

export interface BlocksStorySection extends Struct.ComponentSchema {
  collectionName: 'components_blocks_story_sections';
  info: {
    description: 'Success stories slider section';
    displayName: 'Story Section';
    icon: 'play';
  };
  attributes: {
    ctaLink: Schema.Attribute.String;
    ctaText: Schema.Attribute.String;
    heading: Schema.Attribute.String;
    items: Schema.Attribute.Component<'home.story-item', true>;
    subHead: Schema.Attribute.String;
  };
}

export interface BlocksTestimonialsSection extends Struct.ComponentSchema {
  collectionName: 'components_blocks_testimonials_sections';
  info: {
    description: 'Testimonials content for homepage';
    displayName: 'Testimonials Section';
    icon: 'quote';
  };
  attributes: {
    items: Schema.Attribute.Component<'home.testimonial-item', true>;
  };
}

export interface HomeBanner extends Struct.ComponentSchema {
  collectionName: 'components_home_banners';
  info: {
    description: 'Homepage hero with optional video background, media, and CTAs';
    displayName: 'Home Banner';
    icon: 'picture';
  };
  attributes: {
    backgroundVideoUrl: Schema.Attribute.String;
    buttons: Schema.Attribute.Component<'shared.button', true>;
    description: Schema.Attribute.RichText;
    droneImage: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String;
  };
}

export interface HomeDroneComponentItem extends Struct.ComponentSchema {
  collectionName: 'components_home_drone_component_items';
  info: {
    description: 'Single drone component slide item';
    displayName: 'Drone Component Item';
    icon: 'grid';
  };
  attributes: {
    description: Schema.Attribute.RichText;
    image: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String;
  };
}

export interface HomeFaqItem extends Struct.ComponentSchema {
  collectionName: 'components_home_faq_items';
  info: {
    description: 'Single FAQ question and answer';
    displayName: 'FAQ Item';
    icon: 'question';
  };
  attributes: {
    answer: Schema.Attribute.RichText;
    question: Schema.Attribute.String;
  };
}

export interface HomeLogoItem extends Struct.ComponentSchema {
  collectionName: 'components_home_logo_items';
  info: {
    description: 'Single logo item with image and alt';
    displayName: 'Logo Item';
    icon: 'picture';
  };
  attributes: {
    alt: Schema.Attribute.String;
    src: Schema.Attribute.Media<'images'>;
  };
}

export interface HomeNewsItem extends Struct.ComponentSchema {
  collectionName: 'components_home_news_items';
  info: {
    description: 'Single news card item';
    displayName: 'News Item';
    icon: 'file';
  };
  attributes: {
    desc: Schema.Attribute.RichText;
    image: Schema.Attribute.Media<'images'>;
    link: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface HomeSoftwareFeatureItem extends Struct.ComponentSchema {
  collectionName: 'components_home_software_feature_items';
  info: {
    description: 'Single software feature card';
    displayName: 'Software Feature Item';
    icon: 'monitor';
  };
  attributes: {
    description: Schema.Attribute.RichText;
    image: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String;
  };
}

export interface HomeSolutionItem extends Struct.ComponentSchema {
  collectionName: 'components_home_solution_items';
  info: {
    description: 'Single solution slide item';
    displayName: 'Solution Item';
    icon: 'apps';
  };
  attributes: {
    description: Schema.Attribute.RichText;
    image: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String;
  };
}

export interface HomeStoryItem extends Struct.ComponentSchema {
  collectionName: 'components_home_story_items';
  info: {
    description: 'Single story slide with video or image';
    displayName: 'Story Item';
    icon: 'play';
  };
  attributes: {
    desc: Schema.Attribute.RichText;
    duration: Schema.Attribute.Integer;
    image: Schema.Attribute.Media<'images'>;
    type: Schema.Attribute.Enumeration<['video', 'image']> &
      Schema.Attribute.DefaultTo<'video'>;
    video: Schema.Attribute.String;
  };
}

export interface HomeTestimonialItem extends Struct.ComponentSchema {
  collectionName: 'components_home_testimonial_items';
  info: {
    description: 'Single testimonial';
    displayName: 'Testimonial Item';
    icon: 'quote';
  };
  attributes: {
    image: Schema.Attribute.Media<'images'>;
    name: Schema.Attribute.String;
    quote: Schema.Attribute.RichText;
    role: Schema.Attribute.String;
  };
}

export interface NavigationFooterColumn extends Struct.ComponentSchema {
  collectionName: 'components_navigation_footer_columns';
  info: {
    description: 'Footer column with optional heading and links';
    displayName: 'Footer Column';
    icon: 'apps';
  };
  attributes: {
    heading: Schema.Attribute.String;
    links: Schema.Attribute.Component<'shared.navigation-link', true>;
    variant: Schema.Attribute.Enumeration<['default', 'compact']> &
      Schema.Attribute.DefaultTo<'default'>;
  };
}

export interface NavigationMegaPanel extends Struct.ComponentSchema {
  collectionName: 'components_navigation_mega_panels';
  info: {
    description: 'Mega menu panel: product teasers, link columns, promo';
    displayName: 'Mega Panel';
    icon: 'layout';
  };
  attributes: {
    linkColumnsLeft: Schema.Attribute.Component<
      'shared.navigation-column',
      true
    >;
    linkColumnsRight: Schema.Attribute.Component<
      'shared.navigation-column',
      true
    >;
    productTeasers: Schema.Attribute.Component<
      'shared.mega-product-teaser',
      true
    >;
    promoButton: Schema.Attribute.Component<'shared.button', false>;
    promoImage: Schema.Attribute.Media<'images'>;
  };
}

export interface SharedButton extends Struct.ComponentSchema {
  collectionName: 'components_shared_buttons';
  info: {
    description: 'Reusable CTA link aligned with frontend ActionButton variants';
    displayName: 'Button';
    icon: 'cursor';
  };
  attributes: {
    link: Schema.Attribute.String;
    openInNewTab: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    text: Schema.Attribute.String & Schema.Attribute.Required;
    type: Schema.Attribute.Enumeration<['border-btn', 'filled-btn', 'link']> &
      Schema.Attribute.DefaultTo<'link'>;
    variant: Schema.Attribute.Enumeration<
      [
        'primary',
        'secondary',
        'orange-border',
        'white-border',
        'white-filled',
        'white-filled-arrow',
        'arrow-btn-blk',
        'white-link',
        'dark-link',
      ]
    > &
      Schema.Attribute.DefaultTo<'primary'>;
  };
}

export interface SharedMedia extends Struct.ComponentSchema {
  collectionName: 'components_shared_media';
  info: {
    displayName: 'Media';
    icon: 'file-video';
  };
  attributes: {
    file: Schema.Attribute.Media<'images' | 'files' | 'videos'>;
  };
}

export interface SharedMegaProductTeaser extends Struct.ComponentSchema {
  collectionName: 'components_shared_mega_product_teasers';
  info: {
    description: 'Featured product card inside mega menu';
    displayName: 'Mega Product Teaser';
    icon: 'picture';
  };
  attributes: {
    image: Schema.Attribute.Media<'images'>;
    link: Schema.Attribute.String;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedMenuItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_menu_items';
  info: {
    description: 'Top-level nav item; dropdown uses flat Menu Sub Link children (no recursion)';
    displayName: 'Menu Item';
    icon: 'layer';
  };
  attributes: {
    children: Schema.Attribute.Component<'shared.menu-sub-link', true>;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    megaPanel: Schema.Attribute.Component<'navigation.mega-panel', false>;
    menuType: Schema.Attribute.Enumeration<
      ['simple_link', 'dropdown', 'mega', 'placeholder']
    > &
      Schema.Attribute.DefaultTo<'simple_link'>;
    openInNewTab: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    url: Schema.Attribute.String;
  };
}

export interface SharedMenuSubLink extends Struct.ComponentSchema {
  collectionName: 'components_shared_menu_sub_links';
  info: {
    description: 'Single dropdown link (non-recursive; avoids admin schema cycles)';
    displayName: 'Menu Sub Link';
    icon: 'link';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
    openInNewTab: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    url: Schema.Attribute.String;
  };
}

export interface SharedNavigationColumn extends Struct.ComponentSchema {
  collectionName: 'components_shared_navigation_columns';
  info: {
    description: 'Column heading with stacked links (mega menu centers)';
    displayName: 'Navigation Column';
    icon: 'bulletList';
  };
  attributes: {
    columnTitle: Schema.Attribute.String;
    links: Schema.Attribute.Component<'shared.navigation-link', true>;
  };
}

export interface SharedNavigationLink extends Struct.ComponentSchema {
  collectionName: 'components_shared_navigation_links';
  info: {
    description: 'Leaf menu link';
    displayName: 'Navigation Link';
    icon: 'link';
  };
  attributes: {
    isLink: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    openInNewTab: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    url: Schema.Attribute.String;
  };
}

export interface SharedQuote extends Struct.ComponentSchema {
  collectionName: 'components_shared_quotes';
  info: {
    displayName: 'Quote';
    icon: 'indent';
  };
  attributes: {
    body: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface SharedRichText extends Struct.ComponentSchema {
  collectionName: 'components_shared_rich_texts';
  info: {
    description: '';
    displayName: 'Rich text';
    icon: 'align-justify';
  };
  attributes: {
    body: Schema.Attribute.RichText;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seos';
  info: {
    description: 'Yoast-like meta fields for any page or entry';
    displayName: 'SEO';
    icon: 'search';
    name: 'Seo';
  };
  attributes: {
    canonicalURL: Schema.Attribute.String;
    metaDescription: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 320;
      }>;
    metaImage: Schema.Attribute.Media<'images'>;
    metaTitle: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 70;
      }>;
    noFollow: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    noIndex: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
  };
}

export interface SharedSlider extends Struct.ComponentSchema {
  collectionName: 'components_shared_sliders';
  info: {
    description: '';
    displayName: 'Slider';
    icon: 'address-book';
  };
  attributes: {
    files: Schema.Attribute.Media<'images', true>;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'blocks.build-section': BlocksBuildSection;
      'blocks.cta-section': BlocksCtaSection;
      'blocks.drone-card': BlocksDroneCard;
      'blocks.drone-components-section': BlocksDroneComponentsSection;
      'blocks.faq-section': BlocksFaqSection;
      'blocks.industry-logos-section': BlocksIndustryLogosSection;
      'blocks.news-section': BlocksNewsSection;
      'blocks.our-drones': BlocksOurDrones;
      'blocks.partner-logos-section': BlocksPartnerLogosSection;
      'blocks.software-features-section': BlocksSoftwareFeaturesSection;
      'blocks.solutions-section': BlocksSolutionsSection;
      'blocks.split-reveal-section': BlocksSplitRevealSection;
      'blocks.story-section': BlocksStorySection;
      'blocks.testimonials-section': BlocksTestimonialsSection;
      'home.banner': HomeBanner;
      'home.drone-component-item': HomeDroneComponentItem;
      'home.faq-item': HomeFaqItem;
      'home.logo-item': HomeLogoItem;
      'home.news-item': HomeNewsItem;
      'home.software-feature-item': HomeSoftwareFeatureItem;
      'home.solution-item': HomeSolutionItem;
      'home.story-item': HomeStoryItem;
      'home.testimonial-item': HomeTestimonialItem;
      'navigation.footer-column': NavigationFooterColumn;
      'navigation.mega-panel': NavigationMegaPanel;
      'shared.button': SharedButton;
      'shared.media': SharedMedia;
      'shared.mega-product-teaser': SharedMegaProductTeaser;
      'shared.menu-item': SharedMenuItem;
      'shared.menu-sub-link': SharedMenuSubLink;
      'shared.navigation-column': SharedNavigationColumn;
      'shared.navigation-link': SharedNavigationLink;
      'shared.quote': SharedQuote;
      'shared.rich-text': SharedRichText;
      'shared.seo': SharedSeo;
      'shared.slider': SharedSlider;
    }
  }
}
