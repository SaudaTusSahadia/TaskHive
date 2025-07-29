import { FaCertificate } from "react-icons/fa";

const certifications = [
  {
    title: "Meta Front-End Developer",
    provider: "Coursera",
    date: "May 2024",
    link: "https://coursera.org/verify/meta-frontend",
    description: "Comprehensive program covering React, UI/UX, and responsive design."
  },
  {
    title: "JavaScript Algorithms & Data Structures",
    provider: "freeCodeCamp",
    date: "March 2024",
    link: "https://freecodecamp.org/certification/js-algorithms",
    description: "Mastered ES6, data structures, and algorithmic problem solving."
  },
  {
    title: "MongoDB Basics",
    provider: "MongoDB University",
    date: "January 2024",
    link: "https://university.mongodb.com/certificates/mongodb-basics",
    description: "Learned CRUD operations, schema design, and aggregation framework."
  }
];

const Certifications = () => {
  return (
    <div className="my-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <section className="my-8 rounded-xl shadow-lg p-6">
      <h2 className="text-5xl font-extrabold mb-6 flex items-center gap-2 text-blue-700 justify-center">
        <FaCertificate className="text-yellow-500" /> Certifications & Courses
      </h2>
      <ul className="space-y-6">
        {certifications.map((cert, idx) => (
          <li
            key={idx}
            className="border-l-4 border-blue-500 pl-4 transition rounded-md py-3"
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
                <span className="ml-2 text-sm text-gray-600">
                  – {cert.provider}
                </span>
              </div>
              <span className="text-xs text-gray-500 mt-1 sm:mt-0">
                {cert.date}
              </span>
            </div>
            <p className="text-gray-500 mt-2 text-sm">{cert.description}</p>
          </li>
        ))}
      </ul>
    </section>
    </div>
  );
};

export default Certifications;
