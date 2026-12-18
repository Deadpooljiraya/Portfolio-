export function FlagWave({
  text,
  className,
  startIndex = 0,
}: {
  text: string;
  className?: string;
  startIndex?: number;
}) {
  return (
    <span className={className} aria-label={text}>
      {Array.from(text).map((ch, i) => (
        <span
          key={i}
          aria-hidden
          className="flag-ch"
          style={{ animationDelay: `${(startIndex + i) * 0.09}s` }}
        >
          {ch}
        </span>
      ))}
    </span>
  );
}

export default FlagWave;