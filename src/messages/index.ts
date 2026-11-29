import { commonEn, commonTr } from './common';

const tr = {
  ...commonTr,
  collab: { title: 'İş birliği teklifleri', subtitle: 'Satıcılar ürünlerini tanıtman için teklif gönderir; getirdiğin satışlardan ek komisyon kazanırsın.', extra: '+%{n} ek komisyon', replyPh: 'Satıcıya kısa bir not (isteğe bağlı)', accept: 'Kabul et', decline: 'Reddet', accepted: 'Teklifi kabul ettin', declined: 'Teklifi reddettin', empty: 'Henüz teklif yok', emptyText: 'Satıcılardan gelen teklifler burada görünür.', st: { pending: 'Bekliyor', accepted: 'Kabul edildi', declined: 'Reddedildi', cancelled: 'Geri çekildi' } },
  nav: { collabs: 'İş birlikleri', pano: 'Pano', wallet: 'Cüzdan', dashboard: 'Genel bakış', videos: 'Videolarım', sales: 'Satışlarım', profile: 'Profil', content: 'İçerik', account: 'Hesap', creatorCenter: 'Creator', viewProfile: 'Profilimi gör', menu: 'Menü' },
  login: { title: 'Creator girişi', subtitle: 'Meşhur creator paneline hoş geldin. Hesabını Meşhur ekibi açar.' },
  dash: {
    title: 'Merhaba, {name}', subtitle: 'Videoların ve ref linkinin performansı', clicks: 'Tıklama', orders: 'Sipariş', revenue: 'Getirdiğin ciro', earnings: 'Kazancın',
    conversion: 'Dönüşüm', views: 'Video izlenme', refTitle: 'Ref linkin', refHint: 'Bu linkle gelen ziyaretçilerin 30 gün içindeki siparişleri sana yazılır. Videolarındaki ürün linklerine kodun otomatik eklenir.',
    copy: 'Kopyala', copied: 'Kopyalandı', code: 'Ref kodun', rate: 'Komisyon oranın', profileLink: 'Profil linkin', chart: 'Günlük tıklama', topProducts: 'En çok satılanlar', topVideos: 'En iyi videoların',
    newVideo: 'Yeni video', sold: 'adet', noSales: 'Henüz satış yok', noSalesText: 'Videolarındaki ürünlerden sipariş geldiğinde burada görünür.',
  },
  videos: {
    title: 'Videolarım', subtitle: 'Keşfet’te yayınlanan videoların', new: 'Yeni video', edit: 'Videoyu düzenle', video: 'Video', videoHint: 'Dikey (9:16) MP4 / MOV / WEBM · en fazla 50 MB', pick: 'Video seç',
    uploading: 'Yükleniyor… %{n}', replace: 'Değiştir', cover: 'Kapak', coverAuto: 'Kapak videodan otomatik alınır; istersen başka kare seç.', coverPick: 'Bu kareyi kapak yap',
    caption: 'Açıklama', captionPh: 'Bu videoda neler var? (#etiket de yazabilirsin)', products: 'Videodaki ürünler', productsHint: 'En fazla 6 ürün etiketleyebilirsin; izleyenler videodan direkt satın alır.',
    search: 'Ürün ara (ad, marka)', add: 'Ekle', remove: 'Kaldır', max: 'En fazla 6 ürün', publish: 'Yayınla', save: 'Kaydet', hide: 'Gizle', show: 'Yayına al', delete: 'Sil',
    deleteConfirm: 'Video silinsin mi? Bu işlem geri alınamaz.', status: { published: 'Yayında', hidden: 'Gizli', removed: 'Meşhur kaldırdı' }, views: 'izlenme', clicks: 'tıklama', orders: 'sipariş',
    commentsTitle: 'Yorumlar', noComments: 'Henüz yorum yok', deleteCommentConfirm: 'Bu yorum silinsin mi?',
    emptyTitle: 'Henüz video yok', emptyText: 'İlk videonu yükle, ürünleri etiketle; Keşfet’te yayınlansın.', removedNote: 'Bu video Meşhur tarafından kaldırıldı: {reason}', open: 'Keşfet’te aç',
    needVideo: 'Önce video yükle', videoType: 'Sadece MP4, WEBM veya MOV.', videoSize: 'Video en fazla 50 MB olabilir.', failed: 'Yükleme başarısız, tekrar dene.',
  },
  pano: {
    title: 'Profesyonel pano', subtitle: 'Hesabının, videolarının ve kodunun performansı', overview: 'Genel bakış', vsPrev: 'önceki {n} güne göre', reach: 'Erişilen hesaplar', engaged: 'Etkileşim kuran hesaplar',
    followers: 'Takipçi', newFollowers: 'Bu dönemde {n} yeni takipçi kazandın.', videos: 'Video', views: 'İzlenme', likes: 'Beğeni', comments: 'Yorum', taps: 'Ürün tıklaması', linkVisits: 'Link ziyareti',
    orders: 'Sipariş', revenue: 'Ciro', earnings: 'Kazanç', viewsChart: 'Günlük izlenme', engagementChart: 'Günlük etkileşim (beğeni + yorum)', content: 'İçerik performansı', video: 'Video', reachShort: 'Erişim', rate: 'Etkileşim',
    codeTitle: 'Kodun', codeDiscount: 'Kodu kullanan %{n} indirim alır', codeNoDiscount: 'Kod indirim vermez, satış sana yazılır', codeHint: 'Takipçilerin ödeme sayfasında bu kodu girince sipariş sana yazılır; link ya da video gerekmez.',
    sources: 'Satış kaynakları', viaCode: 'Kod ile', viaVideo: 'Videodan', viaLink: 'Ref linkinden', audience: 'Kitle', buyers: 'Alıcı', repeat: 'Tekrar alan', noAudience: 'Sipariş geldikçe şehirler burada görünür.',
    walletHint: 'Bakiyeni gör, çekim talebi oluştur',
  },
  wallet: {
    title: 'Cüzdan', subtitle: 'Kazancın, bakiyen ve çekim taleplerin', available: 'Çekilebilir', availableHint: 'Hemen çekebilirsin', pending: 'Bekleyen', pendingHint: 'Teslimattan {n} gün sonra çekilebilir olur',
    inProgress: 'Çekimde', inProgressHint: 'Talep edildi, ödeme sürecinde', paid: 'Ödenen', paidHint: 'Hesabına yatırılan toplam', history: 'Çekim geçmişi', noPayouts: 'Henüz çekim yok', noPayoutsText: 'Bakiye oluştuğunda buradan çekim talebi oluşturabilirsin.',
    request: 'Çekim talebi', amount: 'Tutar (₺)', amountHint: 'En fazla {max} · en az {min}', requestBtn: 'Çekim talep et', requested: 'Çekim talebin alındı', openRequest: 'Bekleyen bir talebin var; sonuçlanınca yenisini oluşturabilirsin.',
    belowMin: 'Çekim için bakiyen en az {min} olmalı.', ibanFirst: 'Çekim yapmak için önce aşağıya IBAN bilgilerini kaydet.', bank: 'Banka bilgileri', holder: 'Hesap sahibi (ad soyad)', ibanSaved: 'IBAN kaydedildi',
    rules: 'Kazancın, sipariş teslim edildikten {n} gün sonra (iade süresi dolunca) çekilebilir olur. İptal ya da iade edilen siparişlerin kazancı düşülür. En az çekim tutarı {min}; ödemeler Meşhur ekibi onayından sonra IBAN’ına yapılır.',
    status: { requested: 'Talep edildi', approved: 'Onaylandı', paid: 'Ödendi', rejected: 'Reddedildi' },
  },
  sales: { title: 'Satışlarım', subtitle: 'Ref linkinle ve videolarınla gelen siparişler', order: 'Sipariş', date: 'Tarih', items: 'Adet', amount: 'Tutar', earning: 'Kazancın', fromVideo: 'Videodan', fromLink: 'Linkten', fromCode: 'Kod ile', emptyTitle: 'Henüz sipariş yok', emptyText: 'Linkinle ya da videolarınla gelen siparişler burada listelenir.' },
  profile: {
    title: 'Profil', subtitle: 'Keşfet’te ve profil sayfanda görünen bilgiler', avatar: 'Profil fotoğrafı', displayName: 'Görünen ad', bio: 'Hakkında', handle: 'Kullanıcı adı', code: 'Ref kodu',
    socials: 'Sosyal medya', instagram: 'Instagram kullanıcı adı', tiktok: 'TikTok kullanıcı adı', youtube: 'YouTube kanal linki', saved: 'Profil kaydedildi', fixed: 'Kullanıcı adı ve ref kodunu Meşhur ekibi değiştirebilir.',
  },
};

