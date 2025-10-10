import { useState } from "react";
import { RiGlobalLine } from "react-icons/ri";
import { RxHamburgerMenu } from "react-icons/rx";
import { SiAirbnb } from "react-icons/si";
import { LiaHomeSolid } from "react-icons/lia";
import { GiParachute } from "react-icons/gi";
import { LuConciergeBell } from "react-icons/lu";

const Navbar = () => {
    const [active, setActive] = useState("Homes");
    const menuItems = [
        { label: "Homes", icon: <p className="text-2xl"><LiaHomeSolid /></p> },
        { label: "Experiences", icon: <p className="text-2xl"><GiParachute /></p> },
        { label: "Services", icon: <p className="text-2xl"><LuConciergeBell /></p> },
    ];

    return (
        <div className="bg-gray-50 mb-8 px-8">
            <div className="navbar bg-gray-50 mt-6">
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
                    <button className="mr-5">Become a host</button>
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