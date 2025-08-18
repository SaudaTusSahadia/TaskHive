import React, { useEffect, useState } from "react";
import useApi from "../../Api/useApi";
import { FaEnvelope, FaUser, FaCoins } from "react-icons/fa";
import HomeContainer from "../../utils/HomeContainer";
import trophyAnimation from "../../assets/illustrations/trophy.json"; 
import { motion } from "framer-motion";
import Lottie from "lottie-react";

const BestWorkers = () => {
  const [workers, setWorkers] = useState([]);
  const { topWorkers } = useApi();

  useEffect(() => {
    const fetchTopWorkers = async () => {
      try {
        const data = await topWorkers();
        setWorkers(data);
      } catch (err) {
        console.error("Failed to fetch top workers:", err);
      }
    };

    fetchTopWorkers();
  }, []);


  return (
<HomeContainer>
      <div className=" max-w-7xl mx-auto ">
    
              <motion.h2
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="homeheadercss text-blue-400 font-bold"
        >
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="flex justify-center"
          >
            <Lottie animationData={trophyAnimation} className="w-40 h-40" />
          </motion.div>{" "}
          Top Workers
        </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {workers.map((worker) => (
          <div key={worker.email} className="boxcss">
            <div className="flex justify-center items-center">
              <img
                src={worker.photoURL}
                alt={worker.name}
                className="w-20 h-20 rounded-full object-cover mb-3"
              />
            </div>

            <div className=" flex flex-col gap-2 max-w-xs mx-auto">
              <div className="flex items-center gap-2">
                <FaEnvelope className="text-blue-500" />
                <h3 className="text-sm font-semibold ">
                  {worker.email}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <FaUser className="text-green-500" />
                <h3 className="text-sm font-semibold ">
                  {worker.name}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <FaCoins className="text-yellow-500" />
                <p className="text-sm font-medium text-yellow-600">
                  {worker.coins} coins
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
</HomeContainer>
  );
};

export default BestWorkers;
