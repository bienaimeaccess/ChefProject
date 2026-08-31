export type NavLink = { label: string; href: string }

export type VideoCategory = {
  id: string
  name: string
}

export type VideoItem = {
  id: string
  title: string
  description: string
  youtubeId: string
  duration: string
  tag: string
  categoryId: string
}

export type FeatureCard = {
  title: string
  description: string
  visual: 'live' | 'kitchen' | 'playlist'
}

export type GallerySlide = {
  id: string
  title: string
  description: string
  src: string
  alt: string
  tag: string
}

export type KitchenMomentCategory = {
  id: string
  name: string
}

export type KitchenMoment = {
  id: string
  title: string
  description: string
  src: string
  alt: string
  tag: string
  categoryId: string
}

export const site = {
  chefName: 'JAE',
  brand: 'JAE Kitchen',
  title: 'Live Kitchen',
  badge: 'Fire · Flavor · Attitude',
  heroHeadline: "Forget everything you knew about watching a chef.",
  heroBody:
    'Live streams that hit harder. Signature plates with swagger. Pull up a seat — Chef JAE is plating with attitude.',
  primaryCta: 'Watch Live',
  secondaryCta: 'Hit the Videos',
  heroLiveKicker: 'LIVE NOW',
  heroLiveScript: "Jae's",
  heroLiveTitle: 'Livestream',
  heroLiveTagline: 'REAL TIME. REAL FLAVOR. STRAIGHT FROM MY KITCHEN TO YOU.',
  liveEyebrow: 'On air',
  liveTitle: 'Straight from the pass',
  liveBody:
    'No filters. No fluff. Just fire, seasoning, and real-time kitchen energy streaming to your screen.',
  videosEyebrow: 'The playlist',
  videosTitle: 'Featured videos',
  videosBody: 'Binge the hits — plating, technique, and dishes that refuse to behave.',
  featuresEyebrow: 'Why JAE',
  featuresTitle: 'More than just life-changing plates.',
  galleryEyebrow: 'Open gallery',
  galleryTitle: 'From the kitchen',
  galleryBody: 'Come for the fire. Stay for the finish. Hover, click, get closer.',
  email: 'hello@chefjae.com',
  phone: '+91 98765 43210',
  address: 'Private kitchen · Live & on demand',
  copyright: `© ${new Date().getFullYear()} JAE Kitchen`,
}

export const aboutChefPhoto = '/images/jef.png'

export const navLinks: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Recipes', href: '/videos' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

export const cookingToday = [
  {
    id: 'cook-steak',
    title: 'Steak specials',
    description: 'Perfect your sear.',
    src: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=900&q=80',
    alt: 'Seared steak on a board',
    icon: 'steak',
  },
  {
    id: 'cook-grill',
    title: 'Live grilling',
    description: 'Fire, smoke, and timing.',
    src: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=80',
    alt: 'Grilled skewers over flame',
    icon: 'flame',
  },
  {
    id: 'cook-bowl',
    title: 'Asian comforts',
    description: 'Heat, broth, and balance.',
    src: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=900&q=80',
    alt: 'Noodle bowl with steam',
    icon: 'bowl',
  },
  {
    id: 'cook-spice',
    title: 'Kitchen tips',
    description: 'Build flavor from the board.',
    src: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=900&q=80',
    alt: 'Spices and ingredients on a table',
    icon: 'fork',
  },
] as const

export const meetJaeTraits = [
  {
    id: 'trait-chef',
    title: 'Experienced chef',
    description: 'Years in professional kitchens — technique first, then the show.',
    icon: 'hat',
  },
  {
    id: 'trait-flavor',
    title: 'Bold flavors',
    description: 'Global inspiration, big seasoning, plates that actually hit.',
    icon: 'flame',
  },
  {
    id: 'trait-community',
    title: 'Built for community',
    description: 'Cooking together in real time — ask, learn, eat.',
    icon: 'people',
  },
] as const

