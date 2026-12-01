
import { useMemo, useState } from "react";

const NewsAnnouncementTicker = ({ items = [], contrastMode = false }) => {
    const [isPaused, setIsPaused] = useState(false);

    // Duplicate records for seamless infinite scrolling
    const infiniteItems = useMemo(
        () => [...items, ...items],
        [items]
    );

    return (
        <>
            <style>{`
                .news-ticker-track {
                    animation: newsTickerScroll 35s linear infinite;
                    will-change: transform;
                }

                .news-ticker-track.paused {
                    animation-play-state: paused;
                }

                @keyframes newsTickerScroll {
                    from {
                        transform: translateX(0);
                    }
                    to {
                        transform: translateX(-50%);
                    }
                }

                @media (prefers-reduced-motion: reduce) {
                    .news-ticker-track {
                        animation: none;
                    }
                }
            `}</style>
            <div className={`w-full overflow-hidden rounded-xl border py-3 ${contrastMode
                    ? "border-yellow-300 bg-[#111111]"
                    : "border-slate-200 bg-white"
                }`}>
                <div className="flex items-center gap-3">

                    {/* SECTION TITLE */}
                    <div className={`z-10 shrink-0 px-4 font-bold ${contrastMode ? "text-yellow-300" : "text-[#17365D]"
                        }`}>
                        Latest Updates
                    </div>

                    {/* CAROUSEL VIEWPORT */}
                    <div
                        className="flex-1 overflow-hidden"
                        onMouseEnter={() => setIsPaused(true)}
                        onMouseLeave={() => setIsPaused(false)}
                    >
                        <div
                            className={`news-ticker-track flex w-max items-center gap-8 ${isPaused ? "paused" : ""
                                }`}
                        >
                            {infiniteItems.map((item, index) => (
                                <div
                                    key={`${item.id}-${index}`}
                                    aria-hidden={index >= items.length}
                                    className="flex shrink-0 items-center gap-3"
                                >
                                    <span className="h-2 w-2 shrink-0 rounded-full bg-amber-500" />

                                    <a
                                        href={`/news/${item.id}`}
                                        className={`whitespace-nowrap text-sm font-semibold transition-colors ${contrastMode
                                                ? "text-white hover:text-yellow-300"
                                                : "text-slate-700 hover:text-blue-700"
                                            }`}
                                    >
                                        {item.title}
                                    </a>

                                    <span className="text-xs text-slate-400">
                                        {item.lang?.toUpperCase()}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default NewsAnnouncementTicker;
