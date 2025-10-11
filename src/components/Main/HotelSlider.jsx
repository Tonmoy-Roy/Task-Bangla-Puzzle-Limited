import { useState } from "react";
import { IoIosArrowForward, IoIosArrowBack } from "react-icons/io";
import HotelDetails from "./HotelDetails";

const HotelSlider = ({ title, hotels }) => {
  const visibleItems = 7; 
  const [startIndex, setStartIndex] = useState(0);

  const canScrollRight = startIndex + visibleItems < 8;
  const canScrollLeft = startIndex > 0;

  const handleNext = () => {
    if (canScrollRight) setStartIndex(startIndex + 1);
  };

  const handlePrev = () => {
    if (canScrollLeft) setStartIndex(startIndex - 1);
  };


  return (
    <div className="mb-8">
      <div className="md:flex justify-between mb-3">
        <p className="text-start ml-[3vw] font-bold text-lg flex items-center">
          <span className="">{title}</span>
          <IoIosArrowForward/>
        </p>
        <div className="hidden md:flex gap-2 mr-[3vw]">
          <button
            onClick={handlePrev}
            disabled={!canScrollLeft}
            className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
          >
            <IoIosArrowBack/>
          </button>
          <button
            onClick={handleNext}
            disabled={!canScrollRight}
            className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
          >
            <IoIosArrowForward/>
          </button>
        </div>
      </div>

      <div className="overflow-hidden ml-[3vw]">
        <div
          className="md:flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${startIndex * (100 / visibleItems)}%)` }}
        >
          {hotels.map((hotel) => (
            <div key={hotel.id} style={{ flex: `0 0 ${100 / visibleItems}%` }}>
              <HotelDetails hotel={hotel} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HotelSlider;