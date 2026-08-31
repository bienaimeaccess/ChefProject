import { useState, type FormEvent } from 'react'
import { useSiteContent } from '../../context/ContentContext'
import type { AboutContent } from '../../data/content'

export function AdminAboutPage() {
  const { aboutContent, updateAboutContent } = useSiteContent()
  const [form, setForm] = useState<AboutContent>(aboutContent)
  const [saved, setSaved] = useState(false)

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    updateAboutContent({
      ...form,
      eyebrow: form.eyebrow.trim() || 'About',
      title: form.title.trim() || 'About',
      intro: form.intro.trim(),
      storyTitle: form.storyTitle.trim() || 'Our story',
      storyBody: form.storyBody.trim(),
      ctaTitle: form.ctaTitle.trim(),
      ctaBody: form.ctaBody.trim(),
      highlights: form.highlights.map((h) => ({
        ...h,
        title: h.title.trim() || 'Highlight',
        description: h.description.trim(),
      })),
    })
    setSaved(true)
    window.setTimeout(() => setSaved(false), 2200)
  }

  const updateHighlight = (id: string, patch: Partial<{ title: string; description: string }>) => {
    setForm((prev) => ({
      ...prev,
      highlights: prev.highlights.map((h) => (h.id === id ? { ...h, ...patch } : h)),
    }))
  }

  return (
    <div>
      <form className="ap-form ap-form-full" onSubmit={onSubmit}>
        <div className="ap-card ap-card-pad space-y-4">
          <div className="ap-grid-2">
            <div className="ap-field">
              <label htmlFor="about-eyebrow">Eyebrow</label>
              <input
                id="about-eyebrow"
                value={form.eyebrow}
                onChange={(e) => setForm((f) => ({ ...f, eyebrow: e.target.value }))}
              />
            </div>
            <div className="ap-field">
              <label htmlFor="about-title">Title</label>
              <input
                id="about-title"
                value={form.title}
                onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                required
              />
            </div>
          </div>

          <div className="ap-field">
            <label htmlFor="about-intro">Intro</label>
            <textarea
              id="about-intro"
              rows={3}
              value={form.intro}
              onChange={(e) => setForm((f) => ({ ...f, intro: e.target.value }))}
            />
          </div>

          <div className="ap-field">
            <label htmlFor="about-story-title">Story title</label>
            <input
              id="about-story-title"
              value={form.storyTitle}
              onChange={(e) => setForm((f) => ({ ...f, storyTitle: e.target.value }))}
            />
          </div>

          <div className="ap-field">
            <label htmlFor="about-story-body">Story body</label>
            <textarea
              id="about-story-body"
              rows={4}
              value={form.storyBody}
              onChange={(e) => setForm((f) => ({ ...f, storyBody: e.target.value }))}
            />
          </div>
        </div>

        <div className="ap-card ap-card-pad mt-4 space-y-4">
          <p className="text-[0.78rem] font-bold uppercase tracking-[0.12em] text-[var(--muted)]">
            Highlights
          </p>
          {form.highlights.map((item, index) => (
            <div key={item.id} className="space-y-3 border-t border-white/10 pt-4 first:border-t-0 first:pt-0">
              <p className="text-[0.75rem] font-semibold text-[var(--muted)]">Card {index + 1}</p>
              <div className="ap-field">
                <label htmlFor={`h-title-${item.id}`}>Title</label>
                <input
                  id={`h-title-${item.id}`}
                  value={item.title}
                  onChange={(e) => updateHighlight(item.id, { title: e.target.value })}
                />
              </div>
              <div className="ap-field">
                <label htmlFor={`h-desc-${item.id}`}>Description</label>
                <textarea
                  id={`h-desc-${item.id}`}
                  rows={2}
                  value={item.description}
                  onChange={(e) => updateHighlight(item.id, { description: e.target.value })}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="ap-card ap-card-pad mt-4 space-y-4">
          <div className="ap-field">
            <label htmlFor="about-cta-title">CTA title</label>
            <input
              id="about-cta-title"
              value={form.ctaTitle}
              onChange={(e) => setForm((f) => ({ ...f, ctaTitle: e.target.value }))}
            />
          </div>
          <div className="ap-field">
            <label htmlFor="about-cta-body">CTA body</label>
            <textarea
              id="about-cta-body"
              rows={2}
              value={form.ctaBody}
              onChange={(e) => setForm((f) => ({ ...f, ctaBody: e.target.value }))}
            />
          </div>
        </div>

        <div className="ap-form-actions ap-form-actions-end mt-4">
          {saved ? <span className="ap-toast">Saved successfully</span> : null}
          <button type="submit" className="ap-btn ap-btn-primary">
            Save about page
          </button>
        </div>
      </form>
    </div>
  )
}
