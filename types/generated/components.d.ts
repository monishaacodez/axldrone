import type { Schema, Struct } from '@strapi/strapi';

export interface AboutCard extends Struct.ComponentSchema {
  collectionName: 'components_about_cards';
  info: {
    displayName: 'Card';
    icon: 'file';
  };
  attributes: {
    CardDescription: Schema.Attribute.Text;
    CardImage: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    CardImageAlt: Schema.Attribute.String;
    CardTitle: Schema.Attribute.String;
  };
}

export interface AboutGlobalPresence extends Struct.ComponentSchema {
  collectionName: 'components_about_global_presences';
  info: {
    displayName: 'Global Presence';
    icon: 'puzzle';
  };
  attributes: {
    Description: Schema.Attribute.Text;
    Title: Schema.Attribute.String;
  };
}

export interface AboutGridCard extends Struct.ComponentSchema {
  collectionName: 'components_about_grid_cards';
  info: {
    displayName: 'Grid Card';
    icon: 'archive';
  };
  attributes: {
    CardDescription: Schema.Attribute.String;
    CardImage: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    CardImageAlt: Schema.Attribute.String;
    CardLocation: Schema.Attribute.String;
    CardTitle: Schema.Attribute.String;
  };
}

export interface AboutItem extends Struct.ComponentSchema {
  collectionName: 'components_about_items';
  info: {
    displayName: 'item';
    icon: 'book';
  };
  attributes: {
    label: Schema.Attribute.String;
    value: Schema.Attribute.String;
  };
}

export interface AboutOurStory extends Struct.ComponentSchema {
  collectionName: 'components_about_our_stories';
  info: {
    displayName: 'Our Story';
    icon: 'envelop';
  };
  attributes: {
    Description: Schema.Attribute.Text;
    highlightTitle: Schema.Attribute.String;
    label: Schema.Attribute.String;
    Stories: Schema.Attribute.Component<'about.story', true>;
    title: Schema.Attribute.String;
  };
}

export interface AboutStackedCards extends Struct.ComponentSchema {
  collectionName: 'components_about_stacked_cards';
  info: {
    displayName: 'Stacked Cards';
    icon: 'bulletList';
  };
  attributes: {
    Cards: Schema.Attribute.Component<'about.card', true>;
    Description: Schema.Attribute.Text;
    Title: Schema.Attribute.String;
  };
}

export interface AboutStatusCounter extends Struct.ComponentSchema {
  collectionName: 'components_about_status_counters';
  info: {
    displayName: 'Status Counter';
    icon: 'chartBubble';
  };
  attributes: {
    Items: Schema.Attribute.Component<'about.item', true>;
  };
}

export interface AboutStory extends Struct.ComponentSchema {
  collectionName: 'components_about_stories';
  info: {
    displayName: 'Story';
    icon: 'archive';
  };
  attributes: {
    Description: Schema.Attribute.Text;
    Image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    ImageAlt: Schema.Attribute.String;
  };
}

export interface AboutThreeColumnGrid extends Struct.ComponentSchema {
  collectionName: 'components_about_three_column_grids';
  info: {
    displayName: 'Three Column Grid';
    icon: 'dashboard';
  };
  attributes: {
    Description: Schema.Attribute.Text;
    GridCards: Schema.Attribute.Component<'about.grid-card', true>;
    Title: Schema.Attribute.String;
  };
}

export interface BlocksBuildSection extends Struct.ComponentSchema {
  collectionName: 'components_blocks_build_sections';
  info: {
    description: 'Build your drone section content';
    displayName: 'Build Section';
    icon: 'layout';
  };
  attributes: {
    buttons: Schema.Attribute.Component<'shared.button', true>;
    description: Schema.Attribute.Text;
    heading: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images'>;
    imageAlt: Schema.Attribute.String & Schema.Attribute.DefaultTo<''>;
  };
}

