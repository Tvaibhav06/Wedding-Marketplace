interface EmptyStateProps {
  onClear: () => void;
}

export function EmptyState({ onClear }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center py-20 px-6 text-center">
      <svg
        width="96"
        height="96"
        viewBox="0 0 96 96"
        fill="none"
        className="mb-6"
      >
        <circle cx="40" cy="40" r="28" stroke="#C4C4C4" strokeWidth="4" fill="none" />
        <line x1="60" y1="60" x2="84" y2="84" stroke="#C4C4C4" strokeWidth="4" strokeLinecap="round" />
        <circle cx="40" cy="40" r="16" stroke="#E8E4DF" strokeWidth="2" fill="none" />
      </svg>

      <h3 className="font-heading text-[26px] font-medium text-neutral-dark mb-3">
        No vendors found
      </h3>

      <p className="font-body text-base text-neutral-muted mb-7 max-w-[320px]">
        Try adjusting your filters to see more results.
      </p>

      <button
        onClick={onClear}
        className="font-body text-sm font-medium text-brand bg-transparent border-[1.5px] border-brand rounded-lg px-6 py-2.5 cursor-pointer hover:bg-brand-light transition-colors"
      >
        Clear all filters
      </button>
    </div>
  );
}
