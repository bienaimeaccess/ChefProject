import { useState, type FormEvent } from 'react'
import { useSiteContent } from '../../context/ContentContext'
import { parseYoutubeId } from '../../lib/adminStore'

export function AdminLivePage() {
  const { liveStream, updateLiveStream } = useSiteContent()
  const [title, setTitle] = useState(liveStream.title)
  const [link, setLink] = useState(liveStream.youtubeId)
  const [isLive, setIsLive] = useState(liveStream.isLive)
  const [saved, setSaved] = useState(false)

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const youtubeId = parseYoutubeId(link)
    if (!youtubeId) return
    updateLiveStream({
      title: title.trim() || 'Live now',
      youtubeId,
      isLive,
      note: liveStream.note,
    })
    setLink(youtubeId)
    setSaved(true)
    window.setTimeout(() => setSaved(false), 2200)
  }

  return (
    <div>
      <div className="ap-card ap-card-pad">
        <form className="ap-form ap-form-full" onSubmit={onSubmit}>
          <label className="ap-check">
            <input
              type="checkbox"
              checked={isLive}
              onChange={(e) => setIsLive(e.target.checked)}
            />
            Show as Live now
          </label>

          <div className="ap-field">
            <label htmlFor="live-title">Title</label>
            <input
              id="live-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="ap-field">
            <label htmlFor="live-link">YouTube link or ID</label>
            <input
              id="live-link"
              value={link}
              onChange={(e) => setLink(e.target.value)}
              placeholder="https://www.youtube.com/watch?v=..."
              required
            />
          </div>

          <div className="ap-form-actions ap-form-actions-end">
            {saved ? <span className="ap-toast">Saved successfully</span> : null}
            <button type="submit" className="ap-btn ap-btn-primary">
              Save changes
            </button>
          </div>
        </form>

        {liveStream.youtubeId ? (
          <div className="ap-preview">
            <iframe
              src={`https://www.youtube.com/embed/${liveStream.youtubeId}?rel=0`}
              title={liveStream.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        ) : null}
      </div>
    </div>
  )
}
