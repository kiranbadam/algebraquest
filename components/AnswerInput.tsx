"use client";

interface AnswerInputProps {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  onSubmit?: () => void;
}

export default function AnswerInput({ value, onChange, disabled = false, onSubmit }: AnswerInputProps) {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && onSubmit) {
      onSubmit();
    }
  };

  return (
    <div className="flex items-center gap-3">
      <span
        className="font-[family-name:var(--font-heading)] text-xl font-semibold text-cyan select-none"
        aria-hidden="true"
      >
        x =
      </span>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        disabled={disabled}
        placeholder="your answer"
        aria-label="Your answer"
        className={`
          w-40 rounded-xl border bg-navy px-4 py-3
          font-[family-name:var(--font-body)] text-lg text-white placeholder-gray-600
          outline-none transition-all duration-200
          ${disabled
            ? "cursor-not-allowed border-white/10 opacity-60"
            : "border-white/20 focus:border-cyan focus:shadow-[0_0_0_2px_rgba(0,210,255,0.15)]"
          }
        `}
      />
    </div>
  );
}