export interface BlocksCtaSection extends Struct.ComponentSchema {
  collectionName: 'components_blocks_cta_sections';
  info: {
    description: 'Call-to-action block with heading, plain text, and buttons';
    displayName: 'CTA Section';
    icon: 'bullhorn';
  };
  attributes: {
    buttons: Schema.Attribute.Component<'shared.button', true>;
    description: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface BlocksDroneCard extends Struct.ComponentSchema {
  collectionName: 'components_blocks_drone_cards';
  info: {
    description: 'One drone product card. Card size (large or small) is set automatically from its position in the Our Drones list\u2014do not reorder unless you intend to change the layout.';
    displayName: 'Drone Card';
    icon: 'apps';
  };
  attributes: {
    buttonTheme: Schema.Attribute.Enumeration<['dark', 'light']>;
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images'>;
    imageAlt: Schema.Attribute.String;
    links: Schema.Attribute.Component<'shared.button', true>;
    textLinks: Schema.Attribute.Component<'shared.simple-button', true>;
    theme: Schema.Attribute.Enumeration<['light', 'dark']> &
      Schema.Attribute.DefaultTo<'light'>;
    title: Schema.Attribute.String;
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
    description: Schema.Attribute.Text;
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
    ctaButtonLink: Schema.Attribute.String & Schema.Attribute.DefaultTo<''>;
    ctaButtonText: Schema.Attribute.String & Schema.Attribute.DefaultTo<''>;
    ctaDescription: Schema.Attribute.Text & Schema.Attribute.DefaultTo<''>;
    ctaTitle: Schema.Attribute.String & Schema.Attribute.DefaultTo<''>;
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
    ctaOpenInNewTab: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
    ctaText: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    heading: Schema.Attribute.String;
    items: Schema.Attribute.Component<'home.news-item', true>;
  };
}

export interface BlocksOurDrones extends Struct.ComponentSchema {
  collectionName: 'components_blocks_our_drones';
  info: {
    description: 'Homepage product grid. Card size is automatic from list order (see Drones field).';
    displayName: 'Our Drones';
    icon: 'grid';
  };
  attributes: {
    description: Schema.Attribute.Text;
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
    description: Schema.Attribute.Text;
    heading: Schema.Attribute.String;
    logos: Schema.Attribute.Component<'home.logo-item', true>;
  };
}

export interface BlocksSoftwareAppIntro extends Struct.ComponentSchema {
  collectionName: 'components_blocks_software_app_intros';
  info: {
    description: 'Top hero for the Software page: logo, highlighted intro line, store badges, phone mockup, and platform video strip.';
    displayName: 'Software app intro';
    icon: 'layout';
  };
  attributes: {
    appStoreBadge: Schema.Attribute.Media<'images'>;
    appStoreBadgeAlt: Schema.Attribute.String & Schema.Attribute.DefaultTo<''>;
    appStoreLabel: Schema.Attribute.String;
    appStoreLink: Schema.Attribute.String;
    backgroundMarqueeText: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'THE PLATFORM'>;
    introLine: Schema.Attribute.Text;
    logo: Schema.Attribute.Media<'images'>;
    logoAlt: Schema.Attribute.String & Schema.Attribute.DefaultTo<''>;
    phoneImage: Schema.Attribute.Media<'images'>;
    phoneImageAlt: Schema.Attribute.String & Schema.Attribute.DefaultTo<''>;
    platformDescription: Schema.Attribute.Text;
    platformTitle: Schema.Attribute.String;
    playIcon: Schema.Attribute.Media<'images'>;
    playIconAlt: Schema.Attribute.String & Schema.Attribute.DefaultTo<''>;
    playStoreBadge: Schema.Attribute.Media<'images'>;
    playStoreBadgeAlt: Schema.Attribute.String & Schema.Attribute.DefaultTo<''>;
    playStoreLink: Schema.Attribute.String;
    videoPreviewLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Take a Platform Tour'>;
    videoThumbnail: Schema.Attribute.Media<'images'>;
    videoThumbnailAlt: Schema.Attribute.String & Schema.Attribute.DefaultTo<''>;
    videoUrl: Schema.Attribute.String;
  };
}

export interface BlocksSoftwareAppLaunchBanner extends Struct.ComponentSchema {
  collectionName: 'components_blocks_software_app_launch_banners';
  info: {
    description: 'Full-width launch strip: headline with highlight line, hero graphic, store links, and primary download button.';
    displayName: 'Software app launch banner';
    icon: 'picture';
  };
  attributes: {
    appStoreBadge: Schema.Attribute.Media<'images'>;
    appStoreBadgeAlt: Schema.Attribute.String & Schema.Attribute.DefaultTo<''>;
    appStoreLink: Schema.Attribute.String;
    downloadButton: Schema.Attribute.Component<'shared.button', false>;
    extraText: Schema.Attribute.String;
    highlight: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images'>;
    imageAlt: Schema.Attribute.String & Schema.Attribute.DefaultTo<''>;
    playStoreBadge: Schema.Attribute.Media<'images'>;
    playStoreBadgeAlt: Schema.Attribute.String & Schema.Attribute.DefaultTo<''>;
    playStoreLink: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface BlocksSoftwareAudienceSection extends Struct.ComponentSchema {
  collectionName: 'components_blocks_software_audience_sections';
  info: {
    description: 'Who is it for: heading, intro, icon cards, and side illustration.';
    displayName: 'Software audience section';
    icon: 'user';
  };
  attributes: {
    description: Schema.Attribute.Text;
    heading: Schema.Attribute.String;
    items: Schema.Attribute.Component<'component-page.icon-feature-item', true>;
    sideImage: Schema.Attribute.Media<'images'>;
    sideImageAlt: Schema.Attribute.String & Schema.Attribute.DefaultTo<''>;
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
    description: Schema.Attribute.Text;
    heading: Schema.Attribute.String;
    items: Schema.Attribute.Component<'home.software-feature-item', true>;
  };
}

export interface BlocksSoftwarePageFeaturesSection
  extends Struct.ComponentSchema {
  collectionName: 'components_blocks_software_page_features_sections';
  info: {
    description: 'Features heading and repeatable cards for the dedicated /software page (icon + title + description).';
    displayName: 'Software page features grid';
    icon: 'apps';
  };
  attributes: {
    description: Schema.Attribute.Text;
    heading: Schema.Attribute.String;
    items: Schema.Attribute.Component<'home.software-page-feature-item', true>;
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
    description: Schema.Attribute.Text;
    heading: Schema.Attribute.String;
    items: Schema.Attribute.Component<'home.solution-item', true>;
  };
}

export interface BlocksSplitRevealSection extends Struct.ComponentSchema {
  collectionName: 'components_blocks_split_reveal_sections';
  info: {
    description: 'Intro split reveal: one plain-text line. Wrap phrases in {curly braces} for highlight styling (multiple allowed).';
    displayName: 'Split Reveal Section';
    icon: 'heading';
  };
  attributes: {
    description: Schema.Attribute.Text;
    headlineText: Schema.Attribute.Text;
    isHeading: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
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

export interface BlocksSupportCatalog extends Struct.ComponentSchema {
  collectionName: 'components_blocks_support_catalogs';
  info: {
    description: 'Tabbed product grid: add tab categories, then add each product card with its Detail page section (image, title, description, button, and full detail content).';
    displayName: 'Support \u2014 Product catalog';
    icon: 'apps';
  };
  attributes: {
    categories: Schema.Attribute.Component<'support.category', true>;
    products: Schema.Attribute.Component<'support.catalog-product', true>;
    sectionNote: Schema.Attribute.String & Schema.Attribute.DefaultTo<''>;
  };
}

export interface BlocksSupportHero extends Struct.ComponentSchema {
  collectionName: 'components_blocks_support_heroes';
  info: {
    description: 'Top banner with title, subtitle, and image. On detail pages, enable \u201CShow back link\u201D and set link text / URL.';
    displayName: 'Support \u2014 Hero';
    icon: 'picture';
  };
  attributes: {
    backLinkHref: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'/support'>;
    backLinkText: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Back to listing'>;
    image: Schema.Attribute.Media<'images'>;
    imageAlt: Schema.Attribute.String & Schema.Attribute.DefaultTo<''>;
    showBackLink: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.DefaultTo<'Support'>;
  };
}

export interface BlocksSupportProductShowcase extends Struct.ComponentSchema {
  collectionName: 'components_blocks_support_product_showcases';
  info: {
    description: 'Large product section on Support detail pages: title, description, watermark word, and product image.';
    displayName: 'Support \u2014 Product showcase';
    icon: 'layout';
  };
  attributes: {
    backgroundWord: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images'>;
    imageAlt: Schema.Attribute.String & Schema.Attribute.DefaultTo<''>;
    title: Schema.Attribute.String;
  };
}

export interface BlocksSupportResourcesSection extends Struct.ComponentSchema {
  collectionName: 'components_blocks_support_resources_sections';
  info: {
    description: 'List of manuals and documents on a Support product detail page.';
    displayName: 'Support \u2014 Downloads list';
    icon: 'file';
  };
  attributes: {
    items: Schema.Attribute.Component<'support.resource-item', true>;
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

export interface CareerBannerSection extends Struct.ComponentSchema {
  collectionName: 'components_career_banner_sections';
  info: {
    description: 'Career hero banner';
    displayName: 'Banner section';
    icon: 'layout';
  };
  attributes: {
    Button: Schema.Attribute.Component<'shared.button', false>;
    Description: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<"Join us in building intelligent drone systems that solve real-world challenges. At Axldrone, you'll work on cutting-edge technology, take ownership of meaningful projects, and collaborate with a team driven to push boundaries every day.">;
    Image: Schema.Attribute.Media<'images'>;
    ImageAlt: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Axldrone team and drone'>;
    Title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Shape the Future of Flight'>;
  };
}

export interface CareerIntroSection extends Struct.ComponentSchema {
  collectionName: 'components_career_intro_sections';
  info: {
    description: 'Life at Axldrone intro';
    displayName: 'Intro section';
    icon: 'apps';
  };
  attributes: {
    Body: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<"At Axldrone, you'll take ownership of meaningful work and collaborate with driven teams to solve real-world challenges across hardware, software, and intelligence. You'll learn by building--testing ideas, refining systems, and creating technology that operates beyond screens and into the field. It's a fast-paced, hands-on environment where curiosity is encouraged, initiative is valued, and every challenge becomes an opportunity to grow.">;
    Eyebrow: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'LIFE @AXLDRONE'>;
    Image: Schema.Attribute.Media<'images'>;
    ImageAlt: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Life at Axldrone team collaboration'>;
    Title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Take ownership, learn continuously, and build technology that works in the real world.'>;
  };
}

export interface CareerJobCard extends Struct.ComponentSchema {
  collectionName: 'components_career_job_cards';
  info: {
    description: 'Single open position card';
    displayName: 'Job card';
    icon: 'briefcase';
  };
  attributes: {
    Link: Schema.Attribute.String;
    Location: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Kochi, Kerala'>;
    Slug: Schema.Attribute.UID<'Title'> & Schema.Attribute.Required;
    Title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'Business Development Manager (Retail Sales)'>;
  };
}

export interface CareerJobDetailSection extends Struct.ComponentSchema {
  collectionName: 'components_career_job_detail_sections';
  info: {
    description: 'Section title with repeatable bullet lines (e.g. Qualifications, Soft skills, or any custom section)';
    displayName: 'Job detail section';
    icon: 'layer';
  };
  attributes: {
    lines: Schema.Attribute.Component<'career.text-line', true>;
    sectionTitle: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface CareerOpenPositionsSection extends Struct.ComponentSchema {
  collectionName: 'components_career_open_positions_sections';
  info: {
    description: 'Open positions heading and cards';
    displayName: 'Open positions section';
    icon: 'bulletList';
  };
  attributes: {
    Description: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'Explore current opportunities to build drone technology with impact.'>;
    Title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Open Positions'>;
  };
}

export interface CareerSplitRevealBlock extends Struct.ComponentSchema {
  collectionName: 'components_career_split_reveal_blocks';
  info: {
    description: 'Career split reveal text';
    displayName: 'Split reveal block';
    icon: 'paragraph';
  };
  attributes: {
    HeadlineText: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'Growth at Axldrone comes from solving real-world challenges {across hardware, software, and intelligence} --where you take ownership, gain hands-on experience, and keep pushing boundaries.'>;
    showHeading: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
  };
}

export interface CareerTextLine extends Struct.ComponentSchema {
  collectionName: 'components_career_text_lines';
  info: {
    description: 'Single bullet line inside a job detail section or Rent a Drone paragraph';
    displayName: 'Line';
    icon: 'bulletList';
  };
  attributes: {
    text: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface CaseStudyApplicationCards extends Struct.ComponentSchema {
  collectionName: 'components_case_study_application_cards';
  info: {
    displayName: 'Application Cards';
    icon: 'apps';
  };
  attributes: {
    cardDescription: Schema.Attribute.Text;
    cardTitle: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    imageAlt: Schema.Attribute.String;
  };
}

export interface CaseStudyApplications extends Struct.ComponentSchema {
  collectionName: 'components_case_study_applications';
  info: {
    displayName: 'Applications';
    icon: 'apps';
  };
  attributes: {
    Cards: Schema.Attribute.Component<'case-study.application-cards', true>;
    title: Schema.Attribute.String;
  };
}

export interface CaseStudyCaseStudyGallery extends Struct.ComponentSchema {
  collectionName: 'components_case_study_case_study_galleries';
  info: {
    displayName: 'Case Study Gallery';
    icon: 'landscape';
  };
  attributes: {
    mainImage: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    secondaryImages: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
  };
}

export interface CaseStudyCaseStudyVideo extends Struct.ComponentSchema {
  collectionName: 'components_case_study_case_study_videos';
  info: {
    displayName: 'Case Study Video';
    icon: 'play';
  };
  attributes: {
    thumbnail: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    VideoURL: Schema.Attribute.String;
  };
}

export interface CaseStudyDetailPage extends Struct.ComponentSchema {
  collectionName: 'components_case_study_detail_pages';
  info: {
    displayName: 'Detail Page';
    icon: 'earth';
  };
  attributes: {
    bannerDescription: Schema.Attribute.String;
    bannerImage: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    bannerImageAlt: Schema.Attribute.String;
    bannerLabel: Schema.Attribute.String;
    bannerTitle: Schema.Attribute.String;
    slug: Schema.Attribute.String;
  };
}

export interface CaseStudyDownloadSection extends Struct.ComponentSchema {
  collectionName: 'components_case_study_download_sections';
  info: {
    displayName: 'Download Section';
    icon: 'archive';
  };
  attributes: {
    pdfLabel: Schema.Attribute.String;
    pdfUrl: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface CaseStudyKeyHighlights extends Struct.ComponentSchema {
  collectionName: 'components_case_study_key_highlights';
  info: {
    displayName: 'Key Highlights';
    icon: 'archive';
  };
  attributes: {
    Item: Schema.Attribute.Component<'case-study.key-items', true>;
  };
}

export interface CaseStudyKeyItems extends Struct.ComponentSchema {
  collectionName: 'components_case_study_key_items';
  info: {
    displayName: 'Key Items';
    icon: 'cog';
  };
  attributes: {
    IsNumber: Schema.Attribute.Boolean;
    Label: Schema.Attribute.String;
    Value: Schema.Attribute.String;
  };
}

export interface CaseStudyLatestPosts extends Struct.ComponentSchema {
  collectionName: 'components_case_study_latest_posts';
  info: {
    displayName: 'Latest Posts';
    icon: 'folder';
  };
  attributes: {
    Posts: Schema.Attribute.Component<'component-page.post', true>;
    postTitle: Schema.Attribute.String;
  };
}

export interface CaseStudyListItems extends Struct.ComponentSchema {
  collectionName: 'components_case_study_list_items';
  info: {
    displayName: 'List Items';
    icon: 'dashboard';
  };
  attributes: {
    blog_detail: Schema.Attribute.Relation<
      'oneToOne',
      'api::blog-detail.blog-detail'
    >;
    buttonLink: Schema.Attribute.String;
    buttonText: Schema.Attribute.String;
    case_study_detail: Schema.Attribute.Relation<
      'oneToOne',
      'api::case-study-detail.case-study-detail'
    >;
    itemDate: Schema.Attribute.String;
    itemDescription: Schema.Attribute.Text;
    itemImage: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
    itemImageAlt: Schema.Attribute.String;
    itemTags: Schema.Attribute.String;
    itemTitle: Schema.Attribute.String;
  };
}

export interface CaseStudyListingGrid extends Struct.ComponentSchema {
  collectionName: 'components_case_study_listing_grids';
  info: {
    displayName: 'Listing Grid';
    icon: 'apps';
  };
  attributes: {
    listGridTitle: Schema.Attribute.String;
    listItem: Schema.Attribute.Component<'case-study.list-items', true>;
  };
}

export interface CaseStudyShareSection extends Struct.ComponentSchema {
  collectionName: 'components_case_study_share_sections';
  info: {
    displayName: 'Share Section';
    icon: 'thumbUp';
  };
  attributes: {
    facebookUrl: Schema.Attribute.String;
    linkedInUrl: Schema.Attribute.String;
    xUrl: Schema.Attribute.String;
  };
}

export interface CaseStudyTest extends Struct.ComponentSchema {
  collectionName: 'components_case_study_tests';
  info: {
    displayName: 'test';
  };
  attributes: {
    listGridTitle: Schema.Attribute.String;
  };
}

export interface ComponentPageIconFeatureItem extends Struct.ComponentSchema {
  collectionName: 'components_component_page_icon_feature_items';
  info: {
    description: 'One optional icon + title. Title can be saved first; the grid row appears only after an icon is uploaded.';
    displayName: 'Component feature icon';
    icon: 'grid';
  };
  attributes: {
    icon: Schema.Attribute.Media<'images'>;
    iconAlt: Schema.Attribute.String & Schema.Attribute.DefaultTo<''>;
    title: Schema.Attribute.String & Schema.Attribute.DefaultTo<''>;
  };
}

export interface ComponentPagePost extends Struct.ComponentSchema {
  collectionName: 'components_component_page_posts';
  info: {
    displayName: 'Post';
  };
  attributes: {
    Link: Schema.Attribute.String;
    postDescription: Schema.Attribute.Text;
    postImage: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    postImageAlt: Schema.Attribute.String;
    postTilte: Schema.Attribute.String;
  };
}

export interface ContactBannerSection extends Struct.ComponentSchema {
  collectionName: 'components_contact_banner_sections';
  info: {
    description: 'Contact page hero banner';
    displayName: 'Banner section';
    icon: 'layout';
  };
  attributes: {
    Description: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<"Whether you're curious or ready to deploy drones, we're here to help. Drop us your details, and we'll connect with you.">;
    Image: Schema.Attribute.Media<'images'>;
    ImageAlt: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Contact Axldrone'>;
    Title: Schema.Attribute.String & Schema.Attribute.DefaultTo<'Contact Us'>;
  };
}

export interface ContactInfoItem extends Struct.ComponentSchema {
  collectionName: 'components_contact_info_items';
  info: {
    description: 'Sidebar row: address (lines), phone, or email';
    displayName: 'Info item';
    icon: 'phone';
  };
  attributes: {
    itemType: Schema.Attribute.Enumeration<['address', 'phone', 'email']> &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'address'>;
    lines: Schema.Attribute.Component<'contact.text-line', true>;
    linkText: Schema.Attribute.String;
    linkValue: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ContactLocationCard extends Struct.ComponentSchema {
  collectionName: 'components_contact_location_cards';
  info: {
    description: 'Office or location card in the footer grid';
    displayName: 'Location card';
    icon: 'pinMap';
  };
  attributes: {
    lines: Schema.Attribute.Component<'contact.text-line', true>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ContactLocationsSection extends Struct.ComponentSchema {
  collectionName: 'components_contact_locations_sections';
  info: {
    description: 'Grid of office and location cards';
    displayName: 'Locations section';
    icon: 'globe';
  };
  attributes: {
    Locations: Schema.Attribute.Component<'contact.location-card', true>;
  };
}

export interface ContactMainSection extends Struct.ComponentSchema {
  collectionName: 'components_contact_main_sections';
  info: {
    description: 'Contact form heading and sidebar info';
    displayName: 'Main section';
    icon: 'layer';
  };
  attributes: {
    FormHeading: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<"Let's Start a Conversation">;
    FormSubheading: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'Share your details and our team will get back to you within 24 hours.'>;
    InfoItems: Schema.Attribute.Component<'contact.info-item', true>;
    mapLink: Schema.Attribute.String;
    mapLinkText: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'View On Map'>;
  };
}

export interface ContactTextLine extends Struct.ComponentSchema {
  collectionName: 'components_contact_text_lines';
  info: {
    description: 'Single line of text for contact address or location';
    displayName: 'Text line';
    icon: 'bulletList';
  };
  attributes: {
    text: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface HomeBanner extends Struct.ComponentSchema {
  collectionName: 'components_home_banners';
  info: {
    description: 'Homepage hero: optional background video with video poster, optional background image (replaces video when set), title, copy, and CTAs.';
    displayName: 'Home Banner';
    icon: 'picture';
  };
  attributes: {
    backgroundImage: Schema.Attribute.Media<'images'>;
    backgroundImageAlt: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<''>;
    backgroundVideoUrl: Schema.Attribute.String;
    buttons: Schema.Attribute.Component<'shared.button', true>;
    description: Schema.Attribute.Text;
    title: Schema.Attribute.String;
    videoPoster: Schema.Attribute.Media<'images'>;
    videoPosterAlt: Schema.Attribute.String & Schema.Attribute.DefaultTo<''>;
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
    button: Schema.Attribute.Component<'shared.button', false>;
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images'>;
    imageAlt: Schema.Attribute.String & Schema.Attribute.DefaultTo<''>;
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
    answer: Schema.Attribute.Text;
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
    button: Schema.Attribute.Component<'shared.button', false>;
    desc: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images'>;
    imageAlt: Schema.Attribute.String;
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
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images'>;
    imageAlt: Schema.Attribute.String;
    Link: Schema.Attribute.String;
    openInNewTab: Schema.Attribute.Boolean;
    title: Schema.Attribute.String;
  };
}

export interface HomeSoftwarePageFeatureItem extends Struct.ComponentSchema {
  collectionName: 'components_home_software_page_feature_items';
  info: {
    description: 'One feature tile for the /software features grid (icon + title + copy).';
    displayName: 'Software page feature card';
    icon: 'grid';
  };
  attributes: {
    description: Schema.Attribute.Text;
    icon: Schema.Attribute.Media<'images'>;
    iconAlt: Schema.Attribute.String;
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
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images'>;
    imageAlt: Schema.Attribute.String;
    link: Schema.Attribute.String;
    openInNewTab: Schema.Attribute.Boolean;
    title: Schema.Attribute.String;
  };
}

export interface HomeStoryItem extends Struct.ComponentSchema {
  collectionName: 'components_home_story_items';
  info: {
    description: 'Tab label (use {highlight} for accent) and video URL.';
    displayName: 'Story Item';
    icon: 'play';
  };
  attributes: {
    tabLabel: Schema.Attribute.Text;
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
    imageAlt: Schema.Attribute.String & Schema.Attribute.DefaultTo<''>;
    name: Schema.Attribute.String;
    quote: Schema.Attribute.Text & Schema.Attribute.Required;
    role: Schema.Attribute.String;
  };
}

export interface IndustryBenefitsBlock extends Struct.ComponentSchema {
  collectionName: 'components_industry_benefits_blocks';
  info: {
    displayName: 'Benefits Block';
    icon: 'house';
  };
  attributes: {
    Image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    ImageAlt: Schema.Attribute.String;
    Text: Schema.Attribute.String;
  };
}

export interface IndustryFeatureProduct extends Struct.ComponentSchema {
  collectionName: 'components_industry_feature_products';
  info: {
    displayName: 'Feature Product';
    icon: 'star';
  };
  attributes: {
    Card: Schema.Attribute.Component<'industry.product-card', true>;
    Description: Schema.Attribute.Text;
    Title: Schema.Attribute.String;
  };
}

export interface IndustryFullWidthSlider extends Struct.ComponentSchema {
  collectionName: 'components_industry_full_width_sliders';
  info: {
    displayName: 'Full Width Slider';
    icon: 'slideshow';
  };
  attributes: {
    Button: Schema.Attribute.Component<'shared.button', false>;
    Description: Schema.Attribute.Text;
    Slider: Schema.Attribute.Component<'industry.slider-media', true>;
    Title: Schema.Attribute.String;
  };
}

export interface IndustryImageBanner extends Struct.ComponentSchema {
  collectionName: 'components_industry_image_banners';
  info: {
    displayName: 'Image Banner';
    icon: 'landscape';
  };
  attributes: {
    Image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    ImageAlt: Schema.Attribute.String;
  };
}

export interface IndustryIntroSection extends Struct.ComponentSchema {
  collectionName: 'components_industry_intro_sections';
  info: {
    displayName: 'Intro Section';
    icon: 'chartCircle';
  };
  attributes: {};
}

export interface IndustryMediaContainer extends Struct.ComponentSchema {
  collectionName: 'components_industry_media_containers';
  info: {
    displayName: 'Media Container';
    icon: 'quote';
  };
  attributes: {
    Button: Schema.Attribute.Component<'shared.button', false>;
    Description: Schema.Attribute.RichText;
    Image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    ImageAlt: Schema.Attribute.String;
    Title: Schema.Attribute.String;
  };
}

export interface IndustryProductCard extends Struct.ComponentSchema {
  collectionName: 'components_industry_product_cards';
  info: {
    displayName: 'Product Card';
    icon: 'file';
  };
  attributes: {
    Button: Schema.Attribute.Component<'shared.button', false>;
    Description: Schema.Attribute.Text;
    Image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    ImageAlt: Schema.Attribute.String;
    Title: Schema.Attribute.String;
  };
}

export interface IndustryReadItems extends Struct.ComponentSchema {
  collectionName: 'components_industry_read_items';
  info: {
    displayName: 'Read Items';
    icon: 'layer';
  };
  attributes: {
    Date: Schema.Attribute.String;
    Image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    ImageAlt: Schema.Attribute.String;
    Link: Schema.Attribute.String;
    Title: Schema.Attribute.String;
  };
}

export interface IndustryReadSection extends Struct.ComponentSchema {
  collectionName: 'components_industry_read_sections';
  info: {
    displayName: 'Read Section';
    icon: 'book';
  };
  attributes: {
    Description: Schema.Attribute.String;
    Items: Schema.Attribute.Component<'industry.read-items', true>;
    Title: Schema.Attribute.String;
  };
}

export interface IndustrySliderMedia extends Struct.ComponentSchema {
  collectionName: 'components_industry_slider_medias';
  info: {
    displayName: 'Slider Media';
    icon: 'cast';
  };
  attributes: {
    Text: Schema.Attribute.Text;
    Video: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
  };
}

export interface IndustryTabViewItem extends Struct.ComponentSchema {
  collectionName: 'components_industry_tab_view_items';
  info: {
    displayName: 'Tab View Item';
    icon: 'archive';
  };
  attributes: {
    Description: Schema.Attribute.Text;
    Image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    ImageAlt: Schema.Attribute.String;
    Title: Schema.Attribute.String;
  };
}

export interface IndustryTabViewUseCases extends Struct.ComponentSchema {
  collectionName: 'components_industry_tab_view_use_cases_s';
  info: {
    displayName: 'Tab View(Use-cases)';
    icon: 'seed';
  };
  attributes: {
    Items: Schema.Attribute.Component<'industry.tab-view-item', true>;
    Label: Schema.Attribute.String;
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
    columnIndex: Schema.Attribute.Enumeration<['1', '2', '3', '4', '5']> &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'1'>;
    heading: Schema.Attribute.String;
    headingUrl: Schema.Attribute.String & Schema.Attribute.DefaultTo<''>;
    isLink: Schema.Attribute.Boolean;
    links: Schema.Attribute.Component<'shared.navigation-link', true>;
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

export interface NavigationMegaPanelIndustries extends Struct.ComponentSchema {
  collectionName: 'components_navigation_mega_panel_industries';
  info: {
    description: 'Industries mega menu: link columns, case studies, and promo';
    displayName: 'Mega panel (Industries)';
    icon: 'layout';
  };
  attributes: {
    caseStudies: Schema.Attribute.Component<
      'shared.mega-case-study-item',
      true
    >;
    caseStudiesTitle: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Case Studies'>;
    industryColumns: Schema.Attribute.Component<
      'shared.navigation-column',
      true
    >;
    promoButton: Schema.Attribute.Component<'shared.button', false>;
    promoImage: Schema.Attribute.Media<'images'>;
    sectionTitle: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Industries'>;
  };
}

export interface PageBannerSection extends Struct.ComponentSchema {
  collectionName: 'components_page_banner_sections';
  info: {
    description: 'Page hero banner (title, description, optional background image).';
    displayName: 'Banner section';
    icon: 'layout';
  };
  attributes: {
    Description: Schema.Attribute.Text;
    Image: Schema.Attribute.Media<'images'>;
    ImageAlt: Schema.Attribute.String;
    Title: Schema.Attribute.String;
  };
}

export interface PartnerLogo extends Struct.ComponentSchema {
  collectionName: 'components_partner_logos';
  info: {
    displayName: 'Logo';
    icon: 'cloud';
  };
  attributes: {
    Link: Schema.Attribute.String;
    logo: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    logoAlt: Schema.Attribute.String;
  };
}

export interface PartnerPartnerListing extends Struct.ComponentSchema {
  collectionName: 'components_partner_partner_listings';
  info: {
    displayName: 'Partner Listing';
    icon: 'apps';
  };
  attributes: {
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    imageAlt: Schema.Attribute.String;
    logos: Schema.Attribute.Component<'partner.partner-logo-listing', true>;
    title: Schema.Attribute.String;
  };
}

export interface PartnerPartnerListingBlock extends Struct.ComponentSchema {
  collectionName: 'components_partner_partner_listing_blocks';
  info: {
    displayName: 'Partner Listing Block';
    icon: 'dashboard';
  };
  attributes: {};
}

export interface PartnerPartnerLogoListing extends Struct.ComponentSchema {
  collectionName: 'components_partner_partner_logo_listings';
  info: {
    displayName: 'Partner Logo Listing';
    icon: 'bulletList';
  };
  attributes: {
    logo: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    logoAlt: Schema.Attribute.String;
  };
}

export interface PartnerPartnerSection extends Struct.ComponentSchema {
  collectionName: 'components_partner_partner_sections';
  info: {
    displayName: 'Partner Section';
    icon: 'apps';
  };
  attributes: {
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    imageAlt: Schema.Attribute.String;
    logos: Schema.Attribute.Component<'partner.logo', true>;
    title: Schema.Attribute.String;
  };
}

export interface ProductActionButton extends Struct.ComponentSchema {
  collectionName: 'components_product_action_buttons';
  info: {
    description: 'Product page buttons use the site default style; only label, link, variant classes, and options below are editable.';
    displayName: 'CTA button';
    icon: 'cursor';
  };
  attributes: {
    link: Schema.Attribute.String;
    openInNewTab: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    text: Schema.Attribute.String & Schema.Attribute.Required;
    type: Schema.Attribute.Enumeration<['border-btn', 'filled-btn', 'link']> &
      Schema.Attribute.DefaultTo<'border-btn'>;
    variant: Schema.Attribute.String;
  };
}

export interface ProductBrochureCta extends Struct.ComponentSchema {
  collectionName: 'components_product_brochure_ctas';
  info: {
    description: 'Heading, brochure thumbnail, PDF link, and download button text.';
    displayName: 'Brochure download CTA';
    icon: 'filePdf';
  };
  attributes: {
    brochureAlt: Schema.Attribute.String;
    brochureDownloadFilename: Schema.Attribute.String;
    brochureImage: Schema.Attribute.Media<'images'>;
    brochurePdfUrl: Schema.Attribute.String;
    buttons: Schema.Attribute.Component<'product.action-button', true>;
    downloadButtonText: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Download Brochure'>;
    headingId: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'product-brochure-heading'>;
    title: Schema.Attribute.String;
  };
}

export interface ProductCtaBannerBlock extends Struct.ComponentSchema {
  collectionName: 'components_product_cta_banner_blocks';
  info: {
    description: 'Full-width call-to-action before the logo slider: two-line title, short text, and one button.';
    displayName: 'Bottom CTA banner';
    icon: 'cursor';
  };
  attributes: {
    button: Schema.Attribute.Component<'product.action-button', false>;
    description: Schema.Attribute.Text & Schema.Attribute.DefaultTo<''>;
    titleLine1: Schema.Attribute.String & Schema.Attribute.DefaultTo<''>;
    titleLine2: Schema.Attribute.String & Schema.Attribute.DefaultTo<''>;
  };
}

export interface ProductFeatureSplitRow extends Struct.ComponentSchema {
  collectionName: 'components_product_feature_split_rows';
  info: {
    description: 'One alternating row: heading, body copy, and optional side image (feature split section).';
    displayName: 'Feature row (image + text)';
    icon: 'layer';
  };
  attributes: {
    featureItems: Schema.Attribute.Component<'product.featured-rows', true>;
  };
}

export interface ProductFeaturedRows extends Struct.ComponentSchema {
  collectionName: 'components_product_featured_rows';
  info: {
    displayName: 'Featured Rows';
    icon: 'apps';
  };
  attributes: {
    body: Schema.Attribute.Text;
    heading: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    imageAlt: Schema.Attribute.String;
    reverse: Schema.Attribute.Boolean;
  };
}

export interface ProductIconFeatureItem extends Struct.ComponentSchema {
  collectionName: 'components_product_icon_feature_items';
  info: {
    description: 'One item in the icon feature row under the hero. Each entry is a small card with an icon and label.';
    displayName: 'Feature card (icon + title)';
    icon: 'grid';
  };
  attributes: {
    icons: Schema.Attribute.Component<'shared.icons-list', true>;
    variant: Schema.Attribute.Enumeration<['dark', 'light']> &
      Schema.Attribute.DefaultTo<'dark'>;
  };
}

export interface ProductIntroSection extends Struct.ComponentSchema {
  collectionName: 'components_product_intro_sections';
  info: {
    description: 'Section header copy plus up to two optional images (media + alt). Text can be saved without images; the site hides empty image slots.';
    displayName: 'Component intro (heading + two images)';
    icon: 'layout';
  };
  attributes: {
    actions: Schema.Attribute.Component<'product.action-button', true>;
    description: Schema.Attribute.Text & Schema.Attribute.DefaultTo<''>;
    heading: Schema.Attribute.String & Schema.Attribute.DefaultTo<''>;
    imageLeft: Schema.Attribute.Media<'images'>;
    imageLeftAlt: Schema.Attribute.String & Schema.Attribute.DefaultTo<''>;
    imageRight: Schema.Attribute.Media<'images'>;
    imageRightAlt: Schema.Attribute.String & Schema.Attribute.DefaultTo<''>;
    subHead: Schema.Attribute.String & Schema.Attribute.DefaultTo<''>;
  };
}

export interface ProductLogoSlideItem extends Struct.ComponentSchema {
  collectionName: 'components_product_logo_slide_items';
  info: {
    description: 'One logo: uploaded image and alt text.';
    displayName: 'Logo slide';
    icon: 'picture';
  };
  attributes: {
    alt: Schema.Attribute.String & Schema.Attribute.DefaultTo<''>;
    image: Schema.Attribute.Media<'images'>;
  };
}

export interface ProductLogoSliderSection extends Struct.ComponentSchema {
  collectionName: 'components_product_logo_slider_sections';
  info: {
    description: 'Horizontal strip of partner logos at the bottom of the product page. Layout (heading, alignment, section class) is fixed in the app.';
    displayName: 'Partner logo slider';
    icon: 'stack';
  };
  attributes: {
    logos: Schema.Attribute.Component<'product.logo-slide-item', true>;
  };
}

export interface ProductMiniHero extends Struct.ComponentSchema {
  collectionName: 'components_product_mini_heros';
  info: {
    description: 'Controls the first dark section: title, subtitle, image, and hero buttons on the product page.';
    displayName: 'Hero (top banner)';
    icon: 'picture';
  };
  attributes: {
    actions: Schema.Attribute.Component<'product.action-button', false>;
    bannerLead: Schema.Attribute.Text;
    headingId: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'product-hero-heading'>;
    heroImage: Schema.Attribute.Media<'images'>;
    imageAlt: Schema.Attribute.String;
    title: Schema.Attribute.String;
    titleTag: Schema.Attribute.Enumeration<['h1', 'h2', 'div']> &
      Schema.Attribute.DefaultTo<'h1'>;
  };
}

export interface ProductMulti360Section extends Struct.ComponentSchema {
  collectionName: 'components_product_multi_360_sections';
  info: {
    description: 'Tabbed 360\u00B0 showcase: each tab uses the same fields as the 360\u00B0 showcase block (watermark, static image, 360\u00B0 frames, optional split text).';
    displayName: 'Multi 360\u00B0 showcase';
    icon: 'apps';
  };
  attributes: {
    tabs: Schema.Attribute.Component<'product.multi-360-tab', true> &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          min: 1;
        },
        number
      >;
    variant: Schema.Attribute.Enumeration<['dark', 'light']> &
      Schema.Attribute.DefaultTo<'dark'>;
  };
}

export interface ProductMulti360Tab extends Struct.ComponentSchema {
  collectionName: 'components_product_multi_360_tabs';
  info: {
    description: 'Same fields as the 360\u00B0 showcase block, plus tab label and optional split text. Empty optional fields are hidden on the site.';
    displayName: '360\u00B0 variant tab';
    icon: 'picture';
  };
  attributes: {
    enable360: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    splitRevealText: Schema.Attribute.Text & Schema.Attribute.DefaultTo<''>;
    staticImage: Schema.Attribute.Media<'images'>;
    staticImageAlt: Schema.Attribute.String & Schema.Attribute.DefaultTo<''>;
    view360: Schema.Attribute.Component<'product.view-360-config', false>;
    watermarkText: Schema.Attribute.String & Schema.Attribute.DefaultTo<''>;
  };
}

export interface ProductPdbActionButton extends Struct.ComponentSchema {
  collectionName: 'components_product_pdb_action_buttons';
  info: {
    description: 'CTA for PDB tab intro blocks. Uses the site default button style (no custom variant classes).';
    displayName: 'PDB tab CTA button';
    icon: 'cursor';
  };
  attributes: {
    link: Schema.Attribute.String;
    openInNewTab: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    text: Schema.Attribute.String & Schema.Attribute.Required;
    type: Schema.Attribute.Enumeration<['border-btn', 'filled-btn', 'link']> &
      Schema.Attribute.DefaultTo<'border-btn'>;
  };
}

export interface ProductPdbIntroSection extends Struct.ComponentSchema {
  collectionName: 'components_product_pdb_intro_sections';
  info: {
    description: 'Intro for a PDB tab: heading, copy, optional CTAs, and up to two images. CTAs use the default site button style.';
    displayName: 'PDB tab intro (heading + images)';
    icon: 'layout';
  };
  attributes: {
    actions: Schema.Attribute.Component<'product.pdb-action-button', true>;
    description: Schema.Attribute.Text & Schema.Attribute.DefaultTo<''>;
    heading: Schema.Attribute.String & Schema.Attribute.DefaultTo<''>;
    imageLeft: Schema.Attribute.Media<'images'>;
    imageLeftAlt: Schema.Attribute.String & Schema.Attribute.DefaultTo<''>;
    imageRight: Schema.Attribute.Media<'images'>;
    imageRightAlt: Schema.Attribute.String & Schema.Attribute.DefaultTo<''>;
    subHead: Schema.Attribute.String & Schema.Attribute.DefaultTo<''>;
  };
}

export interface ProductPdbSection extends Struct.ComponentSchema {
  collectionName: 'components_product_pdb_sections';
  info: {
    description: 'Tab menu only \u2014 each tab loads its own blocks (intro, icons, showcase, specs, etc.). No banner.';
    displayName: 'PDB product line (tabs)';
    icon: 'apps';
  };
  attributes: {
    variants: Schema.Attribute.Component<'product.pdb-variant-blocks', true>;
  };
}

export interface ProductPdbSingleSection extends Struct.ComponentSchema {
  collectionName: 'components_product_pdb_single_sections';
  info: {
    description: 'Partner page content only \u2014 no tab menu. The page URL is the Partner entry Page slug (e.g. /resellers/), not a field in this block.';
    displayName: 'PDB single page (no tabs)';
    icon: 'file';
  };
  attributes: {
    Blocks: Schema.Attribute.DynamicZone<
      [
        'product.pdb-intro-section',
        'product.intro-section',
        'product.icon-feature-item',
        'product.split-reveal-block',
        'product.showcase-section',
        'product.multi-360-section',
        'product.feature-split-row',
        'product.use-cases-section',
        'product.specifications-section',
        'product.specifications-with-download-section',
        'product.brochure-cta',
        'product.cta-banner-block',
        'product.logo-slider-section',
        'partner.partner-section',
        'shared.content-html',
      ]
    >;
  };
}

export interface ProductPdbVariantBlocks extends Struct.ComponentSchema {
  collectionName: 'components_product_pdb_variant_blocks';
  info: {
    description: 'Blocks shown when this PDB tab is active (same block types as product/component pages).';
    displayName: 'PDB tab blocks';
    icon: 'layer';
  };
  attributes: {
    Blocks: Schema.Attribute.DynamicZone<
      [
        'product.pdb-intro-section',
        'product.intro-section',
        'product.icon-feature-item',
        'product.split-reveal-block',
        'product.showcase-section',
        'product.multi-360-section',
        'product.feature-split-row',
        'product.use-cases-section',
        'product.specifications-section',
        'product.specifications-with-download-section',
        'product.brochure-cta',
        'product.cta-banner-block',
        'product.logo-slider-section',
        'partner.partner-section',
      ]
    >;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    slug: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ProductPdbVariantIntro extends Struct.ComponentSchema {
  collectionName: 'components_product_pdb_variant_intros';
  info: {
    description: 'Heading, description, optional CTA buttons, and up to two product images for one PDB tab.';
    displayName: 'PDB variant intro';
    icon: 'layout';
  };
  attributes: {
    actions: Schema.Attribute.Component<'product.pdb-action-button', true>;
    description: Schema.Attribute.Text & Schema.Attribute.DefaultTo<''>;
    heading: Schema.Attribute.String & Schema.Attribute.DefaultTo<''>;
    imageLeft: Schema.Attribute.Media<'images'>;
    imageLeftAlt: Schema.Attribute.String & Schema.Attribute.DefaultTo<''>;
    imageRight: Schema.Attribute.Media<'images'>;
    imageRightAlt: Schema.Attribute.String & Schema.Attribute.DefaultTo<''>;
    subHead: Schema.Attribute.String & Schema.Attribute.DefaultTo<''>;
  };
}

export interface ProductShowcaseSection extends Struct.ComponentSchema {
  collectionName: 'components_product_showcase_sections';
  info: {
    description: 'Product showcase: static image when 360\u00B0 is off; upload frames under 360\u00B0 frames when 360\u00B0 is on.';
    displayName: '360\u00B0 showcase';
    icon: 'apps';
  };
  attributes: {
    enable360: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    staticImage: Schema.Attribute.Media<'images'>;
    staticImageAlt: Schema.Attribute.String & Schema.Attribute.DefaultTo<''>;
    variant: Schema.Attribute.Enumeration<['dark', 'light']> &
      Schema.Attribute.DefaultTo<'dark'>;
    view360: Schema.Attribute.Component<'product.view-360-config', false>;
    watermarkText: Schema.Attribute.String & Schema.Attribute.DefaultTo<''>;
  };
}

export interface ProductSpecGroup extends Struct.ComponentSchema {
  collectionName: 'components_product_spec_groups';
  info: {
    description: 'One block of spec rows. Turn on Show heading for a Recommended Components-style block; leave it off for a normal group (GENERAL, PERFORMANCE, etc.).';
    displayName: 'Specification group';
    icon: 'folder';
  };
  attributes: {
    groupTitle: Schema.Attribute.String & Schema.Attribute.DefaultTo<''>;
    heading: Schema.Attribute.String & Schema.Attribute.DefaultTo<''>;
    rows: Schema.Attribute.Component<'product.spec-value-row', true>;
    showHeading: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
  };
}

export interface ProductSpecTab extends Struct.ComponentSchema {
  collectionName: 'components_product_spec_tabs';
  info: {
    description: 'One tab: image and intro at the top, repeatable spec groups (each can have a section heading and/or group title), then brochure download.';
    displayName: 'Tab';
    icon: 'layer';
  };
  attributes: {
    brochure: Schema.Attribute.Component<'product.brochure-cta', false>;
    description: Schema.Attribute.Text & Schema.Attribute.DefaultTo<''>;
    groups: Schema.Attribute.Component<'product.spec-group', true>;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    tabImage: Schema.Attribute.Media<'images'>;
    tabImageAlt: Schema.Attribute.String & Schema.Attribute.DefaultTo<''>;
  };
}

export interface ProductSpecValueRow extends Struct.ComponentSchema {
  collectionName: 'components_product_spec_value_rows';
  info: {
    description: 'One row: title on the left, description on the right.';
    displayName: 'Title and description';
    icon: 'bulletList';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
    valueText: Schema.Attribute.Text & Schema.Attribute.DefaultTo<''>;
  };
}

export interface ProductSpecificationsSection extends Struct.ComponentSchema {
  collectionName: 'components_product_specifications_sections';
  info: {
    description: 'Technical specs: optional intro plus groups of label/value rows.';
    displayName: 'Specifications section';
    icon: 'list';
  };
  attributes: {
    groups: Schema.Attribute.Component<'product.spec-group', true>;
    introDesc: Schema.Attribute.Text & Schema.Attribute.DefaultTo<''>;
    introHeading: Schema.Attribute.String & Schema.Attribute.DefaultTo<''>;
  };
}

export interface ProductSpecificationsWithDownloadSection
  extends Struct.ComponentSchema {
  collectionName: 'components_product_specifications_with_download_sections';
  info: {
    description: 'Specifications section: main heading and subtitle, then one or more tabs. All spec content, extra section, and brochure download live inside each tab.';
    displayName: 'Specifications with download';
    icon: 'layer';
  };
  attributes: {
    heading: Schema.Attribute.String & Schema.Attribute.DefaultTo<''>;
    headingDesc: Schema.Attribute.Text & Schema.Attribute.DefaultTo<''>;
    tabs: Schema.Attribute.Component<'product.spec-tab', true> &
      Schema.Attribute.Required;
  };
}

export interface ProductSplitRevealBlock extends Struct.ComponentSchema {
  collectionName: 'components_product_split_reveal_blocks';
  info: {
    description: 'Large animated sentence below feature icons. Use {highlight} for accent phrases (multiple allowed).';
    displayName: 'Split reveal headline';
    icon: 'pencil';
  };
  attributes: {
    asTag: Schema.Attribute.Enumeration<['div', 'h1', 'h2', 'p']> &
      Schema.Attribute.DefaultTo<'div'>;
    headlineText: Schema.Attribute.Text;
    variant: Schema.Attribute.Enumeration<['dark', 'light']> &
      Schema.Attribute.DefaultTo<'dark'>;
  };
}

export interface ProductUseCaseCard extends Struct.ComponentSchema {
  collectionName: 'components_product_use_case_cards';
  info: {
    description: 'Single card: title, description, and optional image (featured or grid item).';
    displayName: 'Use case card';
    icon: 'file';
  };
  attributes: {
    desc: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images'>;
    imageAlt: Schema.Attribute.String;
    link: Schema.Attribute.String;
    openInNewTab: Schema.Attribute.Boolean;
    title: Schema.Attribute.String;
  };
}

export interface ProductUseCasesSection extends Struct.ComponentSchema {
  collectionName: 'components_product_use_cases_sections';
  info: {
    description: 'Section intro plus one large featured card and a grid of smaller use-case cards.';
    displayName: 'Use cases section';
    icon: 'layout';
  };
  attributes: {
    cases: Schema.Attribute.Component<'product.use-case-card', true>;
    featured: Schema.Attribute.Component<'product.use-case-card', false>;
    introDesc: Schema.Attribute.Text & Schema.Attribute.DefaultTo<''>;
    introHeading: Schema.Attribute.String & Schema.Attribute.DefaultTo<''>;
  };
}

export interface ProductView360Config extends Struct.ComponentSchema {
  collectionName: 'components_product_view_360_configs';
  info: {
    description: 'Upload all 360\u00B0 images in order (drag to reorder). The site uses these uploads only \u2014 no folder paths or frame counts to configure.';
    displayName: '360\u00B0 frames';
    icon: 'landscape';
  };
  attributes: {
    section: Schema.Attribute.Media<'images', true>;
  };
}

export interface RentDroneBentoItem extends Struct.ComponentSchema {
  collectionName: 'components_rent_drone_bento_items';
  info: {
    description: 'Pick a grid slot (layout is fixed on the website). Upload an image for image slots, or fill title/description for the CTA slot. One entry per slot only.';
    displayName: 'Bento grid item';
    icon: 'picture';
  };
  attributes: {
    description: Schema.Attribute.Text;
    icon: Schema.Attribute.Media<'images'>;
    image: Schema.Attribute.Media<'images'>;
    imageAlt: Schema.Attribute.String;
    layoutSlot: Schema.Attribute.Enumeration<
      [
        'slot_1',
        'slot_2',
        'slot_3',
        'slot_4',
        'slot_5',
        'slot_cta',
        'slot_6',
        'slot_7',
        'slot_8',
      ]
    > &
      Schema.Attribute.Required;
    title: Schema.Attribute.String;
  };
}

export interface RentDroneBottomBannerSection extends Struct.ComponentSchema {
  collectionName: 'components_rent_drone_bottom_banner_sections';
  info: {
    description: 'Parallax CTA banner. Button style is fixed on the site; only label and link are editable (max 2 buttons, in order).';
    displayName: 'Bottom banner section';
    icon: 'landscape';
  };
  attributes: {
    Actions: Schema.Attribute.Component<'shared.button', true>;
    Heading: Schema.Attribute.String;
    Image: Schema.Attribute.Media<'images'>;
    ImageAlt: Schema.Attribute.String;
    Logo: Schema.Attribute.Media<'images'>;
  };
}

export interface RentDroneIntroSection extends Struct.ComponentSchema {
  collectionName: 'components_rent_drone_intro_sections';
  info: {
    description: 'Hero heading and bento image grid';
    displayName: 'Intro section';
    icon: 'layout';
  };
  attributes: {
    Actions: Schema.Attribute.Component<'shared.button', true>;
    BentoItems: Schema.Attribute.Component<'rent-drone.bento-item', true>;
    Description: Schema.Attribute.Text;
    Heading: Schema.Attribute.Text;
  };
}

export interface RentDroneServiceItem extends Struct.ComponentSchema {
  collectionName: 'components_rent_drone_service_items';
  info: {
    description: 'Rent a drone service grid card';
    displayName: 'Service card';
    icon: 'picture';
  };
  attributes: {
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images'>;
    itemKey: Schema.Attribute.String & Schema.Attribute.Required;
    link: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface RentDroneServicesSection extends Struct.ComponentSchema {
  collectionName: 'components_rent_drone_services_sections';
  info: {
    description: 'Grid of rent-a-drone service cards';
    displayName: 'Services section';
    icon: 'apps';
  };
  attributes: {
    Items: Schema.Attribute.Component<'rent-drone.service-item', true>;
  };
}

export interface RentDroneSplitRevealBlock extends Struct.ComponentSchema {
  collectionName: 'components_rent_drone_split_reveal_blocks';
  info: {
    description: 'Rent a drone split reveal text with highlight span';
    displayName: 'Split reveal block';
    icon: 'paragraph';
  };
  attributes: {
    Highlight: Schema.Attribute.String;
    showHeading: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    TextAfter: Schema.Attribute.Text;
    TextBefore: Schema.Attribute.Text;
  };
}

export interface RentDroneTextBlockSection extends Struct.ComponentSchema {
  collectionName: 'components_rent_drone_text_block_sections';
  info: {
    description: 'Heading and body paragraphs';
    displayName: 'Text block section';
    icon: 'bulletList';
  };
  attributes: {
    Heading: Schema.Attribute.String;
    Paragraphs: Schema.Attribute.Component<'career.text-line', true>;
  };
}

export interface SeoAdditionalSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_additional_seo';
  info: {
    description: 'Extra SEO fields for advanced use cases (e.g. custom meta tags, JSON-LD, or A/B testing).';
    displayName: 'Additional SEO';
    icon: 'search-plus';
    name: 'Additional SEO';
  };
  attributes: {
    headMarkup: Schema.Attribute.Text;
    jsonLD: Schema.Attribute.Text;
  };
}

export interface SharedButton extends Struct.ComponentSchema {
  collectionName: 'components_shared_buttons';
  info: {
    description: 'CTA with optional border/filled styles. Enable \u201CUse button type\u201D to choose border-btn or filled-btn; leave off for default text link.';
    displayName: 'Button';
    icon: 'cursor';
  };
  attributes: {
    IsType: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    link: Schema.Attribute.String;
    openInNewTab: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    text: Schema.Attribute.String & Schema.Attribute.Required;
    type: Schema.Attribute.Enumeration<['border-btn', 'filled-btn', 'link']> &
      Schema.Attribute.DefaultTo<'link'>;
  };
}

export interface SharedContentHtml extends Struct.ComponentSchema {
  collectionName: 'components_shared_content_html_s';
  info: {
    displayName: 'Content (HTML)';
    icon: 'code';
  };
  attributes: {
    htmlData: Schema.Attribute.RichText;
  };
}

export interface SharedFooterAwardBadge extends Struct.ComponentSchema {
  collectionName: 'components_shared_footer_award_badges';
  info: {
    description: 'Trust or certification image in the footer middle row';
    displayName: 'Footer award badge';
    icon: 'picture';
  };
  attributes: {
    altText: Schema.Attribute.String & Schema.Attribute.DefaultTo<''>;
    image: Schema.Attribute.Media<'images'>;
    titleText: Schema.Attribute.String & Schema.Attribute.DefaultTo<''>;
  };
}

export interface SharedFooterBottom extends Struct.ComponentSchema {
  collectionName: 'components_shared_footer_bottoms';
  info: {
    description: 'Logo link, copyright, legal links, site credit, and social icons';
    displayName: 'Footer bottom';
    icon: 'cursor';
  };
  attributes: {
    copyrightText: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'\u00A9 2026 axl drone. All rights reserved.'>;
    legalLinks: Schema.Attribute.Component<'shared.navigation-link', true>;
    logoHref: Schema.Attribute.String & Schema.Attribute.DefaultTo<'/'>;
    siteByLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Site by Acodez'>;
    siteByUrl: Schema.Attribute.String & Schema.Attribute.DefaultTo<''>;
    socialLinks: Schema.Attribute.Component<'shared.footer-social-link', true>;
  };
}

export interface SharedFooterMiddle extends Struct.ComponentSchema {
  collectionName: 'components_shared_footer_middles';
  info: {
    description: 'GeM / awards row and newsletter block above the footer bottom bar';
    displayName: 'Footer middle';
    icon: 'layout';
  };
  attributes: {
    awardBadges: Schema.Attribute.Component<'shared.footer-award-badge', true>;
    gemIcon: Schema.Attribute.Media<'images'>;
    gemIdLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'GeM Seller Id:'>;
    gemSellerId: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'29QX240011234578'>;
    newsletterButtonLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Subscribe'>;
    newsletterEmailPlaceholder: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Enter your email'>;
    newsletterHeading: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Get the latest updates'>;
  };
}

export interface SharedFooterSocialLink extends Struct.ComponentSchema {
  collectionName: 'components_shared_footer_social_links';
  info: {
    description: 'Icon link for the footer social row';
    displayName: 'Footer social link';
    icon: 'link';
  };
  attributes: {
    ariaLabel: Schema.Attribute.String & Schema.Attribute.Required;
    icon: Schema.Attribute.Media<'images'>;
    url: Schema.Attribute.String & Schema.Attribute.DefaultTo<'#'>;
  };
}

export interface SharedIconsList extends Struct.ComponentSchema {
  collectionName: 'components_product_icon_feature_items_list';
  info: {
    description: 'One item in the icon feature row under the hero. Each entry is a small card with an icon and label.';
    displayName: 'Icons';
    icon: 'grid';
  };
  attributes: {
    icon: Schema.Attribute.Media<'images'>;
    iconAlt: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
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

export interface SharedMegaCaseStudyItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_mega_case_study_items';
  info: {
    description: 'Case study row in the Industries mega menu';
    displayName: 'Mega case study card';
    icon: 'picture';
  };
  attributes: {
    ctaLabel: Schema.Attribute.String & Schema.Attribute.DefaultTo<'Read Blog'>;
    image: Schema.Attribute.Media<'images'>;
    link: Schema.Attribute.String;
    openInNewTab: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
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
    description: 'Top-level nav item; choose menu type for simple link, dropdown, or mega menu variant';
    displayName: 'Menu Item';
    icon: 'layer';
  };
  attributes: {
    children: Schema.Attribute.Component<'shared.menu-sub-link', true>;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    megaPanel: Schema.Attribute.Component<'navigation.mega-panel', false>;
    megaPanelIndustries: Schema.Attribute.Component<
      'navigation.mega-panel-industries',
      false
    >;
    menuType: Schema.Attribute.Enumeration<
      ['simple_link', 'dropdown', 'mega_products', 'mega_industries']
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
    columnTitleUrl: Schema.Attribute.String & Schema.Attribute.DefaultTo<''>;
    isLink: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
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
    description: 'Plain text block (legacy name; no rich text editor).';
    displayName: 'Rich text';
    icon: 'align-justify';
    name: 'RichText';
  };
  attributes: {
    body: Schema.Attribute.Text;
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
    canonicalURL: Schema.Attribute.String &
      Schema.Attribute.SetPluginOptions<{
        'content-manager': {
          label: 'Canonical URL';
        };
      }>;
    extraSeoHead: Schema.Attribute.Text &
      Schema.Attribute.SetPluginOptions<{
        'content-manager': {
          label: 'Extra SEO (head markup)';
        };
      }>;
    metaDescription: Schema.Attribute.Text;
    metaImage: Schema.Attribute.Media<'images'>;
    metaImageAlt: Schema.Attribute.String &
      Schema.Attribute.SetPluginOptions<{
        'content-manager': {
          description: 'Alt text for the share image. Output as og:image:alt and twitter:image:alt in the page head.';
          label: 'Meta image alt text';
        };
      }>;
    metaTitle: Schema.Attribute.String;
    noFollow: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    noIndex: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
  };
}

export interface SharedSimpleButton extends Struct.ComponentSchema {
  collectionName: 'components_shared_simple_buttons';
  info: {
    description: 'Text link only (default card/section style). No border or filled button types.';
    displayName: 'Text link button';
    icon: 'link';
  };
  attributes: {
    link: Schema.Attribute.String;
    openInNewTab: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    text: Schema.Attribute.String & Schema.Attribute.Required;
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

export interface StyleCustomCss extends Struct.ComponentSchema {
  collectionName: 'components_shared_additional_css';
  info: {
    description: 'Extra CSS for advanced use cases (e.g. custom styles, themes, or A/B testing).';
    displayName: 'Additional CSS';
    icon: 'palette';
    name: 'Additional CSS';
  };
  attributes: {
    customCSS: Schema.Attribute.Text;
  };
}

export interface SupportCatalogProduct extends Struct.ComponentSchema {
  collectionName: 'components_support_catalog_products';
  info: {
    description: 'One product in the Support grid: card (image, title, description, Download button) and the full detail page opened after Verify in the popup.';
    displayName: 'Product card + detail page';
    icon: 'grid';
  };
  attributes: {
    cardDescription: Schema.Attribute.Text & Schema.Attribute.Required;
    cardImage: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    cardImageAlt: Schema.Attribute.String & Schema.Attribute.DefaultTo<''>;
    categoryKey: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.CustomField<'global::support-category-key'>;
    detailPage: Schema.Attribute.Component<
      'support.product-detail-page',
      false
    > &
      Schema.Attribute.Required;
    downloadButtonLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Download'>;
    slug: Schema.Attribute.UID<'title'> & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SupportCategory extends Struct.ComponentSchema {
  collectionName: 'components_support_categories';
  info: {
    description: 'One tab on the Support listing page (e.g. Drones, Batteries). The Category key must match the Category key on each catalog product in this block.';
    displayName: 'Support tab category';
    icon: 'filter';
  };
  attributes: {
    categoryKey: Schema.Attribute.String & Schema.Attribute.Required;
    label: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SupportDownloadModal extends Struct.ComponentSchema {
  collectionName: 'components_support_download_modals';
  info: {
    description: 'Content for the download popup on Support listing cards (left panel + form labels). Shown when a visitor clicks Download on a product card.';
    displayName: 'Download popup';
    icon: 'window';
  };
  attributes: {
    emailLabel: Schema.Attribute.String & Schema.Attribute.DefaultTo<'Email*'>;
    formHeading: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Enter Your Information'>;
    formIntro: Schema.Attribute.Text;
    mobileLabel: Schema.Attribute.String & Schema.Attribute.DefaultTo<'Mobile'>;
    nameLabel: Schema.Attribute.String & Schema.Attribute.DefaultTo<'Name'>;
    panelHeading: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<"We're Here to Help!">;
    panelLogo: Schema.Attribute.Media<'images'>;
    panelLogoAlt: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'AXL Drone'>;
    panelText: Schema.Attribute.Text;
    submitButtonText: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Verify'>;
  };
}

export interface SupportProductDetailPage extends Struct.ComponentSchema {
  collectionName: 'components_support_product_detail_pages';
  info: {
    description: 'Content shown after the visitor clicks Download \u2192 Verify on the card. Matches /support/{slug}: hero, product showcase, downloads list, and footer CTA.';
    displayName: 'Detail page';
    icon: 'file';
  };
  attributes: {
    backgroundWord: Schema.Attribute.String;
    backLinkHref: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'/support'>;
    backLinkText: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Back to listing'>;
    ctaBanner: Schema.Attribute.Component<'product.cta-banner-block', false>;
    downloads: Schema.Attribute.Component<'support.resource-item', true>;
    heroImage: Schema.Attribute.Media<'images'>;
    heroSubtitle: Schema.Attribute.Text;
    heroTitle: Schema.Attribute.String;
    seo: Schema.Attribute.Component<'shared.seo', false>;
    showBackLink: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    showcaseDescription: Schema.Attribute.Text;
    showcaseImage: Schema.Attribute.Media<'images'>;
    showcaseImageAlt: Schema.Attribute.String & Schema.Attribute.DefaultTo<''>;
    showcaseTitle: Schema.Attribute.String;
  };
}

export interface SupportResourceItem extends Struct.ComponentSchema {
  collectionName: 'components_support_resource_items';
  info: {
    description: 'One downloadable file row on a Support product detail page.';
    displayName: 'Download resource';
    icon: 'file';
  };
  attributes: {
    description: Schema.Attribute.Text;
    externalLink: Schema.Attribute.String;
    file: Schema.Attribute.Media<'files' | 'images'>;
    isExternal: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    openInNewTab: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface TeamMainTeamMembers extends Struct.ComponentSchema {
  collectionName: 'components_team_main_team_members';
  info: {
    displayName: 'Main Team Members';
    icon: 'emotionHappy';
  };
  attributes: {
    Members: Schema.Attribute.Component<'team.member', true>;
  };
}

export interface TeamMember extends Struct.ComponentSchema {
  collectionName: 'components_team_members';
  info: {
    displayName: 'Member';
    icon: 'emotionHappy';
  };
  attributes: {
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    LinkedInUrl: Schema.Attribute.String;
    name: Schema.Attribute.String;
    position: Schema.Attribute.String;
  };
}

export interface TeamTeamMembers extends Struct.ComponentSchema {
  collectionName: 'components_team_team_members';
  info: {
    displayName: 'Team Members';
    icon: 'emotionHappy';
  };
  attributes: {
    Members: Schema.Attribute.Component<'team.member', true>;
  };
}

export interface TeamTeamStrip extends Struct.ComponentSchema {
  collectionName: 'components_team_team_strips';
  info: {
    displayName: 'Team Strip';
    icon: 'layout';
  };
  attributes: {
    Image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    ImageDescription: Schema.Attribute.Text;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'about.card': AboutCard;
      'about.global-presence': AboutGlobalPresence;
      'about.grid-card': AboutGridCard;
      'about.item': AboutItem;
      'about.our-story': AboutOurStory;
      'about.stacked-cards': AboutStackedCards;
      'about.status-counter': AboutStatusCounter;
      'about.story': AboutStory;
      'about.three-column-grid': AboutThreeColumnGrid;
      'blocks.build-section': BlocksBuildSection;
      'blocks.cta-section': BlocksCtaSection;
      'blocks.drone-card': BlocksDroneCard;
      'blocks.drone-components-section': BlocksDroneComponentsSection;
      'blocks.faq-section': BlocksFaqSection;
      'blocks.industry-logos-section': BlocksIndustryLogosSection;
      'blocks.news-section': BlocksNewsSection;
      'blocks.our-drones': BlocksOurDrones;
      'blocks.partner-logos-section': BlocksPartnerLogosSection;
      'blocks.software-app-intro': BlocksSoftwareAppIntro;
      'blocks.software-app-launch-banner': BlocksSoftwareAppLaunchBanner;
      'blocks.software-audience-section': BlocksSoftwareAudienceSection;
      'blocks.software-features-section': BlocksSoftwareFeaturesSection;
      'blocks.software-page-features-section': BlocksSoftwarePageFeaturesSection;
      'blocks.solutions-section': BlocksSolutionsSection;
      'blocks.split-reveal-section': BlocksSplitRevealSection;
      'blocks.story-section': BlocksStorySection;
      'blocks.support-catalog': BlocksSupportCatalog;
      'blocks.support-hero': BlocksSupportHero;
      'blocks.support-product-showcase': BlocksSupportProductShowcase;
      'blocks.support-resources-section': BlocksSupportResourcesSection;
      'blocks.testimonials-section': BlocksTestimonialsSection;
      'career.banner-section': CareerBannerSection;
      'career.intro-section': CareerIntroSection;
      'career.job-card': CareerJobCard;
      'career.job-detail-section': CareerJobDetailSection;
      'career.open-positions-section': CareerOpenPositionsSection;
      'career.split-reveal-block': CareerSplitRevealBlock;
      'career.text-line': CareerTextLine;
      'case-study.application-cards': CaseStudyApplicationCards;
      'case-study.applications': CaseStudyApplications;
      'case-study.case-study-gallery': CaseStudyCaseStudyGallery;
      'case-study.case-study-video': CaseStudyCaseStudyVideo;
      'case-study.detail-page': CaseStudyDetailPage;
      'case-study.download-section': CaseStudyDownloadSection;
      'case-study.key-highlights': CaseStudyKeyHighlights;
      'case-study.key-items': CaseStudyKeyItems;
      'case-study.latest-posts': CaseStudyLatestPosts;
      'case-study.list-items': CaseStudyListItems;
      'case-study.listing-grid': CaseStudyListingGrid;
      'case-study.share-section': CaseStudyShareSection;
      'case-study.test': CaseStudyTest;
      'component-page.icon-feature-item': ComponentPageIconFeatureItem;
      'component-page.post': ComponentPagePost;
      'contact.banner-section': ContactBannerSection;
      'contact.info-item': ContactInfoItem;
      'contact.location-card': ContactLocationCard;
      'contact.locations-section': ContactLocationsSection;
      'contact.main-section': ContactMainSection;
      'contact.text-line': ContactTextLine;
      'home.banner': HomeBanner;
      'home.drone-component-item': HomeDroneComponentItem;
      'home.faq-item': HomeFaqItem;
      'home.logo-item': HomeLogoItem;
      'home.news-item': HomeNewsItem;
      'home.software-feature-item': HomeSoftwareFeatureItem;
      'home.software-page-feature-item': HomeSoftwarePageFeatureItem;
      'home.solution-item': HomeSolutionItem;
      'home.story-item': HomeStoryItem;
      'home.testimonial-item': HomeTestimonialItem;
      'industry.benefits-block': IndustryBenefitsBlock;
      'industry.feature-product': IndustryFeatureProduct;
      'industry.full-width-slider': IndustryFullWidthSlider;
      'industry.image-banner': IndustryImageBanner;
      'industry.intro-section': IndustryIntroSection;
      'industry.media-container': IndustryMediaContainer;
      'industry.product-card': IndustryProductCard;
      'industry.read-items': IndustryReadItems;
      'industry.read-section': IndustryReadSection;
      'industry.slider-media': IndustrySliderMedia;
      'industry.tab-view-item': IndustryTabViewItem;
      'industry.tab-view-use-cases': IndustryTabViewUseCases;
      'navigation.footer-column': NavigationFooterColumn;
      'navigation.mega-panel': NavigationMegaPanel;
      'navigation.mega-panel-industries': NavigationMegaPanelIndustries;
      'page.banner-section': PageBannerSection;
      'partner.logo': PartnerLogo;
      'partner.partner-listing': PartnerPartnerListing;
      'partner.partner-listing-block': PartnerPartnerListingBlock;
      'partner.partner-logo-listing': PartnerPartnerLogoListing;
      'partner.partner-section': PartnerPartnerSection;
      'product.action-button': ProductActionButton;
      'product.brochure-cta': ProductBrochureCta;
      'product.cta-banner-block': ProductCtaBannerBlock;
      'product.feature-split-row': ProductFeatureSplitRow;
      'product.featured-rows': ProductFeaturedRows;
      'product.icon-feature-item': ProductIconFeatureItem;
      'product.intro-section': ProductIntroSection;
      'product.logo-slide-item': ProductLogoSlideItem;
      'product.logo-slider-section': ProductLogoSliderSection;
      'product.mini-hero': ProductMiniHero;
      'product.multi-360-section': ProductMulti360Section;
      'product.multi-360-tab': ProductMulti360Tab;
      'product.pdb-action-button': ProductPdbActionButton;
      'product.pdb-intro-section': ProductPdbIntroSection;
      'product.pdb-section': ProductPdbSection;
      'product.pdb-single-section': ProductPdbSingleSection;
      'product.pdb-variant-blocks': ProductPdbVariantBlocks;
      'product.pdb-variant-intro': ProductPdbVariantIntro;
      'product.showcase-section': ProductShowcaseSection;
      'product.spec-group': ProductSpecGroup;
      'product.spec-tab': ProductSpecTab;
      'product.spec-value-row': ProductSpecValueRow;
      'product.specifications-section': ProductSpecificationsSection;
      'product.specifications-with-download-section': ProductSpecificationsWithDownloadSection;
      'product.split-reveal-block': ProductSplitRevealBlock;
      'product.use-case-card': ProductUseCaseCard;
      'product.use-cases-section': ProductUseCasesSection;
      'product.view-360-config': ProductView360Config;
      'rent-drone.bento-item': RentDroneBentoItem;
      'rent-drone.bottom-banner-section': RentDroneBottomBannerSection;
      'rent-drone.intro-section': RentDroneIntroSection;
      'rent-drone.service-item': RentDroneServiceItem;
      'rent-drone.services-section': RentDroneServicesSection;
      'rent-drone.split-reveal-block': RentDroneSplitRevealBlock;
      'rent-drone.text-block-section': RentDroneTextBlockSection;
      'seo.additional-seo': SeoAdditionalSeo;
      'shared.button': SharedButton;
      'shared.content-html': SharedContentHtml;
      'shared.footer-award-badge': SharedFooterAwardBadge;
      'shared.footer-bottom': SharedFooterBottom;
      'shared.footer-middle': SharedFooterMiddle;
      'shared.footer-social-link': SharedFooterSocialLink;
      'shared.icons-list': SharedIconsList;
      'shared.media': SharedMedia;
      'shared.mega-case-study-item': SharedMegaCaseStudyItem;
      'shared.mega-product-teaser': SharedMegaProductTeaser;
      'shared.menu-item': SharedMenuItem;
      'shared.menu-sub-link': SharedMenuSubLink;
      'shared.navigation-column': SharedNavigationColumn;
      'shared.navigation-link': SharedNavigationLink;
      'shared.quote': SharedQuote;
      'shared.rich-text': SharedRichText;
      'shared.seo': SharedSeo;
      'shared.simple-button': SharedSimpleButton;
      'shared.slider': SharedSlider;
      'style.custom-css': StyleCustomCss;
      'support.catalog-product': SupportCatalogProduct;
      'support.category': SupportCategory;
      'support.download-modal': SupportDownloadModal;
      'support.product-detail-page': SupportProductDetailPage;
      'support.resource-item': SupportResourceItem;
      'team.main-team-members': TeamMainTeamMembers;
      'team.member': TeamMember;
      'team.team-members': TeamTeamMembers;
      'team.team-strip': TeamTeamStrip;
    }
  }
}
