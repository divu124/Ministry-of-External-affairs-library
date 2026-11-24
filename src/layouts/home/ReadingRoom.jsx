
function ReadingRoom() {
  return (
    <div className="w-full max-w-[1350px] mx-auto px-4 md:px-0">
      <section className="min-h-[88px] bg-[#193963] rounded-lg px-6 py-[18px] mt-6 flex items-center justify-between gap-5">

        {/* Left Content */}
        <div>
          <h2 className="text-white text-xl font-bold mb-1">
            MEA Reading Room
          </h2>

          <p className="text-[#d5dfed] text-[13px]">
            BRI Monitors · e-Narad · accessed via MyLOFT
          </p>
        </div>

        {/* Right Button */}
        <button
          type="button"
          className="bg-[#c96b00] hover:bg-[#a95500] text-white text-[13px] font-semibold px-[18px] py-[11px] rounded-md whitespace-nowrap transition-colors duration-200"
        >
          Enter Reading Room
        </button>

      </section>
    </div>
  );
}

export default ReadingRoom;
