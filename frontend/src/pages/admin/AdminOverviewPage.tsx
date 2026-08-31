import { Link } from 'react-router-dom'
import { useSiteContent } from '../../context/ContentContext'

export function AdminOverviewPage() {
  const { liveStream, videos, galleryImages, kitchenMoments } = useSiteContent()

  return (
    <div>
      <div className="ap-stats">
        <div className="ap-card ap-stat">
          <label>Live status</label>
          <strong>
            <span className={liveStream.isLive ? 'ap-badge ap-badge-live' : 'ap-badge ap-badge-off'}>
              {liveStream.isLive ? 'ON AIR' : 'OFFLINE'}
            </span>
          </strong>
          <p>{liveStream.title || 'No title set'}</p>
          <Link to="/admin/live">Manage live stream →</Link>
        </div>

        <div className="ap-card ap-stat">
          <label>Total videos</label>
          <strong>{videos.length}</strong>
          <p>Shown in Featured videos section</p>
          <Link to="/admin/videos">Manage videos →</Link>
        </div>

        <div className="ap-card ap-stat">
          <label>Gallery images</label>
          <strong>{galleryImages.length}</strong>
          <p>Shown in the landing gallery</p>
          <Link to="/admin/gallery">Manage gallery →</Link>
        </div>

        <div className="ap-card ap-stat">
          <label>Kitchen moments</label>
          <strong>{kitchenMoments.length}</strong>
          <p>Shown under the live player</p>
          <Link to="/admin/moments">Manage moments →</Link>
        </div>
      </div>
    </div>
  )
}
