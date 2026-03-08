import type { Schema, Attribute } from '@strapi/strapi';

export interface SectionAnimatedStatistics extends Schema.Component {
  collectionName: 'components_section_animated_statistics';
  info: {
    name: 'animated-statistics';
    icon: 'chart-bar';
  };
  attributes: {
    section_id: Attribute.String;
    hidden: Attribute.Boolean & Attribute.DefaultTo<false>;
    section_heading: Attribute.String;
    section_subheading: Attribute.String;
    background_style: Attribute.Component<'shared.background-style'>;
    text_color_primary: Attribute.String;
    text_color_secondary: Attribute.String;
    accent_color: Attribute.String;
    padding_top: Attribute.Enumeration<
      ['none', 'sm', 'md', 'lg', 'xl', '2xl', '3xl']
    >;
    padding_bottom: Attribute.Enumeration<
      ['none', 'sm', 'md', 'lg', 'xl', '2xl', '3xl']
    >;
    animation_on_scroll: Attribute.Component<'shared.animation-on-scroll'>;
    enable_glassmorphism: Attribute.Boolean & Attribute.DefaultTo<false>;
    enable_neumorphism: Attribute.Boolean & Attribute.DefaultTo<false>;
    enable_subtle_3d_effects: Attribute.Boolean & Attribute.DefaultTo<false>;
    enable_micro_interactions: Attribute.Boolean & Attribute.DefaultTo<false>;
    enable_snap_scrolling: Attribute.Boolean & Attribute.DefaultTo<false>;
    statistics_list: Attribute.Component<'shared.statistic-item', true>;
    animation_type: Attribute.Enumeration<
      ['count_up_on_scroll', 'fade_in_on_scroll']
    > &
      Attribute.Required;
  };
}

export interface SectionBlogPostsGrid extends Schema.Component {
  collectionName: 'components_section_blog_posts_grids';
  info: {
    name: 'blog-posts-grid';
    icon: 'newspaper';
  };
  attributes: {
    section_id: Attribute.String;
    hidden: Attribute.Boolean & Attribute.DefaultTo<false>;
    section_heading: Attribute.String;
    section_subheading: Attribute.String;
    background_style: Attribute.Component<'shared.background-style'>;
    text_color_primary: Attribute.String;
    text_color_secondary: Attribute.String;
    accent_color: Attribute.String;
    padding_top: Attribute.Enumeration<
      ['none', 'sm', 'md', 'lg', 'xl', '2xl', '3xl']
    >;
    padding_bottom: Attribute.Enumeration<
      ['none', 'sm', 'md', 'lg', 'xl', '2xl', '3xl']
    >;
    animation_on_scroll: Attribute.Component<'shared.animation-on-scroll'>;
    enable_glassmorphism: Attribute.Boolean & Attribute.DefaultTo<false>;
    enable_neumorphism: Attribute.Boolean & Attribute.DefaultTo<false>;
    enable_subtle_3d_effects: Attribute.Boolean & Attribute.DefaultTo<false>;
    enable_micro_interactions: Attribute.Boolean & Attribute.DefaultTo<false>;
    enable_snap_scrolling: Attribute.Boolean & Attribute.DefaultTo<false>;
    display_limit: Attribute.Integer;
    categories_to_filter: Attribute.Relation<
      'section.blog-posts-grid',
      'manyToMany',
      'api::category.category'
    >;
    link_to_blog_page_text: Attribute.String;
    link_to_blog_page_url: Attribute.String;
    card_hover_effect: Attribute.Enumeration<
      ['none', 'zoom_reveal_button', 'slideshow_on_hover', 'tilt_on_hover_3d']
    >;
  };
}

