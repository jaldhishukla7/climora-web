interface ProKitchenImageProps {
  src: string
  alt: string
  className?: string
  priority?: boolean
}

export function ProKitchenImage({
  src,
  alt,
  className = "w-full h-full object-contain",
  priority = false,
}: ProKitchenImageProps) {
  const webpSrc = src.replace(/\.(jpeg|jpg)$/i, ".webp")

  return (
    <picture className="w-full h-full block min-h-0">
      <source srcSet={webpSrc} type="image/webp" />
      <img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        className={className}
      />
    </picture>
  )
}
