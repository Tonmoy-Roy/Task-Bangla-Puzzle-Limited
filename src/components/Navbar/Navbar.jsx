import { useState } from "react";
import { RiGlobalLine } from "react-icons/ri";
import { RxHamburgerMenu } from "react-icons/rx";
import { SiAirbnb } from "react-icons/si";
import home from '../../assets/home.png'
import ballon from '../../assets/baloon.png'
import service from '../../assets/service.png'

const Navbar = () => {
    const [active, setActive] = useState("Homes");
    const menuItems = [
        { label: "Homes", icon: <img className="md:h-[6vh] md:w-[3vw]" src={home} /> },
        { label: "Experiences", icon: <img className="md:h-[6vh] md:w-[3vw]" src={ballon} /> },
        { label: "Services", icon: <img className="md:h-[6vh] md:w-[3vw]" src={service} /> },
    ];
    const [selectedCard, setSelectedCard] = useState(null);

    // An array to hold card data, making the code cleaner and easier to manage.
    const cardOptions = [
        { id: 'home', src: home, alt: 'A comfortable home' },
        { id: 'ballon', src: ballon, alt: 'A hot air balloon' },
        { id: 'service', src: service, alt: 'Room service' }
    ];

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
                    <button className="font-semibold mr-3" onClick={() => document.getElementById('my_modal_1').showModal()}>Become a host</button>
                    <dialog id="my_modal_1" className="modal">
                        <div className="modal-box  md:h-[90vh] md:w-[65vw] rounded-3xl md:max-w-none">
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
                    <button className="text-xl mr-5"><RiGlobalLine /></button>
                    <button className="text-xl"><RxHamburgerMenu /></button>
                </div>
            </div>
            <div className="shadow-sm">
                <div className="navbar-end mb-8">
                    <div className="hidden md:flex bg-white border rounded-full items-center overflow-hidden">
                        {/* Where */}
                        <div className="px-4 py-2 border-r">
                            <label className="block text-xs font-semibold text-start">Where</label>
                            <input
                                type="text"
                                placeholder="Search destinations"
                                className="text-sm outline-none"
                            />
                        </div>

                        {/* Check in */}
                        <div className="px-4 py-2 border-r">
                            <label className="block text-xs font-semibold text-start">Check in</label>
                            <input
                                type="date"
                                className="text-sm outline-none"
                            />
                        </div>

                        {/* Check out */}
                        <div className="px-4 py-2 border-r">
                            <label className="block text-xs font-semibold text-start">Check out</label>
                            <input
                                type="date"
                                className="text-sm outline-none"
                            />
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
                </div>
            </div>
        </div>
    );
};

export default Navbar;