export interface SectionCallToActionBlock extends Schema.Component {
  collectionName: 'components_section_call_to_action_blocks';
  info: {
    name: 'call-to-action-block';
    icon: 'bullhorn';
  };
  attributes: {
    section_id: Attribute.String;
    hidden: Attribute.Boolean & Attribute.DefaultTo<false>;
    section_heading: Attribute.String;
    section_subheading: Attribute.String;
    background_style: Attribute.Component<'shared.background-style'>;
    text_color_primary: Attribute.String;
    text_color_secondary: Attribute.String;
    accent_color: Attribute.String;
    padding_top: Attribute.Enumeration<
      ['none', 'sm', 'md', 'lg', 'xl', '2xl', '3xl']
    >;
    padding_bottom: Attribute.Enumeration<
      ['none', 'sm', 'md', 'lg', 'xl', '2xl', '3xl']
    >;
    animation_on_scroll: Attribute.Component<'shared.animation-on-scroll'>;
    enable_glassmorphism: Attribute.Boolean & Attribute.DefaultTo<false>;
    enable_neumorphism: Attribute.Boolean & Attribute.DefaultTo<false>;
    enable_subtle_3d_effects: Attribute.Boolean & Attribute.DefaultTo<false>;
    enable_micro_interactions: Attribute.Boolean & Attribute.DefaultTo<false>;
    enable_snap_scrolling: Attribute.Boolean & Attribute.DefaultTo<false>;
    description: Attribute.RichText;
    call_to_action_text: Attribute.String & Attribute.Required;
    call_to_action_url: Attribute.String & Attribute.Required;
    button_style: Attribute.Enumeration<
      ['standard', 'glassmorphism', 'neumorphism', 'ripple_effect']
    >;
  };
}

export interface SectionCommonFields extends Schema.Component {
  collectionName: 'components_section_common_fields';
  info: {
    name: 'common-fields';
    icon: 'cog';
    description: 'Reusable common fields for all section types (reference only; each section duplicates these)';
  };
  attributes: {
    section_id: Attribute.String;
    hidden: Attribute.Boolean & Attribute.DefaultTo<false>;
    section_heading: Attribute.String;
    section_subheading: Attribute.String;
    background_style: Attribute.Component<'shared.background-style'>;
    text_color_primary: Attribute.String;
    text_color_secondary: Attribute.String;
    accent_color: Attribute.String;
    padding_top: Attribute.Enumeration<
      ['none', 'sm', 'md', 'lg', 'xl', '2xl', '3xl']
    >;
    padding_bottom: Attribute.Enumeration<
      ['none', 'sm', 'md', 'lg', 'xl', '2xl', '3xl']
    >;
    animation_on_scroll: Attribute.Component<'shared.animation-on-scroll'>;
    enable_glassmorphism: Attribute.Boolean & Attribute.DefaultTo<false>;
    enable_neumorphism: Attribute.Boolean & Attribute.DefaultTo<false>;
    enable_subtle_3d_effects: Attribute.Boolean & Attribute.DefaultTo<false>;
    enable_micro_interactions: Attribute.Boolean & Attribute.DefaultTo<false>;
    enable_snap_scrolling: Attribute.Boolean & Attribute.DefaultTo<false>;
  };
}

export interface SectionComparisonTable extends Schema.Component {
  collectionName: 'components_section_comparison_tables';
  info: {
    name: 'comparison-table';
    icon: 'table';
    description: 'Compare programs, universities, or options';
  };
  attributes: {
    section_id: Attribute.String;
    hidden: Attribute.Boolean & Attribute.DefaultTo<false>;
    section_heading: Attribute.String;
    section_subheading: Attribute.String;
    background_style: Attribute.Component<'shared.background-style'>;
    text_color_primary: Attribute.String;
    text_color_secondary: Attribute.String;
    accent_color: Attribute.String;
    padding_top: Attribute.Enumeration<
      ['none', 'sm', 'md', 'lg', 'xl', '2xl', '3xl']
    >;
    padding_bottom: Attribute.Enumeration<
      ['none', 'sm', 'md', 'lg', 'xl', '2xl', '3xl']
    >;
    animation_on_scroll: Attribute.Component<'shared.animation-on-scroll'>;
    enable_glassmorphism: Attribute.Boolean & Attribute.DefaultTo<false>;
    enable_neumorphism: Attribute.Boolean & Attribute.DefaultTo<false>;
    enable_subtle_3d_effects: Attribute.Boolean & Attribute.DefaultTo<false>;
    enable_micro_interactions: Attribute.Boolean & Attribute.DefaultTo<false>;
    enable_snap_scrolling: Attribute.Boolean & Attribute.DefaultTo<false>;
    table_heading_row: Attribute.JSON;
    table_rows: Attribute.JSON;
    highlight_best_value: Attribute.Boolean & Attribute.DefaultTo<false>;
  };
}

