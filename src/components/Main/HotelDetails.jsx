import { IoStarSharp } from "react-icons/io5";

const HotelDetails = ({ hotel = {} }) => {
    return (
        <div>
            <div className="bg-base-100 w-55 shadow-sm">
                <figure className="mb-2">
                    <img className="md:h-[25vh] md:w-[30vh] rounded-xl"
                        src={hotel.image_url}
                        alt="hotel" />
                </figure>
                <h2 className="card-title text-sm text-start">{hotel.name}</h2>
                <h2 className="text-sm text-start flex items-center text-gray-600"><span className="mr-3">{hotel.price_per_night} for {hotel.nights} nights </span>  < IoStarSharp />{hotel.rating}</h2>
            </div>
        </div>
    );
};

export default HotelDetails;