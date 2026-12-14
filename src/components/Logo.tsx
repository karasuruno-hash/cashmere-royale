import { site } from "@/config/site";

/** The original Cashmere Royale logo, displayed unchanged. */
export function Logo({ className }: { className?: string }) {
  const { logo, fullName } = site.brand;
  return (
    <img
      className={className}
      src={logo.full}
      width={logo.width}
      height={logo.height}
      alt={fullName}
      decoding="async"
    />
  );
}
