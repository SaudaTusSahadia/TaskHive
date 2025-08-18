import {
  FaPaintBrush,
  FaPenNib,
  FaPuzzlePiece,
  FaGlobe,
  FaUsers,
} from "react-icons/fa";
import HomeContainer from "../../utils/HomeContainer";

const highlights = [
  {
    icon: <FaPaintBrush className="text-pink-500" />,
    text: "Passionate about digital art and UI sketching",
  },
  {
    icon: <FaPenNib className="text-blue-500" />,
    text: "Writes tech blogs focusing on women in tech",
  },
  {
    icon: <FaPuzzlePiece className="text-green-500" />,
    text: "Enjoys solving algorithmic puzzles and Codeforces problems",
  },
  {
    icon: <FaGlobe className="text-purple-500" />,
    text: "Active member of open-source communities",
  },
  {
    icon: <FaUsers className="text-yellow-500" />,
    text: "Mentors junior developers and organizes local meetups",
  },
];

const PersonalHighlights = () => {
  return (
    <HomeContainer>
      <div className=" ">
        <section className="">
          <h2 className="homeheadercss text-green-700">🌱 Personal Highlights</h2>
          <ul className="space-y-4">
            {highlights.map((item, idx) => (
              <li
                key={idx}
                className="flex items-center gap-3 bg-base-300 transition rounded-md px-4 py-2 boxcss"
              >
                <span className="text-xl">{item.icon}</span>
                <span className="text-gray-500 font-medium">{item.text}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </HomeContainer>
  );
};

export default PersonalHighlights;