/** Background video for hero — replace with local asset later if needed */
export const heroVideo = {
  src: 'https://videos.pexels.com/video-files/2620043/2620043-uhd_2560_1440_25fps.mp4',
  poster:
    'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=2000&q=85',
}

/** Swap youtubeId with real admin-managed IDs later */
export const liveStream = {
  isLive: true,
  title: 'Service is live — get in here',
  youtubeId: 'FmNEEe7pSOE',
  note: 'When the kitchen goes live, this player locks onto the stream.',
}

export const videoCategories: VideoCategory[] = [
  { id: 'cat-signature', name: 'Signature' },
  { id: 'cat-behind', name: 'Behind the pass' },
  { id: 'cat-seasonal', name: 'Seasonal' },
  { id: 'cat-main', name: 'Main course' },
  { id: 'cat-dessert', name: 'Dessert' },
  { id: 'cat-technique', name: 'Technique' },
]

export const videos: VideoItem[] = [
  {
    id: 'v1',
    title: 'Charred citrus sea bass',
    description: 'Fire finish. Yuzu hit. A plate that knows exactly what it’s doing.',
    youtubeId: 'ScMzIvxBSi4',
    duration: '12:40',
    tag: 'Signature',
    categoryId: 'cat-signature',
  },
  {
    id: 'v2',
    title: 'Private table mise en place',
    description: 'Before the first guest sits — this is how the night gets dangerous.',
    youtubeId: 'aqz-KE-bpKQ',
    duration: '08:15',
    tag: 'Behind the pass',
    categoryId: 'cat-behind',
  },
  {
    id: 'v3',
    title: 'Ember carrots & smoked honey',
    description: 'Vegetables with main-character energy. Soft heat. Big flavor.',
    youtubeId: 'LXb3EKWsInQ',
    duration: '10:02',
    tag: 'Seasonal',
    categoryId: 'cat-seasonal',
  },
  {
    id: 'v4',
    title: 'Duck confit, cherry glaze',
    description: 'Slow cook. Sharp glaze. The kind of finish guests remember.',
    youtubeId: 'hT_nvWreIhg',
    duration: '14:22',
    tag: 'Main course',
    categoryId: 'cat-main',
  },
  {
    id: 'v5',
    title: 'Cocoa velvet dessert',
    description: 'Dark, rich, a little dramatic — dessert with attitude.',
    youtubeId: '9bZkp7q19f0',
    duration: '09:48',
    tag: 'Dessert',
    categoryId: 'cat-dessert',
  },
  {
    id: 'v6',
    title: 'Knife work & herb oil',
    description: 'Precision cuts and a green oil that makes every plate louder.',
    youtubeId: 'kJQP7kiw5Fk',
    duration: '11:05',
    tag: 'Technique',
    categoryId: 'cat-technique',
  },
]

export const featureCards: FeatureCard[] = [
  {
    title: 'Live kitchen feed',
    description: 'Catch service as it happens — heat, hustle, and zero boring bits.',
    visual: 'live',
  },
  {
    title: 'The video vault',
    description: 'Admin drops YouTube links. You hit play. Instantly. No signup drama.',
    visual: 'playlist',
  },
  {
    title: 'Chef-first storytelling',
    description: 'Food with personality. Framing that keeps craft loud and proud.',
    visual: 'kitchen',
  },
]

export type AboutHighlight = {
  id: string
  title: string
  description: string
}

export type AboutContent = {
  eyebrow: string
  title: string
  intro: string
  storyTitle: string
  storyBody: string
  highlights: AboutHighlight[]
  ctaTitle: string
  ctaBody: string
}

