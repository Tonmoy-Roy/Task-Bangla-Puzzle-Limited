import { useEffect, useRef, useState } from "react";
import { RiGlobalLine } from "react-icons/ri";
import { RxHamburgerMenu } from "react-icons/rx";
import { SiAirbnb } from "react-icons/si";
import { BsTranslate } from "react-icons/bs";
import { GoQuestion } from "react-icons/go";
import { FaCity, FaLandmark, FaTree } from 'react-icons/fa';
import { FaBridge } from "react-icons/fa6";
import { FaMountain, FaChurch, FaMosque, FaWater, FaMonument, FaFortAwesome, FaArchway, FaGlobe, FaMap, FaShip, FaTrain, FaPlane, FaBuilding, FaStar, FaHeart } from 'react-icons/fa';
import { GiPagoda } from "react-icons/gi";
import { FiMinus, FiPlus } from 'react-icons/fi';

import home from '../../assets/home.png'
import ballon from '../../assets/baloon.png'
import service from '../../assets/service.png'
import woman from "../../assets/business_13565789.png"

const Navbar = () => {
    const [active, setActive] = useState("Homes");
    const [activeTab, setActiveTab] = useState('salad');
    const [languages, setLanguages] = useState([]);
    const [currency, setCurrency] = useState([]);

    const menuItems = [
        { label: "Homes", icon: <img className="md:h-[6vh] md:w-[3vw]" src={home} /> },
        { label: "Experiences", icon: <img className="md:h-[6vh] md:w-[3vw]" src={ballon} /> },
        { label: "Services", icon: <img className="md:h-[6vh] md:w-[3vw]" src={service} /> },
    ];

    const suggestedDestinations = [
        {
            icon: <FaBridge size={24} className="text-amber-700" />,
            title: 'London, United Kingdom',
            subtitle: 'For sights like Buckingham Palace',
        },
        {
            icon: <FaLandmark size={24} className="text-blue-600" />,
            title: 'Paris, France',
            subtitle: 'Home to the Eiffel Tower and Louvre Museum',
        },
        {
            icon: <FaMountain size={24} className="text-green-700" />,
            title: 'Kathmandu, Nepal',
            subtitle: 'Gateway to the Himalayas',
        },
        {
            icon: <FaChurch size={24} className="text-red-600" />,
            title: 'Rome, Italy',
            subtitle: 'Explore the Colosseum and Vatican City',
        },
        {
            icon: <FaMosque size={24} className="text-teal-600" />,
            title: 'Istanbul, Türkiye',
            subtitle: 'Where East meets West at Hagia Sophia',
        },
        {
            icon: <GiPagoda size={24} className="text-purple-700" />,
            title: 'Kyoto, Japan',
            subtitle: 'Famous for temples and cherry blossoms',
        },
        {
            icon: <FaTree size={24} className="text-emerald-600" />,
            title: 'Cape Town, South Africa',
            subtitle: 'Stunning views from Table Mountain',
        },
        {
            icon: <FaWater size={24} className="text-blue-500" />,
            title: 'Sydney, Australia',
            subtitle: 'Iconic Sydney Opera House and Bondi Beach',
        },
        {
            icon: <FaCity size={24} className="text-gray-700" />,
            title: 'New York City, United States',
            subtitle: 'Vibrant city with Times Square and Central Park',
        },
        {
            icon: <FaMonument size={24} className="text-amber-600" />,
            title: 'Rio de Janeiro, Brazil',
            subtitle: 'Christ the Redeemer and Copacabana Beach',
        },
        {
            icon: <FaFortAwesome size={24} className="text-orange-600" />,
            title: 'Jaipur, India',
            subtitle: 'The Pink City with Amber Fort',
        },
        {
            icon: <FaArchway size={24} className="text-brown-600" />,
            title: 'Marrakech, Morocco',
            subtitle: 'Vibrant souks and Jemaa el-Fnaa',
        },
        {
            icon: <FaGlobe size={24} className="text-indigo-600" />,
            title: 'Cairo, Egypt',
            subtitle: 'Pyramids of Giza and the Nile River',
        },
        {
            icon: <FaMap size={24} className="text-green-600" />,
            title: 'Machu Picchu, Peru',
            subtitle: 'Ancient Incan city in the Andes',
        },
        {
            icon: <FaShip size={24} className="text-blue-700" />,
            title: 'Santorini, Greece',
            subtitle: 'Whitewashed buildings and stunning sunsets',
        },
        {
            icon: <FaTrain size={24} className="text-red-700" />,
            title: 'Moscow, Russia',
            subtitle: 'Red Square and the Kremlin',
        },
        {
            icon: <FaPlane size={24} className="text-sky-600" />,
            title: 'Dubai, United Arab Emirates',
            subtitle: 'Burj Khalifa and desert adventures',
        },
        {
            icon: <FaBuilding size={24} className="text-gray-600" />,
            title: 'Singapore, Singapore',
            subtitle: 'Gardens by the Bay and Marina Bay Sands',
        },
        {
            icon: <FaStar size={24} className="text-yellow-600" />,
            title: 'Bangkok, Thailand',
            subtitle: 'Grand Palace and vibrant street markets',
        },
        {
            icon: <FaHeart size={24} className="text-pink-600" />,
            title: 'Florence, Italy',
            subtitle: 'Cradle of the Renaissance with Uffizi Gallery',
        }
    ];
    const [isModalOpen, setIsModalOpen] = useState(false);
    const searchContainerRef = useRef(null);

    useEffect(() => {
        function handleClickOutside(event) {
            if (searchContainerRef.current && !searchContainerRef.current.contains(event.target)) {
                setIsModalOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [searchContainerRef]);


    const [selectedCard, setSelectedCard] = useState(null);
    const [isOpen, setIsOpen] = useState(false);

    const cardOptions = [
        { id: 'home', src: home, alt: 'A comfortable home' },
        { id: 'ballon', src: ballon, alt: 'A hot air balloon' },
        { id: 'service', src: service, alt: 'Room service' }
    ];

    useEffect(() => {
        fetch('language.json')
            .then(res => res.json())
            .then(data => setLanguages(data))
    }, [])

    useEffect(() => {
        fetch('currency.json')
            .then(res => res.json())
            .then(data => setCurrency(data))
    }, [])

    return (
        <div className="bg-gray-50 mb-8 px-8">
            <div className="navbar bg-gray-50 mt-2">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                        </div>
                        <ul
                            tabIndex={0}
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                            <li><a>Homes</a></li>
                            <li><a>Experinces</a></li>
                            <li><a>Services</a></li>
                        </ul>
                    </div>
                    <button className="text-2xl mr-1 text-red-600 "><SiAirbnb /></button>
                    <button className="text-xl text-red-600 font-bold">airbnb</button>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1">
                        {menuItems.map((item) => (
                            <li key={item.label}>
                                <a
                                    onClick={() => setActive(item.label)}
                                    className={`flex items-center gap-2 pb-1 ${active === item.label
                                        ? "border-b-[2px] border-black font-bold"
                                        : "border-b-[2px] border-transparent"
                                        }`}
                                >
                                    {item.icon}
                                    <span>{item.label}</span>
                                    {/* Show badge if exists
                                    {item.badge && (
                                        <div className="badge badge-secondary text-xs">{item.badge}</div>
                                    )} */}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="navbar-end">
                    {/* <button className="text-xl mr-5"><RiGlobalLine /></button> */}
                    <button className="font-semibold mr-5 hover:bg-gray-200 rounded-full p-2" onClick={() => document.getElementById('my_modal_1').showModal()}>Become a host</button>
                    <dialog id="my_modal_1" className="modal">
                        <div className="modal-box md:h-[90vh] md:w-[65vw] rounded-3xl md:max-w-none">
                            <form method="dialog">
                                <button className="btn btn-sm btn-circle btn-ghost absolute left-2 top-2">✕</button>
                            </form>
                            <p className="font-bold text-2xl mt-10 mb-20">What would you like to host?</p>
                            <div className="flex justify-center gap-6 mb-16">
                                {cardOptions.map((card) => (
                                    <div
                                        key={card.id}
                                        onClick={() => setSelectedCard(card.id)}
                                        className={`p-4 border-2 rounded-xl cursor-pointer transition-all duration-200 md:h-[45vh] md:w-[35vw]
                            ${selectedCard === card.id ? 'border-black scale-105 shadow-lg' : 'border-gray-300 hover:border-gray-400'
                                            }
                        `}
                                    >
                                        <img src={card.src} alt={card.alt} className="w-48 h-48 object-cover rounded-md" />
                                    </div>
                                ))}
                            </div>

                            <div className="modal-action flex justify-end">
                                <form method="dialog">
                                    <button
                                        className="btn bg-black text-white hover:bg-black disabled:bg-gray-300 disabled:cursor-not-allowed"
                                        disabled={!selectedCard}
                                    >
                                        Next
                                    </button>
                                </form>
                            </div>
                        </div>
                    </dialog>
                    {/* globe */}
                    <button className="font-semibold mr-5 bg-gray-200 rounded-full p-2" onClick={() => document.getElementById('my_modal_5').showModal()}><RiGlobalLine className="text-xl " /></button>
                    <dialog id="my_modal_5" className="modal">
                        <div className="modal-box  md:h-[90vh] md:w-[65vw] rounded-3xl md:max-w-none">
                            <div className="mb-10">
                                <form method="dialog">
                                    <button className="btn btn-sm btn-circle btn-ghost absolute left-2 top-2">✕</button>
                                </form>
                            </div>
                            <div className="tabs tabs-border md:flex mb-20">
                                <input
                                    type="radio" className="tab font-semibold mb-10" aria-label="
                                    Language and region"
                                    checked={activeTab === 'salad'} onChange={() => setActiveTab('salad')}
                                />
                                <div role="tabpanel" className="tab-content bg-base-100 text-start ml-[1vw]">
                                    <div className="md:flex bg-gray-100 p-2 md:w-[33vw] rounded-2xl mb-10">
                                        <div className="mr-2 md:w-[28vw]">
                                            <div className="md:flex">
                                                <p className="mr-2">Translation</p>
                                                <BsTranslate />
                                            </div>
                                            <p>Automatically translate descriptions and reviews to English.</p>
                                        </div>
                                        <div className="mt-2">
                                            <input type="checkbox" defaultChecked className="toggle" />
                                        </div>
                                    </div>
                                    <div>
                                        <p className="font-semibold text-2xl mb-5">Choose a language and region</p>
                                        <div className="md:grid grid-cols-5">
                                            {
                                                languages.map(language => (
                                                    <div div className="mb-5">
                                                        <p className=''>{language.language}</p>
                                                        <p className='text-gray-500'>{language.country}</p>
                                                    </div>
                                                ))
                                            }
                                        </div>
                                    </div>
                                </div>

                                <input
                                    type="radio" className="tab font-semibold" aria-label="Currency"
                                    checked={activeTab === 'pizza'} onChange={() => setActiveTab('pizza')}
                                />
                                <div role="tabpanel" className="tab-content bg-base-100 text-start ml-[1vw]">
                                    <div>
                                        <p className="font-semibold text-2xl mb-5">Choose a currency</p>
                                        <div className="md:grid grid-cols-5">
                                            {
                                                currency.map(currency => (
                                                    <div className="mb-5">
                                                        <p className=''>{currency.currency}</p>
                                                        <p className='text-gray-500'>{currency.code} - {currency.symbol}</p>
                                                    </div>
                                                ))
                                            }
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </dialog>
                    {/* hamburger */}
                    <div className="relative">
                        <button className="bg-gray-200 rounded-full p-2" onClick={() => setIsOpen(!isOpen)}>
                            <RxHamburgerMenu size={17} className="mt-1" />
                        </button>

                        {isOpen && (
                            <div className="absolute right-0 top-full mt-2 md:w-[18vw] bg-base-100 shadow-lg rounded-box z-10">
                                <div className="md:flex items-center gap-2 cursor-pointer hover:bg-gray-100 p-2 rounded mt-2 mb-2">
                                    <div className="text-xl ml-3">
                                        <GoQuestion />
                                    </div>
                                    <div>
                                        <p className="">Help Center</p>
                                    </div>
                                </div>
                                <p className="border-t border-gray-300 w-[calc(100%-1rem)] mx-2 mb-2"></p>
                                <div className="md:flex cursor-pointer hover:bg-gray-100 p-2 rounded mb-2">
                                    <div>
                                        <p className="font-semibold text-start ml-3">Become a host</p>
                                        <p className="text-start ml-3 text-sm text-gray-600">It's easy to start hosting and earn extra income</p>
                                    </div>
                                    <div><img className="md:h-[8vh] md:w-[6vw]" src={woman} alt="" /></div>
                                </div>
                                <p className="border-t border-gray-300 w-[calc(100%-1rem)] mx-2 text-start mb-2"></p>
                                <div className="cursor-pointer hover:bg-gray-100 p-2 rounded"><p className="text-start  ml-3">Find a co-host</p></div>
                                <div className=" cursor-pointer hover:bg-gray-100 p-2 rounded mb-2"><p className="text-start ml-3">Gift cards</p></div>
                                <p className=" text-start border-t border-gray-300 w-[calc(100%-1rem)] mx-2 mb-2"></p>
                                <div className="cursor-pointer hover:bg-gray-100 p-2 rounded mb-2"><p className="text-start ml-3 mb-2">Login in or sign up</p></div>


                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div className="shadow-sm">
                <div className="navbar-end mb-8">
                    {/* 1. Wrap the search bar in a new relative container */}
                    <div className="relative" ref={searchContainerRef}>
                        {/* This is your original search bar container */}
                        <div className="hidden md:flex bg-white border rounded-full items-center overflow-hidden">
                            {/* Where */}
                            {/* NOTE: We removed the modal from here */}
                            <div className="px-4 py-2 border-r">
                                <label className="block text-xs font-semibold text-start">Where</label>
                                <input
                                    type="text"
                                    placeholder="Search destinations"
                                    className="text-sm outline-none"
                                    onFocus={() => setIsModalOpen(true)}
                                />
                            </div>

                            {/* Check in */}
                            <div className="px-4 py-2 border-r">
                                <label className="block text-xs font-semibold text-start">Check in</label>
                                <input type="date" className="text-sm outline-none" />
                            </div>

                            {/* Check out */}
                            <div className="px-4 py-2 border-r">
                                <label className="block text-xs font-semibold text-start">Check out</label>
                                <input type="date" className="text-sm outline-none" />
                            </div>

                            {/* Who */}
                            <div className="px-4 py-2">
                                <label className="block text-xs font-semibold text-start">Who</label>
                                <input
                                    type="number"
                                    min="1"
                                    placeholder="Add guests"
                                    className="text-sm outline-none md:w-[6vw]"
                                />
                            </div>
                            {/* Search button */}
                            <button className="bg-red-600 text-white px-4 py-3 rounded-full mr-2">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-4 w-4"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M21 21l-4.35-4.35M15 11a4 4 0 11-8 0 4 4 0 018 0z"
                                    />
                                </svg>
                            </button>
                        </div>

                        {isModalOpen && (
                            <div className="absolute top-full left-0 mt-2 w-96 bg-white rounded-xl shadow-lg border z-10 p-4 md:h-[70vh]">
                                <p className="text-start text-sm mb-2">Suggested destinations</p>

                                <div className="flex flex-col gap-2 h-[calc(100%-2rem)] overflow-y-auto pr-2">

                                    {suggestedDestinations.map((destination, index) => (
                                        <button
                                            key={index}
                                            className="flex items-center text-start p-2 rounded-lg hover:bg-gray-100 w-full"
                                        >
                                            <div className="p-3 bg-gray-100 rounded-md mr-4">
                                                {destination.icon}
                                            </div>
                                            <div>
                                                <p className="font-semibold text-gray-800">{destination.title}</p>
                                                <p className="text-sm text-gray-500">{destination.subtitle}</p>
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Navbar;