export interface SectionCustomCode extends Schema.Component {
  collectionName: 'components_section_custom_codes';
  info: {
    name: 'custom-code';
    icon: 'code';
    description: 'Custom HTML/CSS/JS (use with caution)';
  };
  attributes: {
    section_id: Attribute.String;
    hidden: Attribute.Boolean & Attribute.DefaultTo<false>;
    section_heading: Attribute.String;
    section_subheading: Attribute.String;
    background_style: Attribute.Component<'shared.background-style'>;
    text_color_primary: Attribute.String;
    text_color_secondary: Attribute.String;
    accent_color: Attribute.String;
    padding_top: Attribute.Enumeration<
      ['none', 'sm', 'md', 'lg', 'xl', '2xl', '3xl']
    >;
    padding_bottom: Attribute.Enumeration<
      ['none', 'sm', 'md', 'lg', 'xl', '2xl', '3xl']
    >;
    animation_on_scroll: Attribute.Component<'shared.animation-on-scroll'>;
    enable_glassmorphism: Attribute.Boolean & Attribute.DefaultTo<false>;
    enable_neumorphism: Attribute.Boolean & Attribute.DefaultTo<false>;
    enable_subtle_3d_effects: Attribute.Boolean & Attribute.DefaultTo<false>;
    enable_micro_interactions: Attribute.Boolean & Attribute.DefaultTo<false>;
    enable_snap_scrolling: Attribute.Boolean & Attribute.DefaultTo<false>;
    html_content: Attribute.Text;
    css_content: Attribute.Text;
    js_content: Attribute.Text;
  };
}

export interface SectionFaqAccordion extends Schema.Component {
  collectionName: 'components_section_faq_accordions';
  info: {
    name: 'faq-accordion';
    icon: 'question-circle';
  };
  attributes: {
    section_id: Attribute.String;
    hidden: Attribute.Boolean & Attribute.DefaultTo<false>;
    section_heading: Attribute.String;
    section_subheading: Attribute.String;
    background_style: Attribute.Component<'shared.background-style'>;
    text_color_primary: Attribute.String;
    text_color_secondary: Attribute.String;
    accent_color: Attribute.String;
    padding_top: Attribute.Enumeration<
      ['none', 'sm', 'md', 'lg', 'xl', '2xl', '3xl']
    >;
    padding_bottom: Attribute.Enumeration<
      ['none', 'sm', 'md', 'lg', 'xl', '2xl', '3xl']
    >;
    animation_on_scroll: Attribute.Component<'shared.animation-on-scroll'>;
    enable_glassmorphism: Attribute.Boolean & Attribute.DefaultTo<false>;
    enable_neumorphism: Attribute.Boolean & Attribute.DefaultTo<false>;
    enable_subtle_3d_effects: Attribute.Boolean & Attribute.DefaultTo<false>;
    enable_micro_interactions: Attribute.Boolean & Attribute.DefaultTo<false>;
    enable_snap_scrolling: Attribute.Boolean & Attribute.DefaultTo<false>;
    faqs_to_display: Attribute.Relation<
      'section.faq-accordion',
      'manyToMany',
      'api::faq.faq'
    >;
    filter_by_category: Attribute.String;
  };
}

export interface SectionHero extends Schema.Component {
  collectionName: 'components_section_heroes';
  info: {
    name: 'hero';
    icon: 'tv';
    description: 'Hero section (expensive feel)';
  };
  attributes: {
    section_id: Attribute.String;
    hidden: Attribute.Boolean & Attribute.DefaultTo<false>;
    section_heading: Attribute.String;
    section_subheading: Attribute.String;
    background_style: Attribute.Component<'shared.background-style'>;
    text_color_primary: Attribute.String;
    text_color_secondary: Attribute.String;
    accent_color: Attribute.String;
    padding_top: Attribute.Enumeration<
      ['none', 'sm', 'md', 'lg', 'xl', '2xl', '3xl']
    >;
    padding_bottom: Attribute.Enumeration<
      ['none', 'sm', 'md', 'lg', 'xl', '2xl', '3xl']
    >;
    animation_on_scroll: Attribute.Component<'shared.animation-on-scroll'>;
    enable_glassmorphism: Attribute.Boolean & Attribute.DefaultTo<false>;
    enable_neumorphism: Attribute.Boolean & Attribute.DefaultTo<false>;
    enable_subtle_3d_effects: Attribute.Boolean & Attribute.DefaultTo<false>;
    enable_micro_interactions: Attribute.Boolean & Attribute.DefaultTo<false>;
    enable_snap_scrolling: Attribute.Boolean & Attribute.DefaultTo<false>;
    main_heading: Attribute.RichText & Attribute.Required;
    tagline: Attribute.RichText;
    media_type: Attribute.Enumeration<['image', 'video']> & Attribute.Required;
    media_file: Attribute.Media<'images' | 'videos'> & Attribute.Required;
    call_to_action_text: Attribute.String;
    call_to_action_url: Attribute.String;
    fullscreen_background_enabled: Attribute.Boolean &
      Attribute.DefaultTo<true>;
    overlay_style: Attribute.Enumeration<
      ['none', 'glassmorphism_blur', 'dark_transparent_gradient']
    >;
    enable_parallax_effect: Attribute.Boolean & Attribute.DefaultTo<false>;
    enable_scroll_triggered_transition: Attribute.Boolean &
      Attribute.DefaultTo<false>;
  };
}

