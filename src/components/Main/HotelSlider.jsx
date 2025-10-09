import { useState } from "react";
import { IoIosArrowForward, IoIosArrowBack } from "react-icons/io";
import HotelDetails from "./HotelDetails";

const HotelSlider = ({ title, hotels }) => {
  const visibleItems = 7;
  const [startIndex, setStartIndex] = useState(0);

  const canScrollRight = startIndex + visibleItems < hotels.length;
  const canScrollLeft = startIndex > 0;

  const handleNext = () => {
    if (canScrollRight) setStartIndex(startIndex + 1);
  };

  const handlePrev = () => {
    if (canScrollLeft) setStartIndex(startIndex - 1);
  };

  return (
    <div className="mb-8">
      {/* Title + Arrows */}
      <div className="md:flex justify-between mb-3">
        <p className="text-start ml-[3vw] font-bold text-lg md:flex"><span>{title}</span><span className="mt-1"><IoIosArrowForward /></span></p>
        <div className="flex gap-2 mr-[3vw]">
          <button
            onClick={handlePrev}
            disabled={!canScrollLeft}
            className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
          >
            <IoIosArrowBack />
          </button>
          <button
            onClick={handleNext}
            disabled={!canScrollRight}
            className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
          >
            <IoIosArrowForward />
          </button>
        </div>
      </div>

      {/* Sliding Container */}
      <div className="overflow-hidden ml-[3vw]">
        <div
          className="flex gap-3 transition-transform duration-500 ease-in-out"
          style={{
            transform: `translateX(-${startIndex * (100 / visibleItems)}%)`,
            width: `${(hotels.length * 100) / visibleItems}%`,
          }}
        >
          {hotels.slice(0,8).map((hotel, index) => (
            <div
              key={index}
              className="w-full"
              style={{ width: `${100 / hotels.length}%` }}
            >
              <HotelDetails hotel={hotel} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HotelSlider;
