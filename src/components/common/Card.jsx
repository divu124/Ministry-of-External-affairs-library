// Stat card used by CMS Overview and All Users.
// `gradient` is a Tailwind background class for the icon tile; `icon` may be an element or an emoji.
const Card = ({ title, value, subtitle, icon, gradient = "bg-blue-600" }) => {
  const isEmoji = typeof icon === "string";

  return (
    <div className="relative flex items-center gap-4 p-5 overflow-hidden bg-white border shadow-sm rounded-2xl border-slate-200 transition hover:shadow-md">
      <div
        className={`flex items-center justify-center w-12 h-12 shrink-0 rounded-xl ${gradient} ${
          isEmoji ? "text-xl" : ""
        }`}
      >
        {icon}
      </div>

      <div className="min-w-0">
        <p className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase truncate">
          {title}
        </p>
        <p className="mt-0.5 text-2xl font-bold text-slate-900 leading-tight">{value}</p>
        {subtitle && <p className="text-xs text-slate-400 truncate">{subtitle}</p>}
      </div>
    </div>
  );
};

export default Card;
