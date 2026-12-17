// 網站所有文字、圖片與連結都集中在這裡，修改此檔即可更新頁面內容。

export const brand = {
  name: '胖蘭烘焙',
  logo: '/images/logo.jpg',
}

export const navItems = [
  { label: '首頁', href: '#home' },
  { label: '關於我', href: '#about' },
  { label: '作品集', href: '#works' },
  { label: '聯絡方式', href: '#contact' },
]

export const hero = {
  title: '胖蘭烘焙',
  tagline: '用甜點記錄每一份幸福',
  subtitle: '用心學習、細心製作，讓每一份手作甜點都有溫度。',
  cta: { label: '探索我的作品', href: '#works' },
}

export const about = {
  heading: '你好，我是胖蘭',
  paragraphs: [
    '我是胖蘭烘焙的創作者，一個單純熱愛烘焙的人。每一次揉麵、擠花、調色，都是我最安靜也最快樂的時光。',
    '這些年持續參加各式烘焙課程，學習新技術、精進手藝，從一次次的練習走向自己的創作，也慢慢把這份興趣，發展成屬於自己的小小品牌。',
  ],
  skills: ['手工造型餅乾', '馬林糖創作', '手作鳳梨酥'],
}

// 作品分類：新增分類只要加在這裡，作品的 category 填入對應的 id 即可。
export const workCategories = [
  { id: 'cookies', label: '造型餅乾' },
  { id: 'character', label: '造型點心與蛋糕' },
  { id: 'festival', label: '節慶甜點禮盒' },
  { id: 'meringue', label: '馬林糖作品' },
  { id: 'class', label: '烘焙課程與進修' },
] as const

export type WorkCategoryId = (typeof workCategories)[number]['id']

export type Work = {
  title: string
  description: string
  category: WorkCategoryId
  image: string
  alt: string
  // 照片原始尺寸，用來保留直式／橫式的正確比例
  width: number
  height: number
}

export const works: Work[] = [
  {
    title: '聖誕手繪馬卡龍',
    description: '聖誕老人、麋鹿、企鵝與聖誕樹，一顆顆手繪在馬卡龍上，把節日的歡樂裝進小圓餅裡。',
    category: 'festival',
    image: '/images/works/christmas-macarons.png',
    alt: '排成聖誕樹形狀的手繪馬卡龍，圖案有聖誕老人、麋鹿、企鵝、雪花與聖誕樹',
    width: 1199,
    height: 1312,
  },
  {
    title: '婚禮糖霜花朵餅乾',
    description: '粉、黃、白三色花朵糖霜餅乾，搭配緞帶與 Happy Wedding 吊牌，適合作為婚禮小物。',
    category: 'cookies',
    image: '/images/works/wedding-flower-cookies.jpg',
    alt: '手中拿著三支粉色、黃色與白色的花朵糖霜餅乾棒，綁著緞帶與婚禮吊牌',
    width: 1290,
    height: 1361,
  },
  {
    title: '可愛動物造型點心',
    description: '企鵝、蜂蜜熊、獨角獸、柴犬與小象，用色彩與細節捏出每個角色的表情。',
    category: 'character',
    image: '/images/works/animal-buns.jpg',
    alt: '六款動物造型點心拼貼，包含粉紅企鵝、蜂蜜熊、獨角獸、柴犬與小象棒棒糖',
    width: 1290,
    height: 965,
  },
  {
    title: '彩虹恐龍造型蛋糕',
    description: '多層彩虹戚風蛋糕，搭配立體恐龍與葉片造型，是孩子生日最吸睛的主角。',
    category: 'character',
    image: '/images/works/dino-cake.jpg',
    alt: '彩虹分層蛋糕上站著紅、黃、藍綠與綠色的立體恐龍造型蛋糕',
    width: 1290,
    height: 1686,
  },
  {
    title: '節慶伴手禮盒',
    description: '鳳梨酥、花生糖、小馬餅乾與奇曲餅一盒滿滿，精心包裝送給重要的人。',
    category: 'festival',
    image: '/images/works/gift-box.jpg',
    alt: '紅色禮盒內裝有鳳梨酥、花生糖、小馬餅乾、原味與巧克力奇曲餅',
    width: 1290,
    height: 1682,
  },
  {
    title: '神明祝壽造型餅乾',
    description: '壽字、神明臉譜與聖誕千秋大餅組成的祝壽花籃，傳統祝福搭配繽紛配色，誠心又討喜。',
    category: 'cookies',
    image: '/images/works/longevity-basket.jpg',
    alt: '藤籃中插滿壽字、花朵、神明臉譜與聖誕千秋造型的祝壽餅乾',
    width: 1290,
    height: 1299,
  },
    {
    title: '馬林糖作品',
    description: '用心練習馬林糖的擠花與造型，讓每一顆小甜點都充滿可愛與手作溫度。',
    category: 'meringue',
    image: '/images/works/23F5520B-3D16-472C-8641-D31464D6F45A.png',
    alt: '胖蘭烘焙馬林糖手作作品',
    width: 1290,
    height: 1299,
  },
  {
    title: '惠爾通糖霜餅乾證書',
    description: '持續進修烘焙技術，完成惠爾通糖霜餅乾課程，累積專業學習經驗。',
    category: 'class',
    image: '/images/works/IMG_6813.jpeg',
    alt: '惠爾通糖霜餅乾課程證書',
    width: 1290,
    height: 1299,
  },
]

export const contact = {
  heading: '一起分享甜點的幸福',
  description:
    '歡迎訂製造型餅乾、節慶禮盒或客製甜點，也歡迎交流烘焙心得。有任何想法，都可以透過以下方式找到胖蘭烘焙。',
  facebook: {
    label: '胖蘭烘焙 Facebook 粉絲專頁',
    url: 'https://www.facebook.com/share/1CQqbxTLQK/?mibextid=wwXIfr',
  },
  email: 'hello@panglan-bakery.com',
}