export const defaultAboutContent: AboutContent = {
  eyebrow: 'About the chef',
  title: 'Meet Jae',
  intro:
    'Jae cooks the way he talks — direct, loud on flavor, and not interested in pretty food that tastes like nothing. The livestream is his kitchen with the door open.',
  storyTitle: 'The kitchen story',
  storyBody:
    'Years on the line taught him heat, timing, and how to feed a room. Now he brings that same energy to the camera: real technique, real talk, and a seat at the pass for anyone who wants in.',
  highlights: [
    {
      id: 'ah1',
      title: 'Live kitchen feed',
      description: 'Catch service as it happens — heat, hustle, and zero boring bits.',
    },
    {
      id: 'ah2',
      title: 'The video vault',
      description: 'YouTube sessions dropped by the kitchen. Hit play. Instantly.',
    },
    {
      id: 'ah3',
      title: 'Chef-first storytelling',
      description: 'Food with personality. Framing that keeps craft loud and proud.',
    },
  ],
  ctaTitle: 'Come for the live fire. Stay for the finish.',
  ctaBody: 'Watch plating in real time — then binge signature sessions whenever the craving hits.',
}

/** Categories for Kitchen moments (landing slider under live player) */
export const kitchenMomentCategories: KitchenMomentCategory[] = [
  { id: 'mcat-kitchen', name: 'Kitchen' },
  { id: 'mcat-signature', name: 'Signature' },
  { id: 'mcat-service', name: 'Service' },
  { id: 'mcat-craft', name: 'Craft' },
  { id: 'mcat-detail', name: 'Detail' },
  { id: 'mcat-sweet', name: 'Sweet' },
]

/** Image slider under the live player — managed from admin Kitchen Moments */
export const kitchenMoments: KitchenMoment[] = [
  {
    id: 'm1',
    title: 'Fire & finish',
    description: 'High heat, quick toss, and the moment flavor locks in.',
    tag: 'Kitchen',
    categoryId: 'mcat-kitchen',
    src: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1200&q=80',
    alt: 'Chef plating over a hot pan',
  },
  {
    id: 'm2',
    title: 'Seasonal plating',
    description: 'Peak produce composed with quiet precision.',
    tag: 'Signature',
    categoryId: 'mcat-signature',
    src: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80',
    alt: 'Gourmet plated dish',
  },
  {
    id: 'm3',
    title: 'Private table light',
    description: 'Atmosphere set before the first course lands.',
    tag: 'Service',
    categoryId: 'mcat-service',
    src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80',
    alt: 'Fine dining table setting',
  },
  {
    id: 'm4',
    title: 'Pass focus',
    description: 'Every plate checked under kitchen light before it leaves.',
    tag: 'Craft',
    categoryId: 'mcat-craft',
    src: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=1200&q=80',
    alt: 'Chef in a professional kitchen',
  },
  {
    id: 'm5',
    title: 'Herb & oil',
    description: 'Final accents that sharpen aroma and color.',
    tag: 'Detail',
    categoryId: 'mcat-detail',
    src: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=1200&q=80',
    alt: 'Fresh herbs and plated food',
  },
  {
    id: 'm6',
    title: 'Dessert close',
    description: 'Soft textures and dark chocolate contrast.',
    tag: 'Sweet',
    categoryId: 'mcat-sweet',
    src: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1200&q=80',
    alt: 'Dessert plated elegantly',
  },
]

/** @deprecated Use kitchenMoments via ContentContext */
export const liveGallery: GallerySlide[] = kitchenMoments.map(
  ({ id, title, description, src, alt, tag }) => ({
    id,
    title,
    description,
    src,
    alt,
    tag,
  }),
)

