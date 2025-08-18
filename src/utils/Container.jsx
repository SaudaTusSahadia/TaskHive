import React from "react";

const Container = ({ children, className = "" }) => {
  return (
    <div className={`py-10 w-full custombg ${className}`}>
      <div className="w-full max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-12  ">
        <div className="hidden lg:block lg:col-span-2" /> {/* Skip 1st & 2nd parts */}
        <div className="col-span-12 lg:col-span-10 ">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Container;
