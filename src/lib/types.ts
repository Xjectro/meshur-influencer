export type L = { tr: string; en?: string };
export type Paged<T> = {
  items: T[];
  meta: { page: number; limit: number; totalItems: number; totalPages: number; hasNextPage: boolean; hasPreviousPage: boolean };
};
export type ApiError = { status: number; code: string; message: string; details?: unknown };
export type Result<T> = { ok: true; data: T } | { ok: false; error: ApiError };

export type User = {
  id: string; email: string; firstName: string; lastName: string; phone?: string;
  roles: ('customer' | 'merchant' | 'admin' | 'influencer')[]; locale?: 'tr' | 'en'; isActive?: boolean; createdAt?: string;
};
export type FieldOption = { value: string; label: L; hex?: string };
export type CategoryField = {
  key: string; name: L; type: 'select' | 'multiselect' | 'number' | 'text' | 'boolean'; unit?: string;
  options: FieldOption[]; required: boolean; filterable: boolean; imageAxis?: boolean;
};
export type CategorySchema = { attributes: CategoryField[]; features: CategoryField[]; path?: { id: string; slug: string; name: L }[] };
export type Category = {
  id: string; slug: string; name: L; parentId: string | null; icon?: string; imageUrl?: string; order: number; isActive: boolean; depth: number;
  attributes?: CategoryField[]; features?: CategoryField[]; children: Category[];
};
export type Variant = { id: string; sku?: string; options: Record<string, string>; price: number; compareAtPrice?: number; stock: number; imageUrl?: string; images?: string[]; videoUrl?: string };
export type Product = {
  id: string; slug: string; storeId: string; categoryId: string; title: L; description?: L; images: string[]; baseImages?: string[]; brand?: string; sku?: string;
  price: number; compareAtPrice?: number; stock: number; variants: Variant[];
  options: { key: string; name: L; values: string[]; choices?: FieldOption[] }[];
  features?: Record<string, unknown>; optionImages?: Record<string, string[]>; schema?: CategorySchema;
  attributes: { name: L; value: L }[]; tags: string[]; status: string; rejectionReason?: string; isFeatured: boolean;
  ratingAvg: number; ratingCount: number; soldCount: number; commissionRate?: number; createdAt?: string;
  store?: { id: string; name: string; slug: string; logoUrl?: string; ratingAvg?: number; ratingCount?: number; shippingFee?: number; freeShippingThreshold?: number; handlingDays?: number } | null;
};
export type Store = {
  id: string; ownerId: string; name: string; slug: string; description?: L; logoUrl?: string; bannerUrl?: string; status: string; statusReason?: string;
  commissionRate: number; shippingFee: number; freeShippingThreshold: number; handlingDays: number; companyType: string;
  legalCompanyTitle?: string; taxOffice?: string; taxNumber?: string; identityNumber?: string; iban: string;
  contactName: string; contactSurname: string; email: string; phone: string; address: string; city: string;
  iyzicoSubMerchantKey?: string; ratingAvg: number; ratingCount: number; createdAt?: string;
};
export type Address = {
  id: string; title: string; firstName: string; lastName: string; phone: string; city: string; district: string; neighborhood?: string;
  line: string; zipCode?: string; identityNumber?: string; isCorporate?: boolean; companyName?: string; taxOffice?: string; taxNumber?: string; isDefault: boolean;
};
export type QuoteLine = {
  id: string; productId: string; variantId?: string; quantity: number; storeId: string; title: L; slug: string; imageUrl?: string; variantLabel?: string;
  unitPrice: number; compareAtPrice?: number; lineTotal: number; lineDiscount: number; stock: number; available: boolean; unavailableReason?: string;
};
export type Quote = {
  items: QuoteLine[];
  groups: { store: { id: string; name: string; slug: string; logoUrl?: string; freeShippingThreshold: number }; items: QuoteLine[]; subtotal: number; shippingFee: number; discount: number; total: number }[];
  itemCount: number; subtotal: number; shippingTotal: number; discount: number; total: number;
  coupon: { code: string; discount: number; error?: string } | null; hasUnavailable: boolean;
};
export type OrderItem = {
  id: string; productId: string; variantId?: string; storeId: string; title: L; slug: string; imageUrl?: string; variantLabel?: string;
  unitPrice: number; quantity: number; lineTotal: number; lineDiscount: number; paidPrice: number; commissionRate: number; subMerchantPrice: number; payoutStatus?: string; reviewed?: boolean;
};
export type Shipment = {
  storeId: string; storeName: string; storeSlug: string; status: string; subtotal: number; discount: number; shippingFee: number; total: number;
  carrier?: string; trackingNumber?: string; trackingUrl?: string; shippedAt?: string; deliveredAt?: string; cancelReason?: string;
  labelUrl?: string; trackingStatus?: string; trackingEvents?: { at: string; status: string; description: string; location?: string }[]; lastTrackedAt?: string;
};
export type AddressSnap = { fullName: string; phone: string; city: string; district: string; line: string; zipCode?: string; country: string };
export type Order = {
  id: string; orderNumber: string; customerId: string; customerEmail: string; customerName: string; items: OrderItem[]; shipments: Shipment[];
  shippingAddress: AddressSnap; billingAddress: AddressSnap; subtotal: number; shippingTotal: number; discount: number; total: number; couponCode?: string;
  status: string; payment: { paymentId?: string; installment?: number; cardAssociation?: string; lastFourDigits?: string; failureReason?: string; paidAt?: string };
  refundedTotal: number; note?: string; timeline: { status: string; at: string; note?: string; storeId?: string }[]; createdAt: string;
};
export type StoreOrder = {
  id: string; orderNumber: string; status: string; customerName: string; shippingAddress: AddressSnap; note?: string; createdAt: string;
  items: OrderItem[]; shipment: Shipment; earnings: number; commission: number; timeline: Order['timeline'];
};
export type Review = { id: string; productId: string; storeId: string; authorName: string; rating: number; comment?: string; images: string[]; status: string; reply?: { text: string; at: string }; createdAt: string };
export type Coupon = { id: string; code: string; type: 'percent' | 'fixed'; value: number; storeId: string | null; minOrderAmount: number; maxDiscount?: number; usageLimit?: number; perCustomerLimit: number; usedCount: number; startsAt?: string; endsAt?: string; isActive: boolean; description?: string };
export type Banner = { id: string; title: L; subtitle?: L; imageUrl: string; linkUrl?: string; order: number; isActive: boolean };
export type Kpi = { value: number; change: number };
export type SeriesPoint = { date: string; revenue: number; orders: number; previousRevenue: number };
export type Invoice = {
  id: string; kind: 'sale' | 'commission'; orderId: string; orderNumber: string; storeId: string; storeName?: string; recipient?: string;
  total: number; status: 'pending' | 'issuing' | 'issued' | 'failed' | 'cancelled'; issuer?: 'meshur' | 'store'; invoiceNo?: string; error?: string;
  issuedAt?: string; createdAt: string;
};
export type ParasutConnection = {
  connected: boolean; waiting: number; appReady: boolean;
  link?: { companyId: string; email: string; status: 'connected' | 'error'; lastError?: string; connectedAt?: string } | null;
};

