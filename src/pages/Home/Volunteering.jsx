import { FaHandsHelping, FaUsers, FaLaptopCode } from "react-icons/fa";
import HomeContainer from "../../utils/HomeContainer";

const experiences = [
  {
    icon: <FaHandsHelping className="text-blue-500" />,
    title: "Tech Mentor",
    org: "Code for Change 2024",
    desc: "Guided students in building impactful tech solutions for social good.",
  },
  {
    icon: <FaLaptopCode className="text-green-500" />,
    title: "Organizer",
    org: "TechPulse Inter-University Fest",
    desc: "Coordinated workshops, hackathons, and speaker sessions for 300+ participants.",
  },
  {
    icon: <FaUsers className="text-purple-500" />,
    title: "Community Member",
    org: "GDSC – BU Chapter",
    desc: "Contributed to open-source projects and led peer learning sessions.",
  },
];

const Volunteering = () => {
  return (
<HomeContainer className="custombg">
      <div className=" max-w-7xl mx-auto ">
      <section className="">
        <h2 className="homeheadercss text-violet-500">
          🌍 Volunteering & Community
        </h2>
        <ul className="space-y-5">
          {experiences.map((exp, idx) => (
            <li
              key={idx}
              className="flex items-start gap-4  hover:bg-base-300 transition rounded-md px-4 py-3 boxcss"
            >
              <span className="text-2xl mt-1">{exp.icon}</span>
              <div>
                <div className="font-semibold text-blue-700">
                  {exp.title} <span className="text-blue-600">@ {exp.org}</span>
                </div>
                <div className=" text-sm mt-1">{exp.desc}</div>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
</HomeContainer>
  );
};

export default Volunteering;
