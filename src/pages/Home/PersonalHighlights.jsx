import { FaPaintBrush, FaPenNib, FaPuzzlePiece, FaGlobe, FaUsers } from "react-icons/fa";

const highlights = [
  {
    icon: <FaPaintBrush className="text-pink-500" />,
    text: "Passionate about digital art and UI sketching"
  },
  {
    icon: <FaPenNib className="text-blue-500" />,
    text: "Writes tech blogs focusing on women in tech"
  },
  {
    icon: <FaPuzzlePiece className="text-green-500" />,
    text: "Enjoys solving algorithmic puzzles and Codeforces problems"
  },
  {
    icon: <FaGlobe className="text-purple-500" />,
    text: "Active member of open-source communities"
  },
  {
    icon: <FaUsers className="text-yellow-500" />,
    text: "Mentors junior developers and organizes local meetups"
  }
];

const PersonalHighlights = () => {
  return (
    <div className="my-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

    <section className="my-8 e rounded-xl shadow-lg p-6">
      <h2 className="text-2xl font-extrabold mb-6 flex items-center gap-2 text-green-700">
        🌱 Personal Highlights
      </h2>
      <ul className="space-y-4">
        {highlights.map((item, idx) => (
          <li key={idx} className="flex items-center gap-3 bg-base-300 transition rounded-md px-4 py-2">
            <span className="text-xl">{item.icon}</span>
            <span className="text-gray-500 font-medium">{item.text}</span>
          </li>
        ))}
      </ul>
    </section>
    </div>
  );
};

export default PersonalHighlights;
