import React, { useEffect, useState } from "react";
import useApi from "../../Api/useApi";

const BestWorkers = () => {
  const [workers, setWorkers] = useState([]);
  const {topWorkers}=useApi();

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
    <div className="py-8 sm:px-4 px-6 rounded-xl max-w-7xl mx-auto lg:px-8 ">
      <h2 className="text-5xl font-bold text-center mb-6">🏆 Top 6 Workers</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {workers.map((worker) => (
          <div
            key={worker.email}
            className="p-4 rounded-lg shadow-xl flex flex-col items-center border border-gray-200 hover:shadow-lg transition-shadow duration-300"
          >
            <img
              src={worker.photoURL}
              alt={worker.name}
              className="w-20 h-20 rounded-full object-cover mb-3"
            />
            <h3 className="text-sm font-semibold">{worker.name}</h3>
            <p className="text-blue-500 font-medium">{worker.coins} coins</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BestWorkers;
