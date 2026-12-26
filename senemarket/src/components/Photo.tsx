import { ImageOff } from 'lucide-react';
import { useState } from 'react';
import { photoUrl } from '@/lib/format';

type Props = { src?: string; alt: string; width: number; height: number; className?: string; eager?: boolean };

export function Photo({ src, alt, width, height, className = '', eager = false }: Props) {
  const [failedSrc, setFailedSrc] = useState<string>();

  if (!src || src === failedSrc) {
    return (
      <div className={`flex items-center justify-center bg-sn-sand-200 text-sn-green-800 ${className}`}>
        <ImageOff className="h-8 w-8" role="img" aria-label="Photo indisponible" />
      </div>
    );
  }
  return (
    <img
      src={photoUrl(src, width, height)}
      alt={alt}
      width={width}
      height={height}
      loading={eager ? 'eager' : 'lazy'}
      onError={() => setFailedSrc(src)}
      className={`bg-sn-sand-200 object-cover ${className}`}
    />
  );
}
