import { useEffect, useState } from "react";
import Footer from "../Footer/Footer";
import icon from "../../assets/1211-hl-icon.png";
import { PiDot } from "react-icons/pi";
import { RiGlobalLine } from "react-icons/ri";
import { FaFacebook } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa";
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";

const Getaways = () => {
    const [activeTab, setActiveTab] = useState('salad');
    const [city, setCity] = useState([]);

    useEffect(() => {
        fetch('getwaysdata.json')
            .then(res => res.json())
            .then(data => setCity(data))
    }, [])

    const [isExpanded, setIsExpanded] = useState(false);
    const initialItemCount = 17;

    return (
        <div className="bg-gray-50 p-8">
            <p className="font-semibold text-2xl text-start ml-[3.5vw] mb-3">Inspiration for future getaways</p>
            <div className="tabs tabs-border md:flex mb-20 ml-[2.5vw]">
                <input
                    type="radio" className="tab font-semibold mb-3" aria-label="Travel tips & inspiration"
                    checked={activeTab === 'salad'} onChange={() => setActiveTab('salad')}
                />
                <div role="tabpanel" className="tab-content bg-base-100 text-start ml-[1vw] bg-gray-50">
                    <div className="md:flex">
                        <div className="mr-10 md:w-[15vw] mb-3">
                            <p className="font-semibold text-sm cursor-pointer">Family travel hub</p>
                            <p className="text-gray-600 hover:text-black cursor-pointer">Tips and inspiration</p>
                        </div>
                        <div className="mr-10 md:w-[15vw] mb-3">
                            <p className="font-semibold text-sm cursor-pointer">Family budget travel </p>
                            <p className="text-gray-600 hover:text-black cursor-pointer">Get there for less</p>
                        </div>
                        <div className="mr-10 mb-3">
                            <p className="font-semibold text-sm cursor-pointer">Vacation ideas for any budget </p>
                            <p className=" text-gray-600 hover:text-black cursor-pointer">Make it special without making it spendy</p>
                        </div>
                        <div className="mr-10 mb-3">
                            <p className="font-semibold text-sm cursor-pointer">Travel Europe on a budget </p>
                            <p className="text-gray-600 hover:text-black cursor-pointer">How to take the kids to Europe for less</p>
                        </div>
                        <div className="mr-10 mb-3">
                            <p className="font-semibold text-sm cursor-pointer">Outdoor adventure </p>
                            <p className="text-gray-600 hover:text-black cursor-pointer">Explore nature with the family</p>
                        </div>
                        <div className="mr-10 mb-3">
                            <p className="font-semibold text-sm cursor-pointer">Bucket list national parks </p>
                            <p className="text-gray-600 hover:text-black cursor-pointer">Must-see parks for family travel</p>
                        </div>
                    </div>
                    <div>
                        <p className="font-semibold text-sm cursor-pointer">Kid-friendly state parks </p>
                        <p className="text-gray-600 hover:text-black cursor-pointer">Check out these family-friendly hikes</p>
                    </div>
                </div>

                <input
                    type="radio" className="tab font-semibold mb-10" aria-label="Airbnb-friendly apartments"
                    checked={activeTab === 'pizza'} onChange={() => setActiveTab('pizza')}
                />
                <div role="tabpanel" className="tab-content bg-base-100 text-start ml-[1vw]">
                    <div className="grid grid-cols-2 md:grid-cols-6 gap-5 bg-gray-50 p-4 rounded-lg">
                        {
                            (isExpanded ? city : city.slice(0, initialItemCount)).map((cityItem, index) => (
                                <div key={index}>
                                    <p className="font-semibold">{cityItem.city}</p>
                                    <p className="text-gray-600">{cityItem.state}</p>
                                </div>
                            ))
                        }
                        {city.length > initialItemCount && (
                            <button
                                onClick={() => setIsExpanded(!isExpanded)}
                                className="font-semibold text-black hover:underline flex items-start pt-1 gap-1"
                            >
                                {isExpanded ? 'Show less' : 'Show more'}
                                {isExpanded ? <IoIosArrowUp /> : <IoIosArrowDown />}
                            </button>
                        )}
                    </div>
                </div>
            </div>
            <Footer></Footer>
            <div className="divider md:w-[92.5vw] ml-[1vw]"></div>
            <div className="md:flex justify-between ml-[1vw] hidden">
                <div className="md:flex">
                    <p className="md:flex"><span>© 2025 Airbnb, Inc.</span> <span className="mt-[1vh]"><PiDot /></span></p>
                    <p className="md:flex">Terms <span className="mt-[1vh]"><PiDot /></span></p>
                    <p className="md:flex">Sitemap <span className="mt-[1vh]"><PiDot /></span></p>
                    <p className="md:flex">Privacy <span className="mt-[1vh]"><PiDot /></span></p>
                    <p className="md:flex mr-2">Your Privacy Choices</p>
                    <img className="h-[4vh]" src={icon} alt="" />
                </div>
                <div className="md:flex font-semibold">
                    <button className="text-xl mr-5"><RiGlobalLine /></button>
                    <p className="mr-5">English(US)</p>
                    <p className="mr-5">$ USD</p>
                    <p className="mr-5 mt-1"><FaFacebook /></p>
                    <p className="mr-5 mt-1"><FaXTwitter /></p>
                    <p className="mr-5 mt-1"><FaInstagram /></p>
                </div>
            </div>
            <div className="flex font-semibold mb-3 md:hidden">
                <button className="text-xl mr-5"><RiGlobalLine /></button>
                <p className="mr-5">English(US)</p>
                <p className="mr-5">$ USD</p>
            </div>
            <div className="flex font-semibold mb-3 md:hidden">
                <p className="mr-5 mt-1"><FaFacebook /></p>
                <p className="mr-5 mt-1"><FaXTwitter /></p>
                <p className="mr-5 mt-1"><FaInstagram /></p>
            </div>
            <p className="text-start mb-1 md:hidden">© 2025 Airbnb, Inc.</p>
            <div className="flex md:hidden">
                <p className="flex">Terms <span className="mt-[1vh]"><PiDot /></span></p>
                <p className="flex">Sitemap <span className="mt-[1vh]"><PiDot /></span></p>
                <p className="flex">Privacy <span className="mt-[1vh]"><PiDot /></span></p>
            </div>
            <div className="flex md:hidden">
                <p className="md:flex mr-2">Your Privacy Choices</p>
                <img className="h-[4vh]" src={icon} alt="" />
            </div>
        </div>
    );
};

export default Getaways;