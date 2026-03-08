/**
 * Strapi API client and types for Achievement Education frontend.
 * All API endpoints and response shapes used across the app.
 */

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_API_URL || 'http://localhost:1337';

export function getStrapiMediaUrl(url: string | null | undefined): string {
  if (!url) return '';
  if (url.startsWith('http')) return url;
  return `${STRAPI_URL}${url}`;
}

export function getStrapiApiUrl(path: string, params?: Record<string, string>): string {
  const base = `${STRAPI_URL}/api${path}`;
  if (!params) return base;
  const search = new URLSearchParams(params).toString();
  return search ? `${base}?${search}` : base;
}

export async function fetchApi<T>(path: string, params?: Record<string, string>): Promise<T> {
  const url = getStrapiApiUrl(path, params);
  const res = await fetch(url, { next: { revalidate: 60 } });
  if (!res.ok) throw new Error(`API error: ${res.status} ${url}`);
  return res.json();
}

// ---------- Types (match Strapi schema) ----------

export interface StrapiMedia {
  id: number;
  url: string;
  alternativeText?: string;
  caption?: string;
  width?: number;
  height?: number;
  formats?: Record<string, { url: string; width: number; height: number }>;
}

export interface Location {
  id: number;
  name: string;
  slug: string;
  country: string;
  city?: string;
  state_province?: string;
}

export interface Tag {
  id: number;
  name: string;
  slug: string;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
}

export interface FeeStructureItem {
  term: string;
  amount: number;
  currency: string;
  notes?: string;
}

export interface Program {
  id: number;
  name: string;
  slug: string;
  description: string;
  duration_in_years?: number;
  degree_level: string;
  career_outlook?: string;
  seo_meta_title?: string;
  seo_meta_description?: string;
  offered_by_universities?: University[];
}

export interface University {
  id: number;
  name: string;
  slug: string;
  logo: { data: { attributes: StrapiMedia } };
  cover_image?: { data: { attributes: StrapiMedia } | null };
  location?: { data: { id: number; attributes: Location } };
  website_url: string;
  description_short: string;
  description_full: string;
  admission_requirements?: string;
  application_deadlines?: string;
  fee_structures?: FeeStructureItem[];
  scholarship_opportunities?: string;
  key_programs_offered?: { data: Array<{ id: number; attributes: Program }> };
  related_testimonials?: { data: unknown[] };
  tags?: { data: Array<{ id: number; attributes: Tag }> };
  featured_on_homepage?: boolean;
  seo_meta_title?: string;
  seo_meta_description?: string;
}

export interface BenefitItem {
  benefit_text: string;
  icon?: { data: { attributes: StrapiMedia } | null };
}

export interface Service {
  id: number;
  name: string;
  slug: string;
  icon?: { data: { attributes: StrapiMedia } | null };
  short_description: string;
  full_description: string;
  benefits_list?: BenefitItem[];
  target_audience?: string;
  call_to_action_text?: string;
  call_to_action_url?: string;
  featured_on_homepage?: boolean;
  seo_meta_title?: string;
  seo_meta_description?: string;
}

export interface Testimonial {
  id: number;
  author_name: string;
  author_photo?: { data: { attributes: StrapiMedia } | null };
  quote_content: string;
  program_accepted_into: string;
  date_added: string;
  featured_on_homepage?: boolean;
  success_story_full_text?: string;
  success_story_media_gallery?: Array<{ media_type: string; media_file: { data: { attributes: StrapiMedia } }; caption?: string }>;
  consultancy_service_used?: { data: unknown[] };
  related_university?: { data: { id: number; attributes: Pick<University, 'name' | 'slug'> } | null };
  seo_meta_title?: string;
  seo_meta_description?: string;
}

export interface TeamMember {
  id: number;
  name: string;
  photo: { data: { attributes: StrapiMedia } };
  title: string;
  bio: string;
  expertise_areas?: Array<{ area?: string }>;
  linkedin_url?: string;
  order?: number;
}

export interface BlogPost {
  id: number;
  title: string;
  slug: string;
  author?: { data: { id: number; attributes: Pick<TeamMember, 'name' | 'title'> } | null };
  publish_date: string;
  featured_image: { data: { attributes: StrapiMedia } };
  content: string;
  categories?: { data: Array<{ id: number; attributes: Category }> };
  tags?: { data: Array<{ id: number; attributes: Tag }> };
  seo_meta_title?: string;
  seo_meta_description?: string;
}

export interface FAQ {
  id: number;
  question: string;
  answer: string;
  category?: string;
  order?: number;
}

export interface SocialLink {
  platform_name?: string;
  url: string;
  icon?: { data: { attributes: StrapiMedia } | null };
}

export interface GlobalSettings {
  site_name: string;
  logo_light_mode: { data: { attributes: StrapiMedia } };
  logo_dark_mode?: { data: { attributes: StrapiMedia } | null };
  contact_email: string;
  phone_number: string;
  office_address?: string;
  social_media_links?: SocialLink[];
  copyright_text?: string;
  privacy_policy_page?: { data: { id: number } | null };
  terms_of_service_page?: { data: { id: number } | null };
}

// Dynamic zone section types (common + specific)
export interface BackgroundStyle {
  type: string;
  color_start?: string;
  color_end?: string;
  noise_opacity?: number;
  video_file?: { data: { attributes: StrapiMedia } | null };
}

export interface AnimationOnScroll {
  type: string;
  duration?: number;
  delay?: number;
  easing?: string;
  play_once?: boolean;
}

