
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
    <section className="w-full bg-[#F4F6F9] px-4 py-14 md:px-8 lg:px-10">
      <div className="mx-auto max-w-[1400px]">

        {/* Heading */}
        <div className="mb-10 text-center">
          <span className="text-xs font-bold uppercase tracking-[2px] text-[#163A5F]">
            Digital Library
          </span>

          <h2 className="mt-2 text-2xl font-bold text-[#0B1F3A] md:text-3xl">
            Online Resources
          </h2>

          <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-[#D5A928]" />

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-[#475569] md:text-base">
            Explore our collection of online databases, newspapers,
            magazines, journals and digital books.
          </p>
        </div>

        {/* Resource Cards */}
        <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-5">

          {resources.map((resource, index) => {
            const Icon = resource.icon;

            return (
              <div
                key={index}
                className="group flex flex-col overflow-hidden rounded-lg border border-[#D9E1EA] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#163A5F] hover:shadow-lg"
              >
                {/* Card Header */}
                <div className="border-b border-[#E5EAF0] px-4 pb-4 pt-6 text-center">
                  <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#0B1F3A] text-white transition-colors duration-300 group-hover:bg-[#163A5F]">
                    <Icon size={23} strokeWidth={1.8} />
                  </div>

                  <h3 className="text-sm font-bold leading-6 text-[#0B1F3A]">
                    {resource.title}
                  </h3>
                </div>

                {/* Resource List */}
                <ul className="flex-1 space-y-3 px-5 py-5">
                  {resource.items.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-[13px] leading-5 text-[#334155]"
                    >
                      <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#163A5F]" />

                      <a
                        href="#"
                        className="transition-colors hover:font-medium hover:text-[#163A5F] hover:underline"
                      >
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>

                {/* Access Information */}
                <p className="px-3 pb-5 text-center text-[11px] font-medium text-[#64748B]">
                  ({resource.note})
                </p>

                {/* PressReader */}
                {resource.featured && (
                  <div className="mt-auto bg-[#0B1F3A] px-3 py-5 text-center text-white">
                    <h4 className="mb-2 text-base font-bold">
                      {resource.featured}
                    </h4>

                    <p className="text-xs leading-5 text-[#E2E8F0]">
                      Other Newspapers / Magazines / Journals
                    </p>

                    <span className="mt-1 block text-[11px] text-[#CBD5E1]">
                      (Accessed via MyLOFT)
                    </span>
                  </div>
                )}

                {/* Print Books */}
                {resource.secondTitle && (
                  <div className="border-t-2 border-[#D5A928] bg-[#0B1F3A] px-4 pb-5 pt-4 text-white">
                    <h4 className="mb-4 text-center text-sm font-bold">
                      {resource.secondTitle}
                    </h4>

                    <ul className="space-y-3">
                      {resource.secondItems.map((item, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-xs leading-5 text-[#F1F5F9]"
                        >
                          <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#D5A928]" />
                          {item}
                        </li>
                      ))}
                    </ul>

                    <p className="mt-4 text-center text-[11px] text-[#CBD5E1]">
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
