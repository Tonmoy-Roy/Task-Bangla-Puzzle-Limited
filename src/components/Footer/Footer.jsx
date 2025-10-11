
const Footer = () => {
    return (
        <div className="md:flex bg-gray-50 ml-[1vw]">
            <div className="mr-[20vw] text-start">
                <p className="font-semibold mb-2 text-sm">Support</p>
                <p className="mb-2 hover:underline cursor-pointer">Help Center</p>
                <p className="mb-2 hover:underline cursor-pointer">Get help with a safety issue</p>
                <p className="mb-2 hover:underline cursor-pointer">AirCover</p>
                <p className="mb-2 hover:underline cursor-pointer">Anti-discrimination</p>
                <p className="mb-2 hover:underline cursor-pointer">Disability support</p>
                <p className="mb-2 hover:underline cursor-pointer">Cancellation options</p>
                <p className="mb-2 hover:underline cursor-pointer">Report neighborhood concern</p>
            </div>
            <p className="border-t border-gray-300 w-[calc(100%-1rem)] mx-2 mb-5 mt-5 md:hidden"></p>
            <div className="mr-[20vw] text-start">
                <p className="font-semibold mb-2 text-sm">Hosting</p>
                <p className="mb-2 hover:underline cursor-pointer">Airbnb your home</p>
                <p className="mb-2 hover:underline cursor-pointer">Airbnb your experience</p>
                <p className="mb-2 hover:underline cursor-pointer">Airbnb your service</p>
                <p className="mb-2 hover:underline cursor-pointer">AirCover for Hosts</p>
                <p className="mb-2 hover:underline cursor-pointer">Hosting resources</p>
                <p className="mb-2 hover:underline cursor-pointer">Community forum</p>
                <p className="mb-2 hover:underline cursor-pointer">Hosting responsibly</p>
                <p className="mb-2 hover:underline cursor-pointer">Airbnb-friendly apartments</p>
                <p className="mb-2 hover:underline cursor-pointer">Join a free Hosting class</p>
                <p className="mb-2 hover:underline cursor-pointer">Find a co‑host</p>
            </div>
            <p className="border-t border-gray-300 w-[calc(100%-1rem)] mx-2 mb-5 mt-5 md:hidden"></p>

            <div className="text-start">
                <p className="font-semibold mb-2 text-sm">Airbnb</p>
                <p className="mb-2 hover:underline cursor-pointer">2025 Summer Release</p>
                <p className="mb-2 hover:underline cursor-pointer">Newsroom</p>
                <p className="mb-2 hover:underline cursor-pointer">Careers</p>
                <p className="mb-2 hover:underline cursor-pointer">Investors</p>
                <p className="mb-2 hover:underline cursor-pointer">Gift cards</p>
                <p className="mb-2 hover:underline cursor-pointer">Airbnb.org emergency stays</p>
            </div>
        </div>
    );
};

export default Footer;