export interface SectionCommon {
  section_id?: string;
  hidden?: boolean;
  section_heading?: string;
  section_subheading?: string;
  background_style?: BackgroundStyle;
  text_color_primary?: string;
  text_color_secondary?: string;
  accent_color?: string;
  padding_top?: string;
  padding_bottom?: string;
  animation_on_scroll?: AnimationOnScroll;
  enable_glassmorphism?: boolean;
  enable_neumorphism?: boolean;
  enable_subtle_3d_effects?: boolean;
  enable_micro_interactions?: boolean;
  enable_snap_scrolling?: boolean;
}

export interface HeroSection extends SectionCommon {
  main_heading: string;
  tagline?: string;
  media_type: 'image' | 'video';
  media_file: { data: { attributes: StrapiMedia } };
  call_to_action_text?: string;
  call_to_action_url?: string;
  fullscreen_background_enabled?: boolean;
  overlay_style?: string;
  enable_parallax_effect?: boolean;
  enable_scroll_triggered_transition?: boolean;
}

export interface RichTextContentSection extends SectionCommon {
  content: string;
  text_alignment?: string;
  typography_style?: string;
}

export interface MediaGalleryItem {
  media_type: 'image' | 'video';
  media_file: { data: { attributes: StrapiMedia } };
  caption?: string;
}

export interface MediaGallerySection extends SectionCommon {
  media_items?: MediaGalleryItem[];
  display_style: string;
  carousel_settings?: { auto_slide_enabled?: boolean; fade_animation?: boolean; show_progress_bar?: boolean; drag_swipe_enabled?: boolean };
}

export interface ServiceGridSection extends SectionCommon {
  display_limit?: number;
  services_to_display?: { data: Array<{ id: number; attributes: Service }> };
  link_to_services_page_text?: string;
  link_to_services_page_url?: string;
  card_hover_effect?: string;
}

export interface TestimonialCarouselSection extends SectionCommon {
  display_limit?: number;
  testimonials_to_display?: { data: Array<{ id: number; attributes: Testimonial }> };
  carousel_settings?: { auto_slide_enabled?: boolean; fade_animation?: boolean; show_progress_bar?: boolean; drag_swipe_enabled?: boolean };
  typography_style?: string;
}

export interface UniversityGridSection extends SectionCommon {
  display_limit?: number;
  universities_to_display?: { data: Array<{ id: number; attributes: University }> };
  card_hover_effect?: string;
}

export interface TeamMembersSection extends SectionCommon {
  display_limit?: number;
  team_members_to_display?: { data: Array<{ id: number; attributes: TeamMember }> };
  card_hover_effect?: string;
}

export interface FAQAccordionSection extends SectionCommon {
  faqs_to_display?: { data: Array<{ id: number; attributes: FAQ }> };
  filter_by_category?: string;
}

export interface CallToActionBlockSection extends SectionCommon {
  description?: string;
  call_to_action_text: string;
  call_to_action_url: string;
  button_style?: string;
}

export interface BlogPostsGridSection extends SectionCommon {
  display_limit?: number;
  categories_to_filter?: { data: unknown[] };
  link_to_blog_page_text?: string;
  link_to_blog_page_url?: string;
  card_hover_effect?: string;
}

export interface StatisticItem {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
}

export interface AnimatedStatisticsSection extends SectionCommon {
  statistics_list?: StatisticItem[];
  animation_type: string;
}

export interface CustomCodeSection extends SectionCommon {
  html_content?: string;
  css_content?: string;
  js_content?: string;
}

export interface TimelineItem {
  title: string;
  subtitle?: string;
  description?: string;
  media?: { data: { attributes: StrapiMedia } | null };
  date_label?: string;
}

export interface TimelineSection extends SectionCommon {
  timeline_items?: TimelineItem[];
  layout?: string;
}

export interface ComparisonTableSection extends SectionCommon {
  table_heading_row?: string[];
  table_rows?: Record<string, unknown>[];
  highlight_best_value?: boolean;
}

export interface RichTextWithImageSection extends SectionCommon {
  content: string;
  media_type?: string;
  media_file?: { data: { attributes: StrapiMedia } | null };
  media_position?: string;
  text_alignment?: string;
  typography_style?: string;
}

export type PageSection =
  | (HeroSection & { __component: 'section.hero' })
  | (RichTextContentSection & { __component: 'section.rich-text-content' })
  | (MediaGallerySection & { __component: 'section.media-gallery' })
  | (ServiceGridSection & { __component: 'section.service-grid' })
  | (TestimonialCarouselSection & { __component: 'section.testimonial-carousel' })
  | (UniversityGridSection & { __component: 'section.university-grid' })
  | (TeamMembersSection & { __component: 'section.team-members' })
  | (FAQAccordionSection & { __component: 'section.faq-accordion' })
  | (CallToActionBlockSection & { __component: 'section.call-to-action-block' })
  | (BlogPostsGridSection & { __component: 'section.blog-posts-grid' })
  | (AnimatedStatisticsSection & { __component: 'section.animated-statistics' })
  | (CustomCodeSection & { __component: 'section.custom-code' })
  | (TimelineSection & { __component: 'section.timeline' })
  | (ComparisonTableSection & { __component: 'section.comparison-table' })
  | (RichTextWithImageSection & { __component: 'section.rich-text-with-image' });

export interface Page {
  id: number;
  title: string;
  slug: string;
  seo_meta_title?: string;
  seo_meta_description?: string;
  page_sections?: PageSection[];
}

// Strapi REST response wrappers
export interface StrapiResponse<T> {
  data: T;
  meta?: { pagination?: { page: number; pageCount: number; total: number; pageSize: number } };
}

export interface StrapiSingleResponse<T> {
  data: T;
}

export interface StrapiCollectionResponse<T> {
  data: T[];
  meta?: { pagination?: { page: number; pageCount: number; total: number; pageSize: number } };
}
