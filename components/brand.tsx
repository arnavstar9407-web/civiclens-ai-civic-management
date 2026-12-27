import Link from "next/link";
export function Brand({ compact = false }: { compact?: boolean }) {
  return <Link href="/" className="brand" aria-label="CivicLens home">
    <span className="brand-mark" aria-hidden="true"><svg viewBox="0 0 40 40" fill="none">
      <path d="M8 15V9h6M26 9h6v6M32 25v6h-6M14 31H8v-6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M20 12c-4.4 0-7.5 3.2-7.5 7.2 0 5.1 7.5 10 7.5 10s7.5-4.9 7.5-10c0-4-3.1-7.2-7.5-7.2Z" fill="currentColor"/>
      <circle cx="20" cy="19" r="2.8" fill="#1659d9"/>
    </svg></span>
    {!compact && <span>Civic<span className="brand-lens">Lens</span></span>}
  </Link>;
}
