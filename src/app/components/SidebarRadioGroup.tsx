interface RadioOption {
  label: string;
  value: string;
}

export function SidebarRadioGroup({
  title,
  options,
  value,
  onChange,
}: {
  title: string;
  options: string[] | RadioOption[];
  value: string;
  onChange: (v: string) => void;
}) {
  const normalized: RadioOption[] =
    typeof options[0] === "string"
      ? (options as string[]).map((o) => ({ label: o as string, value: o as string }))
      : (options as RadioOption[]);

  return (
    <div className="mb-7">
      <p className="font-body text-[11px] font-medium text-neutral-muted uppercase tracking-wider mb-3">
        {title}
      </p>
      <div className="flex flex-col gap-2.5">
        {normalized.map((opt) => (
          <label
            key={opt.value}
            className={`flex items-center gap-2 font-body text-sm cursor-pointer transition-colors ${
              value === opt.value ? "text-brand" : "text-neutral-mid"
            }`}
          >
            <input
              type="radio"
              name={title}
              checked={value === opt.value}
              onChange={() => onChange(opt.value)}
              className="accent-brand"
            />
            {opt.label}
          </label>
        ))}
      </div>
    </div>
  );
}
