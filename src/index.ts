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

interface BannersContent {
  id: number
  banners_id: number | Banners
  collection: "books" | "generic_banners"
  item: number | Book | GenericBanner
  sort: number
}

export interface Book {
  id: number
  status: "published" | "draft" | "archived"
  title: string
  slug: string
  published_on: Date
  blurb: string
  description: string
  author: string
  isbn: string
  publisher: string
  strips_count: number
  notes: string
  quotes: {
    text: string
    source: string
  }[]
  shop_state: "not_for_sale" | "in_stock" | "sold_out"
  price: number
  weight: number

  cover_image: string | File | null
  series: number | Series
  strips: number[] | Strip[] | null
}

export interface Comment {
  id: number
  created_on: Date
  name: string
  text: string

  owner: string | User | null
  strip: number | Strip
  reply_to: number | Comment | null
  likes: CommentLike[]
}

export interface CommentLike {
  id: number
  created_on: Date

  comment: number | Comment
  owner: string | User
}

export interface File {
  id: string

  /** If this file is a reader-uploaded avatar, this field stores the approval of the image for display in the front-end. */
  is_avatar_approved: boolean
}

export interface GenericBanner {
  id: number
  header: string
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
  created_on: Date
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
}

export interface OrderStatus {
  amount: number
  items: OrderItem[]
  order_number: string
  redirect_url: string | null
  shipping: number
  status: string
}

interface OrderItem {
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
  status: "published" | "draft" | "archived"
  payoff: string
  description: string
  cover_image: string | File | null
  has_embedded_titles: boolean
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
  created_on: Date
  published_on: Date
  status: "draft" | "ready" | "published" | "archived"
  title: string
  series: number | Series
  book: number | Book | null
  panels: string[] | StripPanel[] | null
  link: string | null
  link_name: string | null
  body_text: string | null
  keywords: string[] | null
  feed: boolean
  enable_comments: boolean
  comments: number[] | Comment[] | null
}

interface StripPanel {
  id: number
  strip: Strip
  file: File
  sort: number
}

export interface User {
  id: string
  avatar: string | File | null
  display_name: string
  verified: boolean
}
