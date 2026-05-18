type Props = { children: React.ReactNode; className?: string };

export function EyebrowBadge({ children, className = "" }: Props) {
  return (
    <span
      className={`inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-cyan ${className}`}
    >
      <span className="inline-block h-1 w-1 rounded-full bg-cyan shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
      {children}
    </span>
  );
}