type Messages = typeof tr;

const en: Messages = {
  ...commonEn,
  collab: { title: 'Collaboration offers', subtitle: 'Sellers send offers to feature their products; you earn extra commission on the sales you bring.', extra: '+{n}% extra commission', replyPh: 'A short note to the seller (optional)', accept: 'Accept', decline: 'Decline', accepted: 'You accepted the offer', declined: 'You declined the offer', empty: 'No offers yet', emptyText: 'Offers from sellers show up here.', st: { pending: 'Pending', accepted: 'Accepted', declined: 'Declined', cancelled: 'Withdrawn' } },
  nav: { collabs: 'Collaborations', pano: 'Dashboard', wallet: 'Wallet', dashboard: 'Overview', videos: 'My videos', sales: 'My sales', profile: 'Profile', content: 'Content', account: 'Account', creatorCenter: 'Creator', viewProfile: 'View my profile', menu: 'Menu' },
  login: { title: 'Creator sign in', subtitle: 'Welcome to the Meşhur creator center. Accounts are opened by the Meşhur team.' },
  dash: {
    title: 'Hi, {name}', subtitle: 'How your videos and referral link perform', clicks: 'Clicks', orders: 'Orders', revenue: 'Revenue you brought', earnings: 'Your earnings',
    conversion: 'Conversion', views: 'Video views', refTitle: 'Your referral link', refHint: 'Orders placed within 30 days by visitors from this link are credited to you. Product links in your videos carry your code automatically.',
    copy: 'Copy', copied: 'Copied', code: 'Your code', rate: 'Your commission', profileLink: 'Your profile link', chart: 'Daily clicks', topProducts: 'Best sellers', topVideos: 'Your best videos',
    newVideo: 'New video', sold: 'sold', noSales: 'No sales yet', noSalesText: 'Orders from products in your videos will show up here.',
  },
  videos: {
    title: 'My videos', subtitle: 'Your videos on Explore', new: 'New video', edit: 'Edit video', video: 'Video', videoHint: 'Vertical (9:16) MP4 / MOV / WEBM · up to 50 MB', pick: 'Choose video',
    uploading: 'Uploading… {n}%', replace: 'Replace', cover: 'Cover', coverAuto: 'The cover is taken from the video; pick another frame if you like.', coverPick: 'Use this frame',
    caption: 'Caption', captionPh: 'What is in this video? (#hashtags welcome)', products: 'Products in the video', productsHint: 'Tag up to 6 products; viewers shop straight from the video.',
    search: 'Search products (name, brand)', add: 'Add', remove: 'Remove', max: 'Up to 6 products', publish: 'Publish', save: 'Save', hide: 'Hide', show: 'Publish', delete: 'Delete',
    deleteConfirm: 'Delete this video? This cannot be undone.', status: { published: 'Live', hidden: 'Hidden', removed: 'Removed by Meşhur' }, views: 'views', clicks: 'clicks', orders: 'orders',
    commentsTitle: 'Comments', noComments: 'No comments yet', deleteCommentConfirm: 'Delete this comment?',
    emptyTitle: 'No videos yet', emptyText: 'Upload your first video and tag products to go live on Explore.', removedNote: 'Removed by Meşhur: {reason}', open: 'Open on Explore',
    needVideo: 'Upload a video first', videoType: 'Only MP4, WEBM or MOV.', videoSize: 'Videos can be up to 50 MB.', failed: 'Upload failed, please try again.',
  },
  pano: {
    title: 'Professional dashboard', subtitle: 'How your account, videos and code perform', overview: 'Overview', vsPrev: 'vs previous {n} days', reach: 'Accounts reached', engaged: 'Accounts engaged',
    followers: 'Followers', newFollowers: 'You gained {n} new followers this period.', videos: 'Videos', views: 'Views', likes: 'Likes', comments: 'Comments', taps: 'Product taps', linkVisits: 'Link visits',
    orders: 'Orders', revenue: 'Revenue', earnings: 'Earnings', viewsChart: 'Daily views', engagementChart: 'Daily engagement (likes + comments)', content: 'Content performance', video: 'Video', reachShort: 'Reach', rate: 'Engagement',
    codeTitle: 'Your code', codeDiscount: 'Shoppers using it get {n}% off', codeNoDiscount: 'No discount — sales are credited to you', codeHint: 'When your followers type this code at checkout the order is credited to you; no link or video needed.',
    sources: 'Sales sources', viaCode: 'With code', viaVideo: 'From videos', viaLink: 'From link', audience: 'Audience', buyers: 'Buyers', repeat: 'Repeat buyers', noAudience: 'Cities appear as orders come in.',
    walletHint: 'See your balance, request a payout',
  },
  wallet: {
    title: 'Wallet', subtitle: 'Your earnings, balance and payout requests', available: 'Withdrawable', availableHint: 'You can withdraw now', pending: 'Pending', pendingHint: 'Withdrawable {n} days after delivery',
    inProgress: 'In payout', inProgressHint: 'Requested, being paid', paid: 'Paid out', paidHint: 'Total sent to your account', history: 'Payout history', noPayouts: 'No payouts yet', noPayoutsText: 'Request a payout here once you have a balance.',
    request: 'Request payout', amount: 'Amount (₺)', amountHint: 'Up to {max} · at least {min}', requestBtn: 'Request payout', requested: 'Payout requested', openRequest: 'You have an open request; you can make a new one once it is settled.',
    belowMin: 'You need at least {min} to withdraw.', ibanFirst: 'Save your IBAN below before requesting a payout.', bank: 'Bank details', holder: 'Account holder (full name)', ibanSaved: 'IBAN saved',
    rules: 'Earnings become withdrawable {n} days after delivery (end of the return window). Cancelled or returned orders are deducted. Minimum payout {min}; payments go to your IBAN after Meşhur approves them.',
    status: { requested: 'Requested', approved: 'Approved', paid: 'Paid', rejected: 'Rejected' },
  },
  sales: { title: 'My sales', subtitle: 'Orders from your referral link and videos', order: 'Order', date: 'Date', items: 'Qty', amount: 'Amount', earning: 'You earn', fromVideo: 'From video', fromLink: 'From link', fromCode: 'With code', emptyTitle: 'No orders yet', emptyText: 'Orders from your link or videos will be listed here.' },
  profile: {
    title: 'Profile', subtitle: 'What people see on Explore and your profile page', avatar: 'Profile photo', displayName: 'Display name', bio: 'About', handle: 'Handle', code: 'Referral code',
    socials: 'Social media', instagram: 'Instagram username', tiktok: 'TikTok username', youtube: 'YouTube channel link', saved: 'Profile saved', fixed: 'Your handle and referral code can be changed by the Meşhur team.',
  },
};

export const messages = { tr, en };
