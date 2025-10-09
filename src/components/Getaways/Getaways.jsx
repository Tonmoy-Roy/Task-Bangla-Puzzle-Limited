import { useEffect, useState } from "react";

const Getaways = () => {
    const [activeTab, setActiveTab] = useState('salad');
    const [city, setCity] = useState([]);

    useEffect(() => {
        fetch('getwaysdata.json')
            .then(res => res.json())
            .then(data => setCity(data))
    }, [])

    return (
        <div>
            <p className="font-semibold text-2xl text-start ml-[3vw] mb-3">Inspiration for future getaways</p>
            <div className="tabs tabs-border flex mb-8 ml-[2vw]">
                <input
                    type="radio" className="tab font-semibold mb-3" aria-label="Travel tips & inspiration"
                    checked={activeTab === 'salad'} onChange={() => setActiveTab('salad')}
                />
                <div role="tabpanel" className="tab-content bg-base-100 text-start ml-[1vw]">
                    <div className="md:flex">
                        <div className="mr-10 md:w-[15vw]">
                            <p className="font-semibold text-sm">Family travel hub</p>
                            <p className="text-gray-600">Tips and inspiration</p>
                        </div>
                        <div className="mr-10 md:w-[15vw] ">
                            <p className="font-semibold text-sm">Family budget travel </p>
                            <p className="text-gray-600">Get there for less</p>
                        </div>
                        <div className="mr-10">
                            <p className="font-semibold text-sm">Vacation ideas for any budget </p>
                            <p className="text-gray-600">Make it special without making it spendy</p>
                        </div>
                        <div className="mr-10">
                            <p className="font-semibold text-sm">Travel Europe on a budget </p>
                            <p className="text-gray-600">How to take the kids to Europe for less</p>
                        </div>
                        <div className="mr-10">
                            <p className="font-semibold text-sm">Outdoor adventure </p>
                            <p className="text-gray-600">Explore nature with the family</p>
                        </div>
                        <div className="mr-10">
                            <p className="font-semibold text-sm">Bucket list national parks </p>
                            <p className="text-gray-600">Must-see parks for family travel</p>
                        </div>
                    </div>
                    <div>
                        <p className="font-semibold text-sm">Kid-friendly state parks </p>
                        <p className="text-gray-600">Check out these family-friendly hikes</p>
                    </div>
                </div>

                <input
                    type="radio" className="tab font-semibold" aria-label="Airbnb-friendly apartments"
                    checked={activeTab === 'pizza'} onChange={() => setActiveTab('pizza')}
                />
                <div role="tabpanel" className="tab-content bg-base-100 text-start ml-[1vw]">
                    <div className="grid grid-cols-6 gap-5">
                        {
                            city.map(city => (
                                <div>
                                    <p className="font-semibold">{city.city}</p>
                                    <p className="text-gray-600">{city.state}</p>
                                </div>
                            ))
                        }
                    </div>
                </div>
            </div>
            <div className="min-h-screen"></div>
        </div>
    );
};

export default Getaways;