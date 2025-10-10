import { useEffect, useState } from "react";
import HotelSlider from "./HotelSlider";

const Category = () => {
  const [hotel, setHotel] = useState([]);

  useEffect(() => {
    fetch('/public/airbnb.json')
      .then(res => res.json())
      .then(data => setHotel(data));
  }, []);

  const places = [
    { name: "Kuala Lumpur", title: "Popular homes in Kuala Lumpur" },
    { name: "Bangkok", title: "Available next month in Bangkok" },
    { name: "London", title: "Stay in London" },
    { name: "Toronto", title: "Available next month in Toronto" },
    { name: "Seoul", title: "Homes in Seoul" },
    { name: "Tokyo", title: "Available next month in Tokyo" },
    { name: "Osaka", title: "Places to stay in Osaka" },
    { name: "Melbourne", title: "Check out homes in Melbourne" },
    { name: "Sydney", title: "Popular homes in Sydney" },
  ];

  return (
    <div className="mb-20 px-8">
      {places.map((placeObj, index) => {
        const filtered = hotel.filter(h => h.place === placeObj.name);
        return (
          <HotelSlider
            key={index}
            title={placeObj.title}
            hotels={filtered}
          />
        );
      })}
    </div>
  );
};

export default Category;
