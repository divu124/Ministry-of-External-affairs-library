
import React from "react";
import {
  Database,
  Archive,
  Newspaper,
  BookOpen,
  Library,
} from "lucide-react";

const resources = [
  {
    title: "IR DATABASES / DATA SOURCES",
    icon: Database,
    items: [
      "Fitch Connect",
      "Janes Online",
      "Economic Intelligence Unit",
      "BBC Monitoring",
      "Statista",
    ],
    note: "All Accessed via MyLOFT",
  },
  {
    title: "ARCHIVAL DATABASES",
    icon: Archive,
    items: [
      "JSTOR",
      "ProQuest Historical Newspapers",
    ],
    note: "All Accessed via MyLOFT",
  },
  {
    title: "ONLINE NEWSPAPERS / MAGAZINES",
    icon: Newspaper,
    items: [
      "The Hindu",
      "Financial Times",
      "The Diplomat",
      "Foreign Affairs",
      "The Wall Street Journal",
      "The New York Times",
      "Foreign Policy",
      "Nikkei Asian Review",
      "The Economist",
    ],
    note: "All Accessed via MyLOFT",
    featured: "PressReader",
  },
  {
    title: "ONLINE JOURNALS",
    icon: BookOpen,
    items: [
      "Taylor & Francis Group",
      "Oxford University Press",
      "Cambridge University",
      "Middle East Journal",
      "Economic And Political Weekly",
    ],
    note: "All Accessed via MyLOFT",
  },
  {
    title: "E-BOOKS",
    icon: Library,
    items: [
      "Bloomsbury",
      "Sage eVidya (Hindi)",
      "Libby",
    ],
    note: "All Accessed via MyLOFT",
    secondTitle: "PRINT BOOKS",
    secondItems: [
      "Rare Books Collection",
      "Indian Diplomatic Heritage Collection (IDHC)",
      "General Collection",
    ],
    secondNote: "Accessed via OPAC",
  },
];

function OnlineResources() {
  return (
    <section className="w-full bg-[#F4F6F9] py-10 md:py-12">
      <div className="site-container">

        {/* Heading */}
        <div className="mb-8 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#D9E3ED] bg-white px-4 py-1.5 text-[11px] font-bold uppercase tracking-[1.8px] text-[#163A5F]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D5A928]" />
            Digital Library
          </span>

          <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#0B1F3A] md:text-3xl">
            Online Resources
          </h2>

          <div className="mx-auto mt-3 h-1 w-14 rounded-full bg-[#D5A928]" />

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-[#64748B] md:text-base">
            Explore our collection of online databases, newspapers,
            magazines, journals and digital books.
          </p>
        </div>

        {/* Resource Cards */}
        <div className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-5">

          {resources.map((resource, index) => {
            const Icon = resource.icon;

            return (
              <div
                key={index}
                className="group flex flex-col overflow-hidden rounded-xl border border-[#DCE4ED] bg-white shadow-[0_2px_10px_rgba(11,31,58,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#163A5F]/40 hover:shadow-[0_10px_25px_rgba(11,31,58,0.10)]"
              >
                {/* Card Header */}
                <div className="border-b border-[#EDF1F5] px-3 pb-3 pt-4 text-center">
                  <div className="mx-auto mb-2.5 flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF3F8] text-[#163A5F] transition-all duration-300 group-hover:bg-[#0B1F3A] group-hover:text-white">
                    <Icon size={20} strokeWidth={1.8} />
                  </div>

                  <h3 className="text-[12px] font-bold leading-5 tracking-wide text-[#0B1F3A]">
                    {resource.title}
                  </h3>
                </div>

                {/* Resource List */}
                <ul className="flex-1 space-y-2 px-4 py-4">
                  {resource.items.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-[12px] leading-[18px] text-[#475569]"
                    >
                      <span className="mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#D5A928] transition-colors group-hover:bg-[#163A5F]" />

                      <a
                        href="#"
                        className="transition-colors duration-200 hover:font-medium hover:text-[#163A5F] hover:underline"
                      >
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>

                {/* Access Information */}
                <p className="px-3 pb-3 text-center text-[10px] font-medium text-[#64748B]">
                  ({resource.note})
                </p>

                {/* PressReader */}
                {resource.featured && (
                  <div className="mt-auto border-t border-[#D5A928]/40 bg-[#0B1F3A] px-3 py-4 text-center text-white">
                    <h4 className="mb-1.5 text-sm font-bold">
                      {resource.featured}
                    </h4>

                    <p className="text-[11px] leading-[18px] text-[#E2E8F0]">
                      Other Newspapers / Magazines / Journals
                    </p>

                    <span className="mt-1 block text-[10px] text-[#CBD5E1]">
                      (Accessed via MyLOFT)
                    </span>
                  </div>
                )}

                {/* Print Books */}
                {resource.secondTitle && (
                  <div className="border-t-2 border-[#D5A928] bg-[#0B1F3A] px-3 pb-4 pt-3 text-white">
                    <h4 className="mb-3 text-center text-xs font-bold tracking-wide">
                      {resource.secondTitle}
                    </h4>

                    <ul className="space-y-2">
                      {resource.secondItems.map((item, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-[11px] leading-[17px] text-[#F1F5F9]"
                        >
                          <span className="mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#D5A928]" />
                          {item}
                        </li>
                      ))}
                    </ul>

                    <p className="mt-3 text-center text-[10px] text-[#CBD5E1]">
                      ({resource.secondNote})
                    </p>
                  </div>
                )}
              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
}

export default OnlineResources;
