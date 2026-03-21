interface ProgressBarProps {
  value: number;
  className?: string;
}

export default function ProgressBar({ value, className = "" }: ProgressBarProps) {
  return (
    <div className={`bg-white/[0.06] rounded-full h-1.5 ${className}`}>
      <div
        className="bg-gradient-to-r from-cyan to-gold rounded-full h-1.5 transition-all duration-500"
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  );
}
