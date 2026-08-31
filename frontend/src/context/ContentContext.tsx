import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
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
  loadAboutContent,
  loadContactSubmissions,
  loadGallery,
  loadGalleryCategories,
  loadKitchenMoments,
  loadLiveStream,
  loadMomentCategories,
  loadVideoCategories,
  loadVideos,
  saveAboutContent,
  saveContactSubmissions,
  saveGallery,
  saveGalleryCategories,
  saveKitchenMoments,
  saveLiveStream,
  saveMomentCategories,
  saveVideoCategories,
  saveVideos,
  type ContactSubmission,
  type LiveStreamData,
} from '../lib/adminStore'

type ContentContextValue = {
  liveStream: LiveStreamData
  videos: VideoItem[]
  videoCategories: VideoCategory[]
  galleryImages: GalleryImage[]
  galleryCategories: GalleryCategory[]
  kitchenMoments: KitchenMoment[]
  momentCategories: KitchenMomentCategory[]
  aboutContent: AboutContent
  contactSubmissions: ContactSubmission[]
  updateLiveStream: (data: LiveStreamData) => void
  updateAboutContent: (data: AboutContent) => void
  addContactSubmission: (item: Omit<ContactSubmission, 'id' | 'createdAt' | 'read'>) => void
  markContactRead: (id: string) => void
  removeContactSubmission: (id: string) => void
  setVideos: (items: VideoItem[]) => void
  addVideo: (item: Omit<VideoItem, 'id'> & { id?: string }) => void
  updateVideo: (id: string, patch: Partial<VideoItem>) => void
  removeVideo: (id: string) => void
  addVideoCategory: (item: Omit<VideoCategory, 'id'> & { id?: string }) => void
  updateVideoCategory: (id: string, patch: Partial<VideoCategory>) => void
  removeVideoCategory: (id: string) => boolean
  setGalleryImages: (items: GalleryImage[]) => void
  addGalleryImage: (item: Omit<GalleryImage, 'id'> & { id?: string }) => void
  updateGalleryImage: (id: string, patch: Partial<GalleryImage>) => void
  removeGalleryImage: (id: string) => void
  addGalleryCategory: (item: Omit<GalleryCategory, 'id'> & { id?: string }) => void
  updateGalleryCategory: (id: string, patch: Partial<GalleryCategory>) => void
  removeGalleryCategory: (id: string) => boolean
  setKitchenMoments: (items: KitchenMoment[]) => void
  addKitchenMoment: (item: Omit<KitchenMoment, 'id'> & { id?: string }) => void
  updateKitchenMoment: (id: string, patch: Partial<KitchenMoment>) => void
  removeKitchenMoment: (id: string) => void
  addMomentCategory: (item: Omit<KitchenMomentCategory, 'id'> & { id?: string }) => void
  updateMomentCategory: (id: string, patch: Partial<KitchenMomentCategory>) => void
  removeMomentCategory: (id: string) => boolean
}

const ContentContext = createContext<ContentContextValue | null>(null)