/** Dense photo grid — 70 verified Unsplash kitchen/food photos */
const galleryPhotoIds = [
  '1528712306091-ed0763094c98',
  '1514986888952-8cd320577b68',
  '1653233797467-1a528819fd4f',
  '1518737003272-dac7c4760d5e',
  '1507048331197-7d4ac70811cf',
  '1556911073-a517e752729c',
  '1556908153-1055164fe2df',
  '1636647511729-6703539ba71f',
  '1592837613828-4b65deb44f15',
  '1625631976982-c6df1654a6ea',
  '1606787364406-a3cdf06c6d0c',
  '1466220549276-aef9ce186540',
  '1556911220-dabc1f02913a',
  '1572715376701-98568319fd0b',
  '1622021142947-da7dedc7c39a',
  '1577219491135-ce391730fb2c',
  '1551218808-94e220e084d2',
  '1581349485608-9469926a8e5e',
  '1600565193348-f74bd3c7ccdf',
  '1577219492769-b63a779fac28',
  '1577106263724-2c8e03bfe9cf',
  '1588416820614-f8d6ac6cea56',
  '1670819916552-67698b1c86ae',
  '1629407119384-d42320c3e576',
  '1621494548002-bfc916172ead',
  '1621494547944-5ddbc84514b2',
  '1556911220-e15b29be8c8f',
  '1506368249639-73a05d6f6488',
  '1466637574441-749b8f19452f',
  '1556911261-6bd341186b2f',
  '1452251889946-8ff5ea7b27ab',
  '1556909115-3f381036bcb3',
  '1503453776591-b4548af666a2',
  '1556911073-52527ac43761',
  '1556910103-1c02745aae4d',
  '1504674900247-0877df9cc836',
  '1414235077428-338989a2e8c0',
  '1467003909585-2f8a72700288',
  '1488477181946-6428a0291777',
  '1517248135467-4c7edcad34c4',
  '1559339352-11d035aa65de',
  '1547592166-23ac45744acd',
  '1559847844-5315695dadae',
  '1525351484163-7529414344d8',
  '1512621776951-a57141f2eefd',
  '1476224203421-9ac39bcb3327',
  '1565299624946-b28f40a0ae38',
  '1567620905732-2d1ec7ab7445',
  '1499028344343-cd1735cbaa2f',
  '1473093295043-cdd812d0e601',
  '1490645935967-10de6ba17061',
  '1482049016688-2d3e1b311543',
  '1498837167922-ddd27525d352',
  '1540189549336-e6e99c3679fe',
  '1565958011703-44f9829ba187',
  '1484723091739-30a097e8f929',
  '1555939594-58d7cb561ad1',
  '1544025162-d76694265947',
  '1563379926898-05f4575a45d8',
  '1551024601-bec78aea704b',
  '1563805042-7684c019e1cb',
  '1546069901-ba9599a7e63c',
  '1606787366850-de6330128bfc',
  '1493770348161-369560ae357d',
  '1586190848861-99aa7591cafd',
  '1569718212165-3a827fbb4c88',
  '1603133872878-684f208fb84b',
  '1432139555190-58524dae6a55',
  '1511690743698-d9d85f2fbf38',
  '1506354666786-959d406b4287',
] as const

const GALLERY_FALLBACK =
  'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=500&h=500&q=80'

export type GalleryCategory = {
  id: string
  name: string
}

export const galleryCategories: GalleryCategory[] = [
  { id: 'gcat-kitchen', name: 'Kitchen' },
  { id: 'gcat-plating', name: 'Plating' },
  { id: 'gcat-ingredients', name: 'Ingredients' },
  { id: 'gcat-service', name: 'Service' },
]

export type GalleryImage = {
  id: string
  src: string
  alt: string
  categoryId: string
}

export const galleryImages: GalleryImage[] = galleryPhotoIds.map((id, i) => {
  const category = galleryCategories[i % galleryCategories.length]
  return {
    id: `gallery-${i + 1}`,
    src: `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=500&h=500&q=80`,
    alt: `Kitchen gallery image ${i + 1}`,
    categoryId: category.id,
  }
})

export const galleryFallbackSrc = GALLERY_FALLBACK

export const socialLinks = [
  { label: 'YouTube', href: 'https://youtube.com' },
  { label: 'Instagram', href: 'https://instagram.com' },
  { label: 'Email', href: `mailto:${site.email}` },
]
