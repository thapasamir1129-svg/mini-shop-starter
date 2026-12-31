import { useState } from 'react'
import type { Photo } from '../products'

export function ProductPhoto({ photo }: { photo?: Photo }) {
  const [failedSrc, setFailedSrc] = useState<string>()

  if (!photo || photo.src === failedSrc) {
    return (
      <div className="grid aspect-4/3 place-items-center bg-muted text-muted-foreground">
        Photo not available
      </div>
    )
  }

  return (
    <img
      src={photo.src}
      alt={photo.alt}
      width={800}
      height={600}
      onError={() => setFailedSrc(photo.src)}
      className="aspect-4/3 w-full bg-muted object-cover"
    />
  )
}
