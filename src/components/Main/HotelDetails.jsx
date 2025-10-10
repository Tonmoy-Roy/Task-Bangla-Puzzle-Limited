import { IoStarSharp } from "react-icons/io5";
import { AiTwotoneHeart } from "react-icons/ai";
import { FcGoogle } from "react-icons/fc";
import { FaApple } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { FaFacebook } from "react-icons/fa";

const HotelDetails = ({ hotel = {} }) => {
    return (
        <div>
            <div className="bg-base-100 w-55 shadow-sm">
                <figure className="mb-2 relative">
                    <img className="md:h-[25vh] md:w-[26vh] rounded-xl"
                        src={hotel.image_url}
                        alt="hotel" />
                    <div className="absolute top-2 left-3 bg-gray-200 rounded-2xl text-sm font-semibold p-1 cursor-pointer">Guest favorite</div>
                    <p className="absolute top-2 right-6 text-2xl">
                        <button className="" onClick={() => document.getElementById('my_modal_3').showModal()}><AiTwotoneHeart /></button>
                        <dialog id="my_modal_3" className="modal">
                            <div className="modal-box md:h-[90vh] md:w-[38vw] md:max-w-none rounded-4xl">
                                <form method="dialog">
                                    <button className="btn btn-sm btn-circle btn-ghost absolute left-2 top-2 ">✕</button>
                                    <h2 className="text-center text-lg font-semibold mb-5">
                                        Log in or sign up
                                    </h2>

                                    <h3 className="text-2xl font-semibold mb-4 text-start">Welcome to Airbnb</h3>

                                    {/* Country and phone input */}
                                    <div className="border rounded-lg mb-4">
                                        <select className="w-full border-b px-3 py-2 text-gray-600">
                                            <option>Bangladesh (+880)</option>
                                            <option>Afghanistan (+93)</option>
                                            <option>Albania (+355)</option>
                                            <option>Algeria (+213)</option>
                                            <option>Argentina (+54)</option>
                                            <option>Armenia (+374)</option>
                                            <option>Australia (+61)</option>
                                            <option>Austria (+43)</option>
                                            <option>Belarus (+375)</option>
                                            <option>Belgium (+32)</option>
                                            <option>Bolivia (+591)</option>
                                            <option>Bosnia and Herzegovina (+387)</option>
                                            <option>Brazil (+55)</option>
                                            <option>Bulgaria (+359)</option>
                                            <option>Canada (+1)</option>
                                            <option>Chile (+56)</option>
                                            <option>China (+86)</option>
                                            <option>Colombia (+57)</option>
                                            <option>Croatia (+385)</option>
                                            <option>Cuba (+53)</option>
                                            <option>Czech Republic (+420)</option>
                                            <option>Denmark (+45)</option>
                                            <option>Ecuador (+593)</option>
                                            <option>Egypt (+20)</option>
                                            <option>Estonia (+372)</option>
                                            <option>Ethiopia (+251)</option>
                                            <option>Finland (+358)</option>
                                            <option>France (+33)</option>
                                            <option>Georgia (+995)</option>
                                            <option>Germany (+49)</option>
                                            <option>Ghana (+233)</option>
                                            <option>Greece (+30)</option>
                                            <option>Hungary (+36)</option>
                                            <option>Iceland (+354)</option>
                                            <option>India (+91)</option>
                                            <option>Indonesia (+62)</option>
                                            <option>Iran (+98)</option>
                                            <option>Iraq (+964)</option>
                                            <option>Ireland (+353)</option>
                                            <option>Israel (+972)</option>
                                            <option>Italy (+39)</option>
                                            <option>Japan (+81)</option>
                                            <option>Jordan (+962)</option>
                                            <option>Kenya (+254)</option>
                                            <option>Kuwait (+965)</option>
                                            <option>Latvia (+371)</option>
                                            <option>Lebanon (+961)</option>
                                            <option>Lithuania (+370)</option>
                                            <option>Malaysia (+60)</option>
                                            <option>Mexico (+52)</option>
                                            <option>Morocco (+212)</option>
                                            <option>Netherlands (+31)</option>
                                            <option>New Zealand (+64)</option>
                                            <option>Nigeria (+234)</option>
                                            <option>Norway (+47)</option>
                                            <option>Pakistan (+92)</option>
                                            <option>Peru (+51)</option>
                                            <option>Philippines (+63)</option>
                                            <option>Poland (+48)</option>
                                            <option>Portugal (+351)</option>
                                            <option>Romania (+40)</option>
                                            <option>Russia (+7)</option>
                                            <option>Saudi Arabia (+966)</option>
                                            <option>Serbia (+381)</option>
                                            <option>Singapore (+65)</option>
                                            <option>South Africa (+27)</option>
                                            <option>South Korea (+82)</option>
                                            <option>Spain (+34)</option>
                                            <option>Sri Lanka (+94)</option>
                                            <option>Sweden (+46)</option>
                                            <option>Switzerland (+41)</option>
                                            <option>Thailand (+66)</option>
                                            <option>Turkey (+90)</option>
                                            <option>Ukraine (+380)</option>
                                            <option>United Arab Emirates (+971)</option>
                                            <option>United Kingdom (+44)</option>
                                            <option>United States (+1)</option>
                                            <option>Uruguay (+598)</option>
                                            <option>Venezuela (+58)</option>
                                            <option>Vietnam (+84)</option>
                                        </select>
                                        <input
                                            type="text"
                                            placeholder="Phone number"
                                            className="w-full px-3 py-2 "
                                        />
                                    </div>

                                    <p className="text-sm text-gray-500 mb-3 text-start">
                                        We’ll call or text you to confirm your number. Standard messageand data rates apply. <span className="underline">Privacy Policy</span>
                                    </p>

                                    <button className="w-full bg-gradient-to-r from-rose-500 to-pink-500 text-white py-3 rounded-lg font-semibold mb-5">
                                        Continue
                                    </button>

                                    <div className="flex items-center mb-5">
                                        <hr className="flex-grow border-gray-300" />
                                        <span className="mx-2 text-gray-500">or</span>
                                        <hr className="flex-grow border-gray-300" />
                                    </div>

                                    {/* Other login methods */}
                                    <div className="space-y-3">
                                        <button className="w-full border rounded-lg py-3 flex items-center justify-center gap-2 hover:bg-gray-100">
                                            <FcGoogle className="text-xl" />
                                            Continue with Google
                                        </button>
                                        <button className="w-full border rounded-lg py-3 flex items-center justify-center gap-2 hover:bg-gray-100">
                                            <FaApple className="text-xl" />
                                            Continue with Apple
                                        </button>
                                        <button className="w-full border rounded-lg py-3 flex items-center justify-center gap-2 hover:bg-gray-100">
                                            <MdEmail className="text-xl" />
                                            Continue with email
                                        </button>
                                        <button className="w-full border rounded-lg py-3 flex items-center justify-center gap-2 hover:bg-gray-100">
                                            <FaFacebook className="text-xl" />
                                            Continue with Facebook
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </dialog></p>
                </figure>
                <h2 className="card-title text-sm text-start">{hotel.name}</h2>
                <h2 className="text-sm text-start flex items-center text-gray-600"><span className="mr-3">{hotel.price_per_night} for {hotel.nights} nights </span>  < IoStarSharp />{hotel.rating}</h2>
            </div>
        </div>
    );
};

export default HotelDetails;