import { site } from "@/config/site";

/** "WCF registered" line. Hidden when registration.wcf is false. */
export function Registration({ label, className }: { label: string; className?: string }) {
  const { wcf, club, number } = site.registration;
  if (!wcf) return null;
  const extra = [club, number ? `Reg.-Nr. ${number}` : ""].filter(Boolean).join(" · ");
  return (
    <p className={`registration ${className ?? ""}`}>
      <span className="registration__label">{label}</span>
      <span className="registration__club">World Cat Federation (WCF)</span>
      {extra && <span className="registration__extra">{extra}</span>}
    </p>
  );
}
