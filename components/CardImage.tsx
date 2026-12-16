import { assetUrl } from '@/lib/utils';

interface CardImageProps {
  src?: string | null;
  alt: string;
  className?: string;
}

/** Optional diagram attached to a card term or definition. */
export default function CardImage({ src, alt, className }: CardImageProps) {
  if (!src) return null;
  return (
    <span className={`card-image${className ? ` ${className}` : ''}`}>
      <img src={assetUrl(src)} alt={alt} />
    </span>
  );
}
