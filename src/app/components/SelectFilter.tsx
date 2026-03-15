import { ChevronDown } from "lucide-react";

interface SelectFilterProps {
  label: string;
  value: string;
  options: { label: string; value: string }[] | string[];
  onChange: (value: string) => void;
  width?: number;
}

export function SelectFilter({
  label,
  value,
  options,
  onChange,
  width = 180,
}: SelectFilterProps) {
  const normalizedOptions =
    typeof options[0] === "string"
      ? (options as string[]).map((o) => ({ label: o, value: o }))
      : (options as { label: string; value: string }[]);

  return (
    <div className="flex flex-col gap-1">
      <label className="font-body text-[11px] font-medium text-neutral-muted uppercase tracking-wider">
        {label}
      </label>
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          style={{ width }}
          className="h-[42px] border-[1.5px] border-warm-border-light rounded-lg pl-3 pr-9 font-body text-sm text-neutral-dark bg-white cursor-pointer appearance-none outline-none focus:border-brand transition-colors"
        >
          {normalizedOptions.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <ChevronDown
          size={14}
          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-muted pointer-events-none"
        />
      </div>
    </div>
  );
}