export type Creator = {
  id: string; handle: string; displayName: string; bio?: string; avatarUrl?: string; coverUrl?: string; refCode: string; commissionRate: number;
  socials: { instagram?: string; tiktok?: string; youtube?: string }; status: 'active' | 'suspended';
  codeDiscount?: number; followers?: number; iban?: string; ibanHolder?: string;
};
export type Post = {
  id: string; videoUrl: string; posterUrl?: string; caption: string; productIds: string[]; status: 'published' | 'hidden' | 'removed'; removedReason?: string;
  views: number; productClicks: number; likes?: number; comments?: number; createdAt: string;
  products: { id: string; slug: string; title: L; price: number; imageUrl?: string }[];
};
export type CreatorStats = {
  clicks: number; orders: number; revenue: number; earnings: number; conversion: number; views: number;
  series: { date: string; clicks: number; orders: number; revenue: number }[];
  topProducts: { productId: string; title: L; imageUrl?: string; quantity: number; revenue: number }[];
  posts: { id: string; posterUrl?: string; caption: string; views: number; clicks: number; orders: number; revenue: number }[];
};
export type ReferredOrder = { id: string; orderNumber: string; createdAt: string; status: string; revenue: number; earning: number; items: number; postId?: string; via?: 'code' | 'video' | 'link' };
export type ProductHit = { id: string; slug: string; title: L; price: number; images: string[]; brand?: string };
export type PostComment = { id: string; authorName: string; body: string; byCreator: boolean; createdAt: string; mine: boolean };

type InsightTotals = { reach: number; engaged: number; views: number; likes: number; comments: number; productTaps: number; linkVisits: number; orders: number; revenue: number; earnings: number; buyers: number };
export type Insights = {
  days: number; totals: InsightTotals; change: Record<keyof InsightTotals, number>; followers: number; newFollowers: number; followersChange: number;
  codeDiscount: number; refCode: string; commissionRate: number;
  series: { date: string; views: number; likes: number; comments: number; clicks: number; orders: number; revenue: number }[];
  sources: { source: 'code' | 'video' | 'link'; orders: number; revenue: number }[];
  audience: { cities: { city: string; orders: number }[]; buyers: number; repeatBuyers: number };
  content: { id: string; posterUrl?: string; caption: string; status: string; createdAt: string; views: number; likes: number; comments: number; reach: number; taps: number; orders: number; revenue: number; engagementRate: number }[];
};
export type Payout = { id: string; amount: number; currency?: string; iban: string; ibanHolder: string; status: 'requested' | 'approved' | 'paid' | 'rejected'; note?: string; paidAt?: string; createdAt: string };
export type Balance = { currency: string; available: number; pending: number; inProgress: number; paid: number; lifetime: number };
export type Wallet = { currency: string; balances: Balance[]; available: number; pending: number; inProgress: number; paid: number; lifetime: number; minPayout: number; holdDays: number; iban?: string; ibanHolder?: string; payouts: Payout[] };
