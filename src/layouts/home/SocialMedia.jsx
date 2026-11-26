
import { FiGlobe, FiPlay } from "react-icons/fi";

function SocialMedia() {
  const socialPlatforms = [
    { name: "X twitter", link: "#", image: "/twitter-x.png" },
    { name: "Instagram", link: "#", image: "/instagram.png" },
    { name: "Facebook", link: "#", image: "/facebook.png" },
    { name: "YouTube", link: "#", image: "/youtube.png" },
  ];

  return (
    <section className="w-full bg-[#06264B] py-10">
      <div className="site-container">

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
                className="flex flex-1 w-full items-center justify-center overflow-hidden"
              >
                <img
                  src={platform.image}
                  alt={`${platform.name} updates`}
                  loading="lazy"
                  decoding="async"
                  className="w-20 h-20 object-contain object-center"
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
