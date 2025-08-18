import React from "react";
import {
  FaUserPlus,
  FaTasks,
  FaCheckCircle,
  FaCoins,
  FaProjectDiagram,
} from "react-icons/fa";
import { motion } from "framer-motion";
import { Container } from "lucide-react";
import HomeContainer from "../../utils/HomeContainer";

const steps = [
  {
    icon: <FaUserPlus size={36} />,
    title: "Sign Up",
    desc: "Create an account as a Worker or Buyer in seconds.",
  },
  {
    icon: <FaTasks size={36} />,
    title: "Browse Tasks",
    desc: "Workers can view tasks and Buyers can create new tasks easily.",
  },
  {
    icon: <FaCheckCircle size={36} />,
    title: "Submit Work",
    desc: "Workers submit completed tasks with proof/screenshots.",
  },
  {
    icon: <FaCoins size={36} />,
    title: "Get Paid",
    desc: "Buyers approve tasks, and Workers earn coins instantly.",
  },
];

const HowItWorks = () => {
  return (
    <HomeContainer className=" bg-gradient-to-bl from-primary/5 to-blue-50/5">
      <div className="">
        <section className=" ">
          <div className="container mx-auto text-center">
            <div className="homeheadercss gap-5">
              <FaProjectDiagram className="text-violet-500 text-4xl" />
              <h2 className=" text-violet-500 text-3xl font-extrabold ">
                How TaskHive Works

              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {steps.map((step, idx) => (
                <motion.div
                  key={idx}
                  className=" boxcss"
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="text-primary mb-4">{step.icon}</div>
                  <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                  <p className="text-base-content">{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </HomeContainer>
  );
};

export default HowItWorks;
