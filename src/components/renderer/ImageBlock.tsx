import React from 'react';

interface CustomImageProps {
  src?: string;
  alt?: string;
  [key: string]: any;
}

export const CustomImage: React.FC<CustomImageProps> = ({ src, alt, ...props }) => (
  <figure className="my-6 flex flex-col items-center">
    <img
      src={src}
      alt={alt || ''}
      className="max-w-full rounded border border-[#2A2A2E] shadow-sm max-h-[500px] object-contain"
      loading="lazy"
      referrerPolicy="no-referrer"
      {...props}
    />
    {alt && (
      <figcaption className="text-center text-xs text-gray-500 mt-2 italic font-mono">
        {alt}
      </figcaption>
    )}
  </figure>
);
