import { useEffect, useState } from 'react';
import { PlaceholderMedia } from './PlaceholderMedia';

interface RemoteImageProps {
  src?: string;
  alt?: string;
  label: string;
  className?: string;
}

export function RemoteImage({ src, alt, label, className = '' }: RemoteImageProps) {
  const [failedUrl, setFailedUrl] = useState('');

  useEffect(() => {
    setFailedUrl('');
  }, [src]);

  if (!src || failedUrl === src) {
    return <PlaceholderMedia label={label} alt={alt} className={className} />;
  }

  return (
    <div className={'remote-image ' + className}>
      <img
        src={src}
        alt={alt || label}
        loading="lazy"
        onError={() => setFailedUrl(src)}
      />
    </div>
  );
}
