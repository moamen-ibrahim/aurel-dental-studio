import { useState } from 'react';
import { photos, remoteUrl } from '../data/photos.js';

const localBase = `${import.meta.env.BASE_URL}images/`;

// Local file first, then the documented remote Unsplash fallback, then a calm sage block.
export default function Photo({ name, eager = false, className = '' }) {
  const photo = photos[name];
  const [stage, setStage] = useState('local');
  if (!photo) return null;

  if (stage === 'failed') {
    return <div className={`photo photo--fallback ${className}`} role="img" aria-label={photo.alt} />;
  }

  return (
    <img
      className={`photo ${className}`}
      src={stage === 'local' ? `${localBase}${photo.file}` : remoteUrl(photo)}
      alt={photo.alt}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
      style={{ objectPosition: photo.position }}
      onError={() => setStage((s) => (s === 'local' ? 'remote' : 'failed'))}
    />
  );
}
