import { FaUsers, FaHandshake, FaRocket, FaInfoCircle } from "react-icons/fa";
import HomeContainer from "../../utils/HomeContainer";

const AboutUs = () => {
  return (
    <HomeContainer className=" custombg mt-10">
      <section className="">
        <h2 className="headercss gap-5 text-sky-500"><FaInfoCircle></FaInfoCircle> About TaskHive</h2>
        <div className="grid md:grid-cols-2 gap-10 items-center">
          {/* Left Content */}
          <div>
            <p className="text-lg leading-relaxed text-base-content/80 mb-6 text-justify">
              At <span className="font-bold">TaskHive</span>, we believe in
              empowering individuals by connecting buyers and workers in a
              secure, transparent, and efficient ecosystem. Our mission is to
              make digital collaboration seamless, rewarding, and trustworthy.
            </p>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <FaUsers className="text-4xl text-blue-500" />
                <span>
                  <strong className="text-blue-500">Community Driven</strong> – We bring together buyers,
                  workers, and admins to create a thriving digital workspace.
                </span>
              </li>
              <li className="flex items-start space-x-3">
                <FaHandshake className="text-4xl text-purple-500" />
                <span>
                  <strong className="text-purple-500">Trusted Collaboration</strong> – Every task is managed
                  with fairness and transparency.
                </span>
              </li>
              <li className="flex items-start space-x-3">
                <FaRocket className="text-4xl text-green-500" />
                <span>
                  <strong className="text-green-500">Growth Oriented</strong> – We help workers earn and
                  buyers get quality tasks done efficiently.
                </span>
              </li>
            </ul>
          </div>

          {/* Right Illustration */}
          <div className="flex justify-center">
            <img
              src="https://illustrations.popsy.co/gray/work-from-home.svg"
              alt="About TaskHive"
              className="w-full max-w-md"
            />
          </div>
        </div>
      </section>
    </HomeContainer>
  );
};

export default AboutUs;
