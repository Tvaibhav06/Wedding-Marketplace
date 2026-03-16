const avatarColors = ["#B5886B", "#8C6149", "#c9a08a", "#d4b09b", "#a07060"];
const avatarLetters = ["P", "R", "A", "S", "N"];

const stats = [
  { number: "500+", label: "Verified vendors" },
  { number: "10,000+", label: "Happy couples" },
  { number: "4 cities", label: "And growing" },
];

export function TrustStrip() {
  return (
    <section className="bg-white py-[72px]">
      <div className="max-w-[1200px] mx-auto px-10">
        {/* Stats */}
        <div className="flex items-stretch justify-center flex-wrap mb-12">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`flex flex-col items-center px-12 gap-2 ${
                i < stats.length - 1
                  ? "border-r border-warm-border-light"
                  : ""
              }`}
            >
              <span className="font-heading text-[40px] font-semibold text-brand leading-none">
                {stat.number}
              </span>
              <span className="font-body text-sm text-neutral-muted">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* Avatars */}
        <div className="flex flex-col items-center gap-3">
          <div className="flex items-center">
            {avatarColors.map((color, i) => (
              <div
                key={i}
                className="w-10 h-10 rounded-full border-2 border-white flex items-center justify-center text-white font-body text-[13px] font-semibold"
                style={{
                  background: color,
                  marginLeft: i === 0 ? 0 : -10,
                }}
              >
                {avatarLetters[i]}
              </div>
            ))}
          </div>
          <p className="font-body text-sm text-neutral-muted m-0">
            Join thousands of happy couples across India
          </p>
        </div>
      </div>
    </section>
  );
}
