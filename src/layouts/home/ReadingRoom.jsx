
import { FiBookOpen, FiArrowUpRight, FiGlobe } from "react-icons/fi";

function ReadingRoom() {
  return (
    <div className="site-container mt-6">
      <section className="relative overflow-hidden rounded-xl bg-gradient-to-r from-[#102D50] via-[#193963] to-[#244B75] px-6 py-6 sm:px-8 sm:py-7 shadow-md transition-all duration-300 hover:shadow-lg">

        {/* Decorative Background */}
        <div className="absolute -right-10 -top-16 h-48 w-48 rounded-full border-[25px] border-white/5" />
        <div className="absolute -bottom-20 right-40 h-48 w-48 rounded-full bg-white/[0.03]" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">

          {/* Left Content */}
          <div className="flex items-center gap-5">

            {/* Icon */}
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white shadow-inner">
              <FiBookOpen className="h-8 w-8" />
            </div>

            {/* Text */}
            <div>
              <div className="mb-2 flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F5A623]" />
                <span className="text-[10px] font-bold uppercase tracking-[2px] text-[#F5C16C]">
                  Digital Library Access
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-wide">
                MEA Reading Room
              </h2>

              <p className="mt-2 text-[12px] sm:text-[13px] text-blue-100/90">
                BRI Monitors <span className="mx-1.5 text-white/40">|</span>
                e-Narad <span className="mx-1.5 text-white/40">|</span>
                Accessed via MyLOFT
              </p>
            </div>
          </div>

          {/* Right Button */}
          <button
            type="button"
            className="group inline-flex items-center justify-center gap-3 rounded-md bg-[#D98216] px-6 py-3 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-[#EB941F] hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#193963]"
          >
            Enter Reading Room

            <FiArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </button>

        </div>
      </section>
    </div>
  );
}

export default ReadingRoom;
