export default interface Schema {
  banners: Banners
  banners_content: BannersContent[]
  books: Book[]
  comments: Comment[]
  comments_likes: CommentLike[]
  directus_files: File[]
  directus_users: User[]
  generic_banners: GenericBanner[]
  info: InfoPage
  orders: Order[]
  pages: Page[]
  plans: Plan[]
  series: Series[]
  strips: Strip[]
  strips_panels: StripPanel[]
}

export interface ArchiveResponse {
  sections: ArchiveSection[]
}

export interface ArchiveSection {
  count: number
  year: number
}

export interface Banners {
  content: number[] | BannersContent[]
}

export interface BannersContent {
  id: number
  banners_id: number | Banners
  collection: "books" | "generic_banners"
  header: string
  item: number | Book | GenericBanner
  sort: number
}

export interface Book {
  id: number
  status: "published" | "draft" | "archived"
  title: string
  slug: string
  published_on: string
  blurb: string | null
  description: string | null
  author: string | null
  isbn: string | null
  publisher: string | null
  strips_count: number | null
  notes: string | null
  quotes:
    | {
        text: string
        source: string
      }[]
    | null
  shop_state: "not_for_sale" | "in_stock" | "sold_out"
  price: number | null
  /** VAT percentage as an integer (0-100) */
  vat: number
  weight: number | null

  cover_image: string | File | null
  series: number | Series | null
  strips: number[] | Strip[] | null
}

export interface Comment {
  id: number
  created_on: string
  name: string
  text: string

  owner: string | User | null
  strip: number | Strip
  reply_to: number | Comment | null
  likes: CommentLike[] | null
}

export interface CommentLike {
  id: number
  created_on: string
  comment: number | Comment
  owner: string | User
}

export interface File {
  id: string
  filename_download: string
  title: string | null
  description: string | null
  metadata: object | null
  width: number | null
  height: number | null

  /** If this file is a reader-uploaded avatar, this field stores the approval of the image for display in the front-end. */
  is_avatar_approved: boolean
}

export interface GenericBanner {
  id: number
  text: string
  button_label: string
  button_url: string
}

export interface InfoPage {
  id: number
  header: string
  body_text: string
  contact_header: string
  contact_text: string
  image: string | File | null
  archive_cta: string
  series_intro: string
  shipping_costs: ShippingCosts[]
}

export interface Order {
  id: string
  status:
    | "created"
    | "paid"
    | "authorized"
    | "canceled"
    | "shipping"
    | "completed"
    | "expired"
  created_by: string | User
  created_on: string
  items: OrderItem[]
  first_name: string
  last_name: string
  email: string
  address: string
  postal_code: string
  city: string
  country: string
  redirect_url: string | null
  order_number: string
  amount: number
  shipping: number
  save_user_info: boolean
  subscribe_mail: boolean
  external_id: string
  test_mode?: boolean | null
}

export interface OrderStatus {
  amount: number
  items: OrderItem[]
  order_number: string
  redirect_url: string | null
  shipping: number
  status: string
}

export interface Page {
  slug: string
  header: string
  content: string
}

export interface Plan {
  id: string
  status: string
  name: string
  badge: string
  amount: number | null
}

export interface OrderItem {
  book: number
  title: string
  quantity: number
  notes: string
  price: number
}

export interface Series {
  id: number
  sort: number
  title: string
  slug: string
  status: "published" | "unlisted" | "draft" | "archived"
  payoff: string
  description: string
  cover_image: string | File | null
  has_embedded_titles: boolean

  books?: number[] | Book[] | null
  strips?: number[] | Strip[] | null
}

export interface ShippingCosts {
  country: string
  tiers: {
    maxWeight: number | null
    price: number
  }[]
}

export interface Strip {
  id: number
  created_on: string
  published_on: string
  status: "draft" | "ready" | "published" | "archived"
  title: string
  series: number | Series
  book: number | Book | null
  panels: string[] | StripPanel[] | null
  link: string | null
  link_name: string | null
  body_text: string | null
  keywords: string[] | null
  featured: boolean
  feed: boolean
  enable_comments: boolean
  comments?: number[] | Comment[] | null
}

export interface StripPanel {
  id: number
  strip: Strip
  file: File
  sort: number
}

export interface User {
  id: string
  avatar?: string | File | null
  billing_address?:
    | {
        address: string
        postal_code: string
        city: string
        country: string
      }[]
    | null
  display_name: string
  hide_membership_badge?: boolean
  membership?: string | Plan | null
  registered_on?: string | null
  role?: string | null | object
  verified?: boolean
}
