import { FaCertificate } from "react-icons/fa";
import HomeContainer from "../../utils/HomeContainer";

const certifications = [
  {
    title: "Meta Front-End Developer",
    provider: "Coursera",
    date: "May 2024",
    link: "https://coursera.org/verify/meta-frontend",
    description:
      "Comprehensive program covering React, UI/UX, and responsive design.",
  },
  {
    title: "JavaScript Algorithms & Data Structures",
    provider: "freeCodeCamp",
    date: "March 2024",
    link: "https://freecodecamp.org/certification/js-algorithms",
    description:
      "Mastered ES6, data structures, and algorithmic problem solving.",
  },
  {
    title: "MongoDB Basics",
    provider: "MongoDB University",
    date: "January 2024",
    link: "https://university.mongodb.com/certificates/mongodb-basics",
    description:
      "Learned CRUD operations, schema design, and aggregation framework.",
  },
];

const Certifications = () => {
  return (
    <HomeContainer>
      <div className=" max-w-7xl mx-auto ">
        <section className="">
          <h2 className="homeheadercss text-blue-500 gap-2">
            <FaCertificate className="text-yellow-500" /> Certifications &
            Courses
          </h2>
          <ul className="space-y-6">
            {certifications.map((cert, idx) => (
              <li
                key={idx}
                className="border-l-4  border-blue-500 pl-4 transition rounded-md py-3 shadow-blue-500 shadow-sm p-5"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <a
                      href={cert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-lg font-semibold text-blue-800 hover:underline"
                    >
                      {cert.title}
                    </a>
                    <span className="ml-2 text-sm ">
                      – {cert.provider}
                    </span>
                  </div>
                  <span className="text-xs  mt-1 sm:mt-0">
                    {cert.date}
                  </span>
                </div>
                <p className=" mt-2 text-sm">{cert.description}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </HomeContainer>
  );
};

export default Certifications;