export interface SectionMediaGallery extends Schema.Component {
  collectionName: 'components_section_media_galleries';
  info: {
    name: 'media-gallery';
    icon: 'images';
  };
  attributes: {
    section_id: Attribute.String;
    hidden: Attribute.Boolean & Attribute.DefaultTo<false>;
    section_heading: Attribute.String;
    section_subheading: Attribute.String;
    background_style: Attribute.Component<'shared.background-style'>;
    text_color_primary: Attribute.String;
    text_color_secondary: Attribute.String;
    accent_color: Attribute.String;
    padding_top: Attribute.Enumeration<
      ['none', 'sm', 'md', 'lg', 'xl', '2xl', '3xl']
    >;
    padding_bottom: Attribute.Enumeration<
      ['none', 'sm', 'md', 'lg', 'xl', '2xl', '3xl']
    >;
    animation_on_scroll: Attribute.Component<'shared.animation-on-scroll'>;
    enable_glassmorphism: Attribute.Boolean & Attribute.DefaultTo<false>;
    enable_neumorphism: Attribute.Boolean & Attribute.DefaultTo<false>;
    enable_subtle_3d_effects: Attribute.Boolean & Attribute.DefaultTo<false>;
    enable_micro_interactions: Attribute.Boolean & Attribute.DefaultTo<false>;
    enable_snap_scrolling: Attribute.Boolean & Attribute.DefaultTo<false>;
    media_items: Attribute.Component<'shared.media-gallery-item', true>;
    display_style: Attribute.Enumeration<
      [
        'carousel_modern',
        'grid_hover_zoom_reveal',
        'slideshow_on_hover_cards',
        'standard_grid'
      ]
    > &
      Attribute.Required;
    carousel_settings: Attribute.Component<'shared.carousel-settings'>;
  };
}

export interface SectionRichTextContent extends Schema.Component {
  collectionName: 'components_section_rich_text_contents';
  info: {
    name: 'rich-text-content';
    icon: 'file-alt';
  };
  attributes: {
    section_id: Attribute.String;
    hidden: Attribute.Boolean & Attribute.DefaultTo<false>;
    section_heading: Attribute.String;
    section_subheading: Attribute.String;
    background_style: Attribute.Component<'shared.background-style'>;
    text_color_primary: Attribute.String;
    text_color_secondary: Attribute.String;
    accent_color: Attribute.String;
    padding_top: Attribute.Enumeration<
      ['none', 'sm', 'md', 'lg', 'xl', '2xl', '3xl']
    >;
    padding_bottom: Attribute.Enumeration<
      ['none', 'sm', 'md', 'lg', 'xl', '2xl', '3xl']
    >;
    animation_on_scroll: Attribute.Component<'shared.animation-on-scroll'>;
    enable_glassmorphism: Attribute.Boolean & Attribute.DefaultTo<false>;
    enable_neumorphism: Attribute.Boolean & Attribute.DefaultTo<false>;
    enable_subtle_3d_effects: Attribute.Boolean & Attribute.DefaultTo<false>;
    enable_micro_interactions: Attribute.Boolean & Attribute.DefaultTo<false>;
    enable_snap_scrolling: Attribute.Boolean & Attribute.DefaultTo<false>;
    content: Attribute.RichText & Attribute.Required;
    text_alignment: Attribute.Enumeration<['left', 'center', 'right']>;
    typography_style: Attribute.Enumeration<
      ['large_bold_heading_thin_body', 'standard']
    >;
  };
}

