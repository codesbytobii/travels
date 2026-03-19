import React from "react";
import { PlaneIcon } from "lucide-react";

const HolidayPackages: React.FC = () => {
  return (
    <section className="flex items-center justify-center py-12 bg-gray-100">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap -mx-4">
          {/* First Column */}
          <div className="w-full md:w-1/4 px-4 mb-8 md:mb-0">
            <div className="text-left p-6 rounded-lg">
              <h2 className="text-3xl font-bold mb-4">
                Why People Choose Our Holiday Packages
              </h2>
              <p className="text-gray-600">
                Our history of excellence is a major reason why people choose us
                but here are a few more reasons.
              </p>
            </div>
          </div>

          {/* Second Column */}
          <div className="w-full md:w-1/4 px-4 mb-8 md:mb-0">
            <div className="text-center bg-white p-6 rounded-lg shadow-lg">
              <div className=" rounded-lg p-6 h-32 flex justify-center items-center">
                <span className="text-4xl text-red-500">
                  <PlaneIcon size="80" />
                </span>
              </div>

              <p className="text-xl font-semibold">
                  500+ Destinations
              </p>
              <p className="text-gray-600">
              Unique travel destinations and packages for all.
              </p>
            </div>
          </div>

          {/* Third Column */}
          <div className="w-full md:w-1/4 px-4 mb-8 md:mb-0">
            <div className="text-center bg-white p-6 rounded-lg shadow-lg">
              <div className=" rounded-lg p-6 h-32 flex justify-center items-center">
                <span className="text-4xl text-red-500">
                  <PlaneIcon size="80" />
                </span>
              </div>

              <p className="text-xl font-semibold">
                  Pay Small Small.
              </p>
              <p className="text-gray-600">
                Get amazing deals and pay at your convenience.
              </p>
            </div>
          </div>

          {/* Fourth Column */}
          <div className="w-full md:w-1/4 px-4 mb-8 md:mb-0">
            <div className="text-center bg-white p-6 rounded-lg shadow-lg">
              <div className=" rounded-lg p-6 h-32 flex justify-center items-center">
                <span className="text-4xl text-red-500">
                  <PlaneIcon size="80" />
                </span>
              </div>

              <p className="text-xl font-semibold">
                  Support
              </p>
              <p className="text-gray-600">
              Top-notch support is available at your fingertips.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HolidayPackages;
