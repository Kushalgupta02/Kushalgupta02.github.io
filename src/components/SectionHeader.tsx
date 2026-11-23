interface SectionHeaderProps {
  badge?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export default function SectionHeader({
  badge,
  title,
  description,
  align = "left",
}: SectionHeaderProps) {
  return (
    <div className={`space-y-3 ${align === "center" ? "text-center mx-auto" : ""} max-w-3xl`}>
      {badge && (
        <div
          className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium tracking-wide border border-cyan-500/20 bg-cyan-500/5 text-cyan-400 ${
            align === "center" ? "mx-auto" : ""
          }`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
          {badge}
        </div>
      )}
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
        {title}
      </h2>
      {description && (
        <p className="text-sm sm:text-base text-neutral-400 leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