export interface SectionRichTextWithImage extends Schema.Component {
  collectionName: 'components_section_rich_text_with_images';
  info: {
    name: 'rich-text-with-image';
    icon: 'align-left';
    description: 'Rich text with an image or media block';
  };
  attributes: {
    section_id: Attribute.String;
    hidden: Attribute.Boolean & Attribute.DefaultTo<false>;
    section_heading: Attribute.String;
    section_subheading: Attribute.String;
    background_style: Attribute.Component<'shared.background-style'>;
    text_color_primary: Attribute.String;
    text_color_secondary: Attribute.String;
    accent_color: Attribute.String;
    padding_top: Attribute.Enumeration<
      ['none', 'sm', 'md', 'lg', 'xl', '2xl', '3xl']
    >;
    padding_bottom: Attribute.Enumeration<
      ['none', 'sm', 'md', 'lg', 'xl', '2xl', '3xl']
    >;
    animation_on_scroll: Attribute.Component<'shared.animation-on-scroll'>;
    enable_glassmorphism: Attribute.Boolean & Attribute.DefaultTo<false>;
    enable_neumorphism: Attribute.Boolean & Attribute.DefaultTo<false>;
    enable_subtle_3d_effects: Attribute.Boolean & Attribute.DefaultTo<false>;
    enable_micro_interactions: Attribute.Boolean & Attribute.DefaultTo<false>;
    enable_snap_scrolling: Attribute.Boolean & Attribute.DefaultTo<false>;
    content: Attribute.RichText & Attribute.Required;
    media_type: Attribute.Enumeration<['image', 'video']>;
    media_file: Attribute.Media<'images' | 'videos'>;
    media_position: Attribute.Enumeration<['left', 'right', 'above', 'below']> &
      Attribute.DefaultTo<'right'>;
    text_alignment: Attribute.Enumeration<['left', 'center', 'right']>;
    typography_style: Attribute.Enumeration<
      ['large_bold_heading_thin_body', 'standard']
    >;
  };
}

export interface SectionServiceGrid extends Schema.Component {
  collectionName: 'components_section_service_grids';
  info: {
    name: 'service-grid';
    icon: 'th-large';
  };
  attributes: {
    section_id: Attribute.String;
    hidden: Attribute.Boolean & Attribute.DefaultTo<false>;
    section_heading: Attribute.String;
    section_subheading: Attribute.String;
    background_style: Attribute.Component<'shared.background-style'>;
    text_color_primary: Attribute.String;
    text_color_secondary: Attribute.String;
    accent_color: Attribute.String;
    padding_top: Attribute.Enumeration<
      ['none', 'sm', 'md', 'lg', 'xl', '2xl', '3xl']
    >;
    padding_bottom: Attribute.Enumeration<
      ['none', 'sm', 'md', 'lg', 'xl', '2xl', '3xl']
    >;
    animation_on_scroll: Attribute.Component<'shared.animation-on-scroll'>;
    enable_glassmorphism: Attribute.Boolean & Attribute.DefaultTo<false>;
    enable_neumorphism: Attribute.Boolean & Attribute.DefaultTo<false>;
    enable_subtle_3d_effects: Attribute.Boolean & Attribute.DefaultTo<false>;
    enable_micro_interactions: Attribute.Boolean & Attribute.DefaultTo<false>;
    enable_snap_scrolling: Attribute.Boolean & Attribute.DefaultTo<false>;
    display_limit: Attribute.Integer;
    services_to_display: Attribute.Relation<
      'section.service-grid',
      'manyToMany',
      'api::service.service'
    >;
    link_to_services_page_text: Attribute.String;
    link_to_services_page_url: Attribute.String;
    card_hover_effect: Attribute.Enumeration<
      ['none', 'zoom_reveal_button', 'slideshow_on_hover', 'tilt_on_hover_3d']
    >;
  };
}

export interface SectionTeamMembers extends Schema.Component {
  collectionName: 'components_section_team_members';
  info: {
    name: 'team-members';
    icon: 'users';
  };
  attributes: {
    section_id: Attribute.String;
    hidden: Attribute.Boolean & Attribute.DefaultTo<false>;
    section_heading: Attribute.String;
    section_subheading: Attribute.String;
    background_style: Attribute.Component<'shared.background-style'>;
    text_color_primary: Attribute.String;
    text_color_secondary: Attribute.String;
    accent_color: Attribute.String;
    padding_top: Attribute.Enumeration<
      ['none', 'sm', 'md', 'lg', 'xl', '2xl', '3xl']
    >;
    padding_bottom: Attribute.Enumeration<
      ['none', 'sm', 'md', 'lg', 'xl', '2xl', '3xl']
    >;
    animation_on_scroll: Attribute.Component<'shared.animation-on-scroll'>;
    enable_glassmorphism: Attribute.Boolean & Attribute.DefaultTo<false>;
    enable_neumorphism: Attribute.Boolean & Attribute.DefaultTo<false>;
    enable_subtle_3d_effects: Attribute.Boolean & Attribute.DefaultTo<false>;
    enable_micro_interactions: Attribute.Boolean & Attribute.DefaultTo<false>;
    enable_snap_scrolling: Attribute.Boolean & Attribute.DefaultTo<false>;
    display_limit: Attribute.Integer;
    team_members_to_display: Attribute.Relation<
      'section.team-members',
      'manyToMany',
      'api::team-member.team-member'
    >;
    card_hover_effect: Attribute.Enumeration<
      ['none', 'zoom_reveal_button', 'slideshow_on_hover', 'tilt_on_hover_3d']
    >;
  };
}

export interface SectionTestimonialCarousel extends Schema.Component {
  collectionName: 'components_section_testimonial_carousels';
  info: {
    name: 'testimonial-carousel';
    icon: 'quote-right';
  };
  attributes: {
    section_id: Attribute.String;
    hidden: Attribute.Boolean & Attribute.DefaultTo<false>;
    section_heading: Attribute.String;
    section_subheading: Attribute.String;
    background_style: Attribute.Component<'shared.background-style'>;
    text_color_primary: Attribute.String;
    text_color_secondary: Attribute.String;
    accent_color: Attribute.String;
    padding_top: Attribute.Enumeration<
      ['none', 'sm', 'md', 'lg', 'xl', '2xl', '3xl']
    >;
    padding_bottom: Attribute.Enumeration<
      ['none', 'sm', 'md', 'lg', 'xl', '2xl', '3xl']
    >;
    animation_on_scroll: Attribute.Component<'shared.animation-on-scroll'>;
    enable_glassmorphism: Attribute.Boolean & Attribute.DefaultTo<false>;
    enable_neumorphism: Attribute.Boolean & Attribute.DefaultTo<false>;
    enable_subtle_3d_effects: Attribute.Boolean & Attribute.DefaultTo<false>;
    enable_micro_interactions: Attribute.Boolean & Attribute.DefaultTo<false>;
    enable_snap_scrolling: Attribute.Boolean & Attribute.DefaultTo<false>;
    display_limit: Attribute.Integer;
    testimonials_to_display: Attribute.Relation<
      'section.testimonial-carousel',
      'manyToMany',
      'api::testimonial.testimonial'
    >;
    carousel_settings: Attribute.Component<'shared.carousel-settings'>;
    typography_style: Attribute.Enumeration<
      ['large_bold_heading_thin_body', 'standard']
    >;
  };
}

export interface SectionTimeline extends Schema.Component {
  collectionName: 'components_section_timelines';
  info: {
    name: 'timeline';
    icon: 'stream';
    description: 'Process or journey timeline';
  };
  attributes: {
    section_id: Attribute.String;
    hidden: Attribute.Boolean & Attribute.DefaultTo<false>;
    section_heading: Attribute.String;
    section_subheading: Attribute.String;
    background_style: Attribute.Component<'shared.background-style'>;
    text_color_primary: Attribute.String;
    text_color_secondary: Attribute.String;
    accent_color: Attribute.String;
    padding_top: Attribute.Enumeration<
      ['none', 'sm', 'md', 'lg', 'xl', '2xl', '3xl']
    >;
    padding_bottom: Attribute.Enumeration<
      ['none', 'sm', 'md', 'lg', 'xl', '2xl', '3xl']
    >;
    animation_on_scroll: Attribute.Component<'shared.animation-on-scroll'>;
    enable_glassmorphism: Attribute.Boolean & Attribute.DefaultTo<false>;
    enable_neumorphism: Attribute.Boolean & Attribute.DefaultTo<false>;
    enable_subtle_3d_effects: Attribute.Boolean & Attribute.DefaultTo<false>;
    enable_micro_interactions: Attribute.Boolean & Attribute.DefaultTo<false>;
    enable_snap_scrolling: Attribute.Boolean & Attribute.DefaultTo<false>;
    timeline_items: Attribute.Component<'shared.timeline-item', true>;
    layout: Attribute.Enumeration<['vertical', 'horizontal', 'alternating']> &
      Attribute.DefaultTo<'vertical'>;
  };
}

