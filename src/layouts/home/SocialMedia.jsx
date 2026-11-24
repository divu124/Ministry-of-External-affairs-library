
import { FiGlobe, FiPlay } from "react-icons/fi";

function SocialMedia() {
  const socialPlatforms = [
    { name: "X twitter", link: "#" },
    { name: "Instagram", link: "#" },
    { name: "Facebook", link: "#" },
    { name: "YouTube", link: "#" },
  ];

  return (
    <section className="w-full bg-[#06264B] py-10 px-4 sm:px-6 lg:px-10">
      <div className="max-w-[1400px] mx-auto">

        {/* Section Heading */}
        <div className="flex items-center gap-3 mb-7 text-white">
          <div className="relative">
            <FiGlobe className="w-10 h-10 stroke-[1.4]" />
            <FiPlay className="absolute bottom-[-5px] right-[-5px] w-5 h-5 bg-[#06264B] border border-white rounded-sm p-[2px]" />
          </div>

          <h2 className="text-xl sm:text-2xl font-semibold">
            In Social Media
          </h2>
        </div>

        {/* Social Media Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

          {socialPlatforms.map((platform, index) => (
            <div
              key={index}
              className="bg-white rounded-md p-4 min-h-[360px] flex flex-col"
            >
              <h3 className="text-[#06264B] text-base font-medium mb-4">
                {platform.name}
              </h3>

              <a
                href={platform.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block overflow-hidden"
              >
                <img
                  src="/social-media.jpg"
                  alt={`${platform.name} updates`}
                  className="w-full h-[184px] object-cover"
                />
              </a>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default SocialMedia;
