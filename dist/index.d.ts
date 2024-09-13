interface Schema {
    banners: Banners;
    banners_content: BannersContent[];
    books: Book[];
    comments: Comment[];
    comments_likes: CommentLike[];
    directus_files: File[];
    directus_users: User[];
    generic_banners: GenericBanner[];
    info: InfoPage;
    orders: Order[];
    pages: Page[];
    plans: Plan[];
    series: Series[];
    strips: Strip[];
    strips_panels: StripPanel[];
}
interface ArchiveResponse {
    sections: ArchiveSection[];
}
interface ArchiveSection {
    count: number;
    year: number;
}
interface Banners {
    content: number[] | BannersContent[];
}
interface BannersContent {
    id: number;
    banners_id: number | Banners;
    collection: "books" | "generic_banners";
    header: string;
    item: number | Book | GenericBanner;
    sort: number;
}
interface Book {
    id: number;
    status: "published" | "draft" | "archived";
    title: string;
    slug: string;
    published_on: string;
    blurb: string | null;
    description: string | null;
    author: string | null;
    isbn: string | null;
    publisher: string | null;
    strips_count: number | null;
    notes: string | null;
    quotes: {
        text: string;
        source: string;
    }[] | null;
    shop_state: "not_for_sale" | "in_stock" | "sold_out";
    price: number | null;
    /** VAT percentage as an integer (0-100) */
    vat: number;
    weight: number | null;
    cover_image: string | File | null;
    series: number | Series | null;
    strips: number[] | Strip[] | null;
}
interface Comment {
    id: number;
    created_on: string;
    name: string;
    text: string;
    owner: string | User | null;
    strip: number | Strip;
    reply_to: number | Comment | null;
    likes: CommentLike[] | null;
}
interface CommentLike {
    id: number;
    created_on: string;
    comment: number | Comment;
    owner: string | User;
}
interface File {
    id: string;
    filename_download: string;
    title: string | null;
    description: string | null;
    metadata: object | null;
    width: number | null;
    height: number | null;
    /** If this file is a reader-uploaded avatar, this field stores the approval of the image for display in the front-end. */
    is_avatar_approved: boolean;
}
interface GenericBanner {
    id: number;
    text: string;
    button_label: string;
    button_url: string;
}
interface InfoPage {
    id: number;
    header: string;
    body_text: string;
    contact_header: string;
    contact_text: string;
    image: string | File | null;
    archive_cta: string;
    series_intro: string;
    shipping_costs: ShippingCosts[];
}
interface Order {
    id: string;
    status: "created" | "paid" | "authorized" | "canceled" | "shipping" | "completed" | "expired";
    created_by: string | User;
    created_on: string;
    items: OrderItem[];
    first_name: string;
    last_name: string;
    email: string;
    address: string;
    postal_code: string;
    city: string;
    country: string;
    redirect_url: string | null;
    order_number: string;
    amount: number;
    shipping: number;
    save_user_info: boolean;
    subscribe_mail: boolean;
    external_id: string;
    test_mode?: boolean | null;
}
interface OrderStatus {
    amount: number;
    items: OrderItem[];
    order_number: string;
    redirect_url: string | null;
    shipping: number;
    status: string;
}
interface Page {
    slug: string;
    header: string;
    content: string;
}
interface Plan {
    id: string;
    status: string;
    name: string;
    badge: string;
    amount: number | null;
}
interface OrderItem {
    book: number;
    title: string;
    quantity: number;
    notes: string;
    price: number;
}
interface Series {
    id: number;
    sort: number;
    title: string;
    slug: string;
    status: "published" | "unlisted" | "draft" | "archived";
    payoff: string;
    description: string;
    cover_image: string | File | null;
    has_embedded_titles: boolean;
    books?: number[] | Book[] | null;
    strips?: number[] | Strip[] | null;
}
interface ShippingCosts {
    country: string;
    tiers: {
        maxWeight: number | null;
        price: number;
    }[];
}
interface Strip {
    id: number;
    created_on: string;
    published_on: string;
    status: "draft" | "ready" | "published" | "archived";
    title: string;
    series: number | Series;
    book: number | Book | null;
    panels: string[] | StripPanel[] | null;
    link: string | null;
    link_name: string | null;
    body_text: string | null;
    keywords: string[] | null;
    featured: boolean;
    feed: boolean;
    enable_comments: boolean;
    comments?: number[] | Comment[] | null;
}
interface StripPanel {
    id: number;
    strip: Strip;
    file: File;
    sort: number;
}
interface User {
    id: string;
    avatar?: string | File | null;
    billing_address?: {
        address: string;
        postal_code: string;
        city: string;
        country: string;
    }[] | null;
    display_name: string;
    hide_membership_badge?: boolean;
    membership?: string | Plan | null;
    registered_on?: string | null;
    role?: string | null | object;
    verified?: boolean;
}

export { ArchiveResponse, ArchiveSection, Banners, BannersContent, Book, Comment, CommentLike, File, GenericBanner, InfoPage, Order, OrderItem, OrderStatus, Page, Plan, Series, ShippingCosts, Strip, StripPanel, User, Schema as default };