export interface SectionUniversityGrid extends Schema.Component {
  collectionName: 'components_section_university_grids';
  info: {
    name: 'university-grid';
    icon: 'university';
  };
  attributes: {
    section_id: Attribute.String;
    hidden: Attribute.Boolean & Attribute.DefaultTo<false>;
    section_heading: Attribute.String;
    section_subheading: Attribute.String;
    background_style: Attribute.Component<'shared.background-style'>;
    text_color_primary: Attribute.String;
    text_color_secondary: Attribute.String;
    accent_color: Attribute.String;
    padding_top: Attribute.Enumeration<
      ['none', 'sm', 'md', 'lg', 'xl', '2xl', '3xl']
    >;
    padding_bottom: Attribute.Enumeration<
      ['none', 'sm', 'md', 'lg', 'xl', '2xl', '3xl']
    >;
    animation_on_scroll: Attribute.Component<'shared.animation-on-scroll'>;
    enable_glassmorphism: Attribute.Boolean & Attribute.DefaultTo<false>;
    enable_neumorphism: Attribute.Boolean & Attribute.DefaultTo<false>;
    enable_subtle_3d_effects: Attribute.Boolean & Attribute.DefaultTo<false>;
    enable_micro_interactions: Attribute.Boolean & Attribute.DefaultTo<false>;
    enable_snap_scrolling: Attribute.Boolean & Attribute.DefaultTo<false>;
    display_limit: Attribute.Integer;
    universities_to_display: Attribute.Relation<
      'section.university-grid',
      'manyToMany',
      'api::university.university'
    >;
    card_hover_effect: Attribute.Enumeration<
      ['none', 'zoom_reveal_button', 'slideshow_on_hover', 'tilt_on_hover_3d']
    >;
  };
}

export interface SharedAnimationOnScroll extends Schema.Component {
  collectionName: 'components_shared_animation_on_scrolls';
  info: {
    name: 'animation-on-scroll';
    icon: 'magic';
    description: 'Scroll-triggered animation options';
  };
  attributes: {
    type: Attribute.Enumeration<
      [
        'none',
        'fade_in',
        'slide_left',
        'slide_right',
        'scale_up',
        'zoom_in_blur'
      ]
    > &
      Attribute.DefaultTo<'none'>;
    duration: Attribute.Integer & Attribute.DefaultTo<600>;
    delay: Attribute.Integer & Attribute.DefaultTo<0>;
    easing: Attribute.Enumeration<
      ['ease_in_out', 'ease_in', 'ease_out', 'linear']
    > &
      Attribute.DefaultTo<'ease_in_out'>;
    play_once: Attribute.Boolean & Attribute.DefaultTo<true>;
  };
}

export interface SharedBackgroundStyle extends Schema.Component {
  collectionName: 'components_shared_background_styles';
  info: {
    name: 'background-style';
    icon: 'paint-brush';
    description: 'Per-section background (gradient, video, noise, etc.)';
  };
  attributes: {
    type: Attribute.Enumeration<
      [
        'soft_gradient_mesh',
        'floating_blurred_shapes',
        'subtle_noise_texture',
        'dark_theme_glowing_accents',
        'plain_color',
        'blurred_video_loop',
        'none'
      ]
    > &
      Attribute.DefaultTo<'none'>;
    color_start: Attribute.String;
    color_end: Attribute.String;
    noise_opacity: Attribute.Float &
      Attribute.SetMinMax<
        {
          min: 0;
          max: 1;
        },
        number
      >;
    video_file: Attribute.Media<'videos'>;
  };
}

export interface SharedBenefitItem extends Schema.Component {
  collectionName: 'components_shared_benefit_items';
  info: {
    name: 'benefit-item';
    icon: 'check';
  };
  attributes: {
    benefit_text: Attribute.Text & Attribute.Required;
    icon: Attribute.Media<'images' | 'files'>;
  };
}

