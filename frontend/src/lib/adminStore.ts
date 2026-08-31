import type {
  AboutContent,
  GalleryCategory,
  GalleryImage,
  KitchenMoment,
  KitchenMomentCategory,
  VideoCategory,
  VideoItem,
} from '../data/content'
import {
  defaultAboutContent,
  galleryCategories as defaultGalleryCategories,
  galleryImages as defaultGallery,
  kitchenMomentCategories as defaultMomentCategories,
  kitchenMoments as defaultMoments,
  liveStream as defaultLive,
  videoCategories as defaultCategories,
  videos as defaultVideos,
} from '../data/content'

const LIVE_KEY = 'jae_live_stream'
const VIDEOS_KEY = 'jae_videos'
const CATEGORIES_KEY = 'jae_video_categories'
const GALLERY_KEY = 'jae_gallery'
const GALLERY_CATEGORIES_KEY = 'jae_gallery_categories'
const MOMENTS_KEY = 'jae_kitchen_moments'
const MOMENT_CATEGORIES_KEY = 'jae_kitchen_moment_categories'
const ABOUT_KEY = 'jae_about_content'
const CONTACTS_KEY = 'jae_contact_submissions'

export type LiveStreamData = {
  isLive: boolean
  title: string
  youtubeId: string
  note: string
}

