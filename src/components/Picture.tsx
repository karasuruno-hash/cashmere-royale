type Props = {
  name: string; // base file name in /public/images, without width suffix
  widths: number[];
  width: number;
  height: number;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
};

/** Responsive WebP image with explicit dimensions (no layout shift). */
export function Picture({ name, widths, width, height, alt, sizes, priority, className }: Props) {
  const srcSet = widths.map((w) => `/images/${name}-${w}.webp ${w}w`).join(", ");
  const largest = widths[widths.length - 1];
  return (
    <img
      className={className}
      src={`/images/${name}-${largest}.webp`}
      srcSet={srcSet}
      sizes={sizes}
      width={width}
      height={height}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
    />
  );
}
