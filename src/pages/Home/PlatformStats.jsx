import React from "react";
import CountUp from "react-countup";
import { FaTasks, FaUsers, FaUserTie, FaCoins, FaMedal } from "react-icons/fa";
import HomeContainer from "../../utils/HomeContainer";

const stats = [
  {
    icon: <FaTasks size={36} className="text-primary" />,
    value: 5000,
    label: "Tasks Completed",
  },
  {
    icon: <FaUsers size={36} className="text-secondary" />,
    value: 1200,
    label: "Active Workers",
  },
  {
    icon: <FaUserTie size={36} className="text-accent" />,
    value: 800,
    label: "Registered Buyers",
  },
  {
    icon: <FaCoins size={36} className="text-info" />,
    value: 7500,
    label: "Coins Paid",
  },
];

const PlatformStats = () => {
  return (
    <HomeContainer className=" bg-gradient-to-br from-amber-700/5 to-yellow-500/10">
      <div className=" ">
        <section className="">
          <div className="container mx-auto text-center">
            <div className="homeheadercss gap-5">
              <FaMedal className="text-yellow-500 text-4xl drop-shadow-md" />
              <h2 className="">
                Our Achievements
              </h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, idx) => (
                <div key={idx} className="boxcss">
                  <div className="mb-4">{stat.icon}</div>
                  <h3 className="text-4xl font-bold">
                    <CountUp end={stat.value} duration={2} />+
                  </h3>
                  <p className="text-base-content mt-2">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </HomeContainer>
  );
};

export default PlatformStats;