export function parseYoutubeId(input: string): string {
  const trimmed = input.trim()
  if (!trimmed) return ''
  if (/^[\w-]{11}$/.test(trimmed)) return trimmed

  try {
    const url = new URL(trimmed)
    if (url.hostname.includes('youtu.be')) {
      return url.pathname.replace(/^\//, '').slice(0, 11)
    }
    const v = url.searchParams.get('v')
    if (v) return v
    const embed = url.pathname.match(/\/embed\/([\w-]{11})/)
    if (embed) return embed[1]
  } catch {
    /* plain id fallback */
  }

  const match = trimmed.match(/[\w-]{11}/)
  return match?.[0] ?? trimmed
}

export function loadLiveStream(): LiveStreamData {
  try {
    const raw = localStorage.getItem(LIVE_KEY)
    if (raw) return JSON.parse(raw) as LiveStreamData
  } catch {
    /* fall through */
  }
  return { ...defaultLive }
}

export function saveLiveStream(data: LiveStreamData) {
  localStorage.setItem(LIVE_KEY, JSON.stringify(data))
}

export function loadVideoCategories(): VideoCategory[] {
  try {
    const raw = localStorage.getItem(CATEGORIES_KEY)
    if (raw) return JSON.parse(raw) as VideoCategory[]
  } catch {
    /* fall through */
  }
  return [...defaultCategories]
}

export function saveVideoCategories(items: VideoCategory[]) {
  localStorage.setItem(CATEGORIES_KEY, JSON.stringify(items))
}

function normalizeVideo(item: VideoItem, categories: VideoCategory[]): VideoItem {
  if (item.categoryId && categories.some((c) => c.id === item.categoryId)) {
    const cat = categories.find((c) => c.id === item.categoryId)!
    return { ...item, tag: cat.name, categoryId: cat.id }
  }

  const byTag = categories.find(
    (c) => c.name.toLowerCase() === (item.tag || '').toLowerCase(),
  )
  if (byTag) {
    return { ...item, categoryId: byTag.id, tag: byTag.name }
  }

  const fallback = categories[0]
  return {
    ...item,
    categoryId: fallback?.id ?? '',
    tag: fallback?.name ?? item.tag ?? 'Featured',
  }
}

export function loadVideos(): VideoItem[] {
  const categories = loadVideoCategories()
  try {
    const raw = localStorage.getItem(VIDEOS_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as VideoItem[]
      return parsed.map((item) => normalizeVideo(item, categories))
    }
  } catch {
    /* fall through */
  }
  return defaultVideos.map((item) => normalizeVideo(item, categories))
}

export function saveVideos(items: VideoItem[]) {
  localStorage.setItem(VIDEOS_KEY, JSON.stringify(items))
}

export function loadGalleryCategories(): GalleryCategory[] {
  try {
    const raw = localStorage.getItem(GALLERY_CATEGORIES_KEY)
    if (raw) return JSON.parse(raw) as GalleryCategory[]
  } catch {
    /* fall through */
  }
  return [...defaultGalleryCategories]
}

export function saveGalleryCategories(items: GalleryCategory[]) {
  localStorage.setItem(GALLERY_CATEGORIES_KEY, JSON.stringify(items))
}

function normalizeGalleryImage(item: GalleryImage, categories: GalleryCategory[]): GalleryImage {
  if (item.categoryId && categories.some((c) => c.id === item.categoryId)) {
    return item
  }
  const fallback = categories[0]
  return {
    ...item,
    categoryId: fallback?.id ?? '',
  }
}

export function loadGallery(): GalleryImage[] {
  const categories = loadGalleryCategories()
  try {
    const raw = localStorage.getItem(GALLERY_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as GalleryImage[]
      return parsed.map((item) => normalizeGalleryImage(item, categories))
    }
  } catch {
    /* fall through */
  }
  return defaultGallery.map((item) => normalizeGalleryImage(item, categories))
}

export function saveGallery(items: GalleryImage[]) {
  localStorage.setItem(GALLERY_KEY, JSON.stringify(items))
}

export function loadMomentCategories(): KitchenMomentCategory[] {
  try {
    const raw = localStorage.getItem(MOMENT_CATEGORIES_KEY)
    if (raw) return JSON.parse(raw) as KitchenMomentCategory[]
  } catch {
    /* fall through */
  }
  return [...defaultMomentCategories]
}

export function saveMomentCategories(items: KitchenMomentCategory[]) {
  localStorage.setItem(MOMENT_CATEGORIES_KEY, JSON.stringify(items))
}

function normalizeMoment(
  item: KitchenMoment,
  categories: KitchenMomentCategory[],
): KitchenMoment {
  if (item.categoryId && categories.some((c) => c.id === item.categoryId)) {
    const cat = categories.find((c) => c.id === item.categoryId)!
    return { ...item, tag: cat.name, categoryId: cat.id }
  }

  const byTag = categories.find(
    (c) => c.name.toLowerCase() === (item.tag || '').toLowerCase(),
  )
  if (byTag) {
    return { ...item, categoryId: byTag.id, tag: byTag.name }
  }

  const fallback = categories[0]
  return {
    ...item,
    categoryId: fallback?.id ?? '',
    tag: fallback?.name ?? item.tag ?? 'Kitchen',
  }
}

export function loadKitchenMoments(): KitchenMoment[] {
  const categories = loadMomentCategories()
  try {
    const raw = localStorage.getItem(MOMENTS_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as KitchenMoment[]
      return parsed.map((item) => normalizeMoment(item, categories))
    }
  } catch {
    /* fall through */
  }
  return defaultMoments.map((item) => normalizeMoment(item, categories))
}

export function saveKitchenMoments(items: KitchenMoment[]) {
  localStorage.setItem(MOMENTS_KEY, JSON.stringify(items))
}

export function loadAboutContent(): AboutContent {
  try {
    const raw = localStorage.getItem(ABOUT_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as AboutContent
      return {
        ...defaultAboutContent,
        ...parsed,
        highlights:
          parsed.highlights?.length > 0 ? parsed.highlights : defaultAboutContent.highlights,
      }
    }
  } catch {
    /* fall through */
  }
  return { ...defaultAboutContent, highlights: [...defaultAboutContent.highlights] }
}

export function saveAboutContent(data: AboutContent) {
  localStorage.setItem(ABOUT_KEY, JSON.stringify(data))
}

export type ContactSubmission = {
  id: string
  name: string
  email: string
  message: string
  createdAt: string
  read: boolean
}

export function loadContactSubmissions(): ContactSubmission[] {
  try {
    const raw = localStorage.getItem(CONTACTS_KEY)
    if (raw) return JSON.parse(raw) as ContactSubmission[]
  } catch {
    /* fall through */
  }
  return []
}

export function saveContactSubmissions(items: ContactSubmission[]) {
  localStorage.setItem(CONTACTS_KEY, JSON.stringify(items))
}