export interface SharedCarouselSettings extends Schema.Component {
  collectionName: 'components_shared_carousel_settings';
  info: {
    name: 'carousel-settings';
    icon: 'clone';
  };
  attributes: {
    auto_slide_enabled: Attribute.Boolean & Attribute.DefaultTo<true>;
    fade_animation: Attribute.Boolean & Attribute.DefaultTo<false>;
    show_progress_bar: Attribute.Boolean & Attribute.DefaultTo<true>;
    drag_swipe_enabled: Attribute.Boolean & Attribute.DefaultTo<true>;
  };
}

export interface SharedExpertiseArea extends Schema.Component {
  collectionName: 'components_shared_expertise_areas';
  info: {
    name: 'expertise-area';
    icon: 'star';
  };
  attributes: {
    area: Attribute.String;
  };
}

export interface SharedFeeStructureItem extends Schema.Component {
  collectionName: 'components_shared_fee_structure_items';
  info: {
    name: 'fee-structure-item';
    icon: 'dollar-sign';
  };
  attributes: {
    term: Attribute.String & Attribute.Required;
    amount: Attribute.Decimal & Attribute.Required;
    currency: Attribute.String & Attribute.Required;
    notes: Attribute.String;
  };
}

export interface SharedMediaGalleryItem extends Schema.Component {
  collectionName: 'components_shared_media_gallery_items';
  info: {
    name: 'media-gallery-item';
    icon: 'image';
  };
  attributes: {
    media_type: Attribute.Enumeration<['image', 'video']> & Attribute.Required;
    media_file: Attribute.Media<'images' | 'videos'> & Attribute.Required;
    caption: Attribute.String;
  };
}

export interface SharedSocialLink extends Schema.Component {
  collectionName: 'components_shared_social_links';
  info: {
    name: 'social-link';
    icon: 'link';
  };
  attributes: {
    platform_name: Attribute.String;
    url: Attribute.String & Attribute.Required;
    icon: Attribute.Media<'images' | 'files'>;
  };
}

export interface SharedStatisticItem extends Schema.Component {
  collectionName: 'components_shared_statistic_items';
  info: {
    name: 'statistic-item';
    icon: 'chart-line';
  };
  attributes: {
    label: Attribute.String & Attribute.Required;
    value: Attribute.Integer & Attribute.Required;
    prefix: Attribute.String;
    suffix: Attribute.String;
  };
}

export interface SharedTimelineItem extends Schema.Component {
  collectionName: 'components_shared_timeline_items';
  info: {
    name: 'timeline-item';
    icon: 'circle';
  };
  attributes: {
    title: Attribute.String & Attribute.Required;
    subtitle: Attribute.String;
    description: Attribute.RichText;
    media: Attribute.Media<'images' | 'videos'>;
    date_label: Attribute.String;
  };
}

declare module '@strapi/types' {
  export module Shared {
    export interface Components {
      'section.animated-statistics': SectionAnimatedStatistics;
      'section.blog-posts-grid': SectionBlogPostsGrid;
      'section.call-to-action-block': SectionCallToActionBlock;
      'section.common-fields': SectionCommonFields;
      'section.comparison-table': SectionComparisonTable;
      'section.custom-code': SectionCustomCode;
      'section.faq-accordion': SectionFaqAccordion;
      'section.hero': SectionHero;
      'section.media-gallery': SectionMediaGallery;
      'section.rich-text-content': SectionRichTextContent;
      'section.rich-text-with-image': SectionRichTextWithImage;
      'section.service-grid': SectionServiceGrid;
      'section.team-members': SectionTeamMembers;
      'section.testimonial-carousel': SectionTestimonialCarousel;
      'section.timeline': SectionTimeline;
      'section.university-grid': SectionUniversityGrid;
      'shared.animation-on-scroll': SharedAnimationOnScroll;
      'shared.background-style': SharedBackgroundStyle;
      'shared.benefit-item': SharedBenefitItem;
      'shared.carousel-settings': SharedCarouselSettings;
      'shared.expertise-area': SharedExpertiseArea;
      'shared.fee-structure-item': SharedFeeStructureItem;
      'shared.media-gallery-item': SharedMediaGalleryItem;
      'shared.social-link': SharedSocialLink;
      'shared.statistic-item': SharedStatisticItem;
      'shared.timeline-item': SharedTimelineItem;
    }
  }
}