export function ContentProvider({ children }: { children: ReactNode }) {
  const [liveStream, setLiveStreamState] = useState<LiveStreamData>(() => loadLiveStream())
  const [aboutContent, setAboutContentState] = useState<AboutContent>(() => loadAboutContent())
  const [contactSubmissions, setContactSubmissions] = useState<ContactSubmission[]>(() =>
    loadContactSubmissions(),
  )
  const [videoCategories, setCategoriesState] = useState<VideoCategory[]>(() =>
    loadVideoCategories(),
  )
  const [videos, setVideosState] = useState<VideoItem[]>(() => loadVideos())
  const [galleryCategories, setGalleryCategoriesState] = useState<GalleryCategory[]>(() =>
    loadGalleryCategories(),
  )
  const [galleryImages, setGalleryState] = useState<GalleryImage[]>(() => loadGallery())
  const [momentCategories, setMomentCategoriesState] = useState<KitchenMomentCategory[]>(() =>
    loadMomentCategories(),
  )
  const [kitchenMoments, setMomentsState] = useState<KitchenMoment[]>(() => loadKitchenMoments())

  const updateLiveStream = useCallback((data: LiveStreamData) => {
    setLiveStreamState(data)
    saveLiveStream(data)
  }, [])

  const updateAboutContent = useCallback((data: AboutContent) => {
    setAboutContentState(data)
    saveAboutContent(data)
  }, [])

  const addContactSubmission = useCallback(
    (item: Omit<ContactSubmission, 'id' | 'createdAt' | 'read'>) => {
      setContactSubmissions((prev) => {
        const next = [
          {
            ...item,
            id: `c-${Date.now()}`,
            createdAt: new Date().toISOString(),
            read: false,
          },
          ...prev,
        ]
        saveContactSubmissions(next)
        return next
      })
    },
    [],
  )

  const markContactRead = useCallback((id: string) => {
    setContactSubmissions((prev) => {
      const next = prev.map((item) => (item.id === id ? { ...item, read: true } : item))
      saveContactSubmissions(next)
      return next
    })
  }, [])

  const removeContactSubmission = useCallback((id: string) => {
    setContactSubmissions((prev) => {
      const next = prev.filter((item) => item.id !== id)
      saveContactSubmissions(next)
      return next
    })
  }, [])

  const setVideos = useCallback((items: VideoItem[]) => {
    setVideosState(items)
    saveVideos(items)
  }, [])

  const addVideo = useCallback((item: Omit<VideoItem, 'id'> & { id?: string }) => {
    setVideosState((prev) => {
      const next = [
        {
          ...item,
          id: item.id ?? `v-${Date.now()}`,
        },
        ...prev,
      ]
      saveVideos(next)
      return next
    })
  }, [])

  const updateVideo = useCallback((id: string, patch: Partial<VideoItem>) => {
    setVideosState((prev) => {
      const next = prev.map((v) => (v.id === id ? { ...v, ...patch } : v))
      saveVideos(next)
      return next
    })
  }, [])

  const removeVideo = useCallback((id: string) => {
    setVideosState((prev) => {
      const next = prev.filter((v) => v.id !== id)
      saveVideos(next)
      return next
    })
  }, [])

  const addVideoCategory = useCallback((item: Omit<VideoCategory, 'id'> & { id?: string }) => {
    setCategoriesState((prev) => {
      const next = [
        ...prev,
        {
          ...item,
          id: item.id ?? `cat-${Date.now()}`,
        },
      ]
      saveVideoCategories(next)
      return next
    })
  }, [])

  const updateVideoCategory = useCallback((id: string, patch: Partial<VideoCategory>) => {
    setCategoriesState((prev) => {
      const next = prev.map((c) => (c.id === id ? { ...c, ...patch } : c))
      saveVideoCategories(next)
      return next
    })

    if (patch.name) {
      setVideosState((prev) => {
        const next = prev.map((v) =>
          v.categoryId === id ? { ...v, tag: patch.name as string } : v,
        )
        saveVideos(next)
        return next
      })
    }
  }, [])

  const removeVideoCategory = useCallback((id: string) => {
    let removed = false
    setCategoriesState((prev) => {
      if (prev.length <= 1) return prev
      const next = prev.filter((c) => c.id !== id)
      if (next.length === prev.length) return prev
      removed = true
      saveVideoCategories(next)

      const fallback = next[0]
      setVideosState((videosPrev) => {
        const migrated = videosPrev.map((v) =>
          v.categoryId === id
            ? { ...v, categoryId: fallback.id, tag: fallback.name }
            : v,
        )
        saveVideos(migrated)
        return migrated
      })

      return next
    })
    return removed
  }, [])

  const setGalleryImages = useCallback((items: GalleryImage[]) => {
    setGalleryState(items)
    saveGallery(items)
  }, [])

  const addGalleryImage = useCallback((item: Omit<GalleryImage, 'id'> & { id?: string }) => {
    setGalleryState((prev) => {
      const next = [
        {
          ...item,
          id: item.id ?? `g-${Date.now()}`,
        },
        ...prev,
      ]
      saveGallery(next)
      return next
    })
  }, [])

  const updateGalleryImage = useCallback((id: string, patch: Partial<GalleryImage>) => {
    setGalleryState((prev) => {
      const next = prev.map((img) => (img.id === id ? { ...img, ...patch } : img))
      saveGallery(next)
      return next
    })
  }, [])

  const removeGalleryImage = useCallback((id: string) => {
    setGalleryState((prev) => {
      const next = prev.filter((img) => img.id !== id)
      saveGallery(next)
      return next
    })
  }, [])

  const addGalleryCategory = useCallback((item: Omit<GalleryCategory, 'id'> & { id?: string }) => {
    setGalleryCategoriesState((prev) => {
      const next = [
        ...prev,
        {
          ...item,
          id: item.id ?? `gcat-${Date.now()}`,
        },
      ]
      saveGalleryCategories(next)
      return next
    })
  }, [])

  const updateGalleryCategory = useCallback((id: string, patch: Partial<GalleryCategory>) => {
    setGalleryCategoriesState((prev) => {
      const next = prev.map((c) => (c.id === id ? { ...c, ...patch } : c))
      saveGalleryCategories(next)
      return next
    })
  }, [])

  const removeGalleryCategory = useCallback((id: string) => {
    let removed = false
    setGalleryCategoriesState((prev) => {
      if (prev.length <= 1) return prev
      const next = prev.filter((c) => c.id !== id)
      if (next.length === prev.length) return prev
      removed = true
      saveGalleryCategories(next)

      const fallback = next[0]
      setGalleryState((imagesPrev) => {
        const migrated = imagesPrev.map((img) =>
          img.categoryId === id ? { ...img, categoryId: fallback.id } : img,
        )
        saveGallery(migrated)
        return migrated
      })

      return next
    })
    return removed
  }, [])

  const setKitchenMoments = useCallback((items: KitchenMoment[]) => {
    setMomentsState(items)
    saveKitchenMoments(items)
  }, [])

  const addKitchenMoment = useCallback((item: Omit<KitchenMoment, 'id'> & { id?: string }) => {
    setMomentsState((prev) => {
      const next = [
        {
          ...item,
          id: item.id ?? `m-${Date.now()}`,
        },
        ...prev,
      ]
      saveKitchenMoments(next)
      return next
    })
  }, [])

  const updateKitchenMoment = useCallback((id: string, patch: Partial<KitchenMoment>) => {
    setMomentsState((prev) => {
      const next = prev.map((m) => (m.id === id ? { ...m, ...patch } : m))
      saveKitchenMoments(next)
      return next
    })
  }, [])

  const removeKitchenMoment = useCallback((id: string) => {
    setMomentsState((prev) => {
      const next = prev.filter((m) => m.id !== id)
      saveKitchenMoments(next)
      return next
    })
  }, [])

  const addMomentCategory = useCallback(
    (item: Omit<KitchenMomentCategory, 'id'> & { id?: string }) => {
      setMomentCategoriesState((prev) => {
        const next = [
          ...prev,
          {
            ...item,
            id: item.id ?? `mcat-${Date.now()}`,
          },
        ]
        saveMomentCategories(next)
        return next
      })
    },
    [],
  )

  const updateMomentCategory = useCallback((id: string, patch: Partial<KitchenMomentCategory>) => {
    setMomentCategoriesState((prev) => {
      const next = prev.map((c) => (c.id === id ? { ...c, ...patch } : c))
      saveMomentCategories(next)
      return next
    })

    if (patch.name) {
      setMomentsState((prev) => {
        const next = prev.map((m) =>
          m.categoryId === id ? { ...m, tag: patch.name as string } : m,
        )
        saveKitchenMoments(next)
        return next
      })
    }
  }, [])

  const removeMomentCategory = useCallback((id: string) => {
    let removed = false
    setMomentCategoriesState((prev) => {
      if (prev.length <= 1) return prev
      const next = prev.filter((c) => c.id !== id)
      if (next.length === prev.length) return prev
      removed = true
      saveMomentCategories(next)

      const fallback = next[0]
      setMomentsState((momentsPrev) => {
        const migrated = momentsPrev.map((m) =>
          m.categoryId === id
            ? { ...m, categoryId: fallback.id, tag: fallback.name }
            : m,
        )
        saveKitchenMoments(migrated)
        return migrated
      })

      return next
    })
    return removed
  }, [])

  const value = useMemo(
    () => ({
      liveStream,
      videos,
      videoCategories,
      galleryImages,
      galleryCategories,
      kitchenMoments,
      momentCategories,
      aboutContent,
      contactSubmissions,
      updateLiveStream,
      updateAboutContent,
      addContactSubmission,
      markContactRead,
      removeContactSubmission,
      setVideos,
      addVideo,
      updateVideo,
      removeVideo,
      addVideoCategory,
      updateVideoCategory,
      removeVideoCategory,
      setGalleryImages,
      addGalleryImage,
      updateGalleryImage,
      removeGalleryImage,
      addGalleryCategory,
      updateGalleryCategory,
      removeGalleryCategory,
      setKitchenMoments,
      addKitchenMoment,
      updateKitchenMoment,
      removeKitchenMoment,
      addMomentCategory,
      updateMomentCategory,
      removeMomentCategory,
    }),
    [
      liveStream,
      videos,
      videoCategories,
      galleryImages,
      galleryCategories,
      kitchenMoments,
      momentCategories,
      aboutContent,
      contactSubmissions,
      updateLiveStream,
      updateAboutContent,
      addContactSubmission,
      markContactRead,
      removeContactSubmission,
      setVideos,
      addVideo,
      updateVideo,
      removeVideo,
      addVideoCategory,
      updateVideoCategory,
      removeVideoCategory,
      setGalleryImages,
      addGalleryImage,
      updateGalleryImage,
      removeGalleryImage,
      addGalleryCategory,
      updateGalleryCategory,
      removeGalleryCategory,
      setKitchenMoments,
      addKitchenMoment,
      updateKitchenMoment,
      removeKitchenMoment,
      addMomentCategory,
      updateMomentCategory,
      removeMomentCategory,
    ],
  )

  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>
}

export function useSiteContent() {
  const ctx = useContext(ContentContext)
  if (!ctx) throw new Error('useSiteContent must be used within ContentProvider')
  return ctx
}
