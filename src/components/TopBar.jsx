import { useState, useEffect, useContext } from "react";
import { ChevronDown } from "lucide-react";
import { ThemeContext } from "../Context/ThemeContext";

export default function TopBar() {
    const [aboutOpen, setAboutOpen] = useState(false);
    const [msgIndex, setMsgIndex] = useState(0);
const {theme,toggleTheme}=useContext(ThemeContext)
    const messages = [
        "Free delivery on any mattress Australia-wide",
        "World-class warranty up to 10 years",
        "Try it properly with our 120-nights trial – Learn more",
    ];

    // Auto rotate message
    useEffect(() => {
        const interval = setInterval(() => {
            setMsgIndex((prev) => (prev + 1) % messages.length);
        }, 3000); // change every 3 seconds

        return () => clearInterval(interval);
    }, []);

    return (
        <header className="w-full bg-[#F8DFA6] text-sm">
            <div className="px-4 py-2 grid grid-cols-2 md:grid-cols-3 items-center">

                {/* Left */}
                <div
                    className="relative"
                    onMouseEnter={() => setAboutOpen(true)}
                    onMouseLeave={() => setAboutOpen(false)}
                >
                    
                    <button className="flex items-center gap-1 font-medium bg-transparent border-none outline-none">
                        About
                        <ChevronDown size={14} />
                    </button>

                    {aboutOpen && (
                        <ul className="absolute mt-2 w-44 bg-white shadow rounded-md z-50">
                            {["About Us", "Second Home", "Showroom"].map((i) => (
                                <li key={i} className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                                    {i}
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                {/* Center – Auto Rotating Text */}
                <p className="hidden md:block text-center font-medium transition-all duration-500">
                    {messages[msgIndex]}
                </p>

                {/* Right */}
                <div className="flex justify-end gap-4 items-center">
                      <button onClick={toggleTheme} className="px-4 py-2 rounded bg-gray-200 dark:bg-gray-700" >
        Toggle Theme
      </button>
                    <span className="hidden md:inline cursor-pointer">FAQs</span>
                    <span className="hidden md:inline cursor-pointer">Trade</span>

                    <div className="relative group">
                        <button className="flex items-center gap-1 border-none">
                            🇦🇺 <ChevronDown size={14} />
                        </button>

                        <ul className="absolute right-2 mt-2 w-80 bg-gray-100 shadow rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible z-50">
                            <li className="flex justify-between px-4 py-3 hover:bg-white cursor-pointer">
                                <div className="flex gap-3">🇦🇺 Australia</div>
                                <span>AUD $</span>
                            </li>
                            <li className="flex justify-between px-4 py-3 hover:bg-white cursor-pointer">
                                <div className="flex gap-3">🇺🇸 United States</div>
                                <span>USD $</span>
                            </li>
                            <li className="flex justify-between px-4 py-3 hover:bg-white cursor-pointer">
                                <div className="flex gap-3">🇯🇵 Japan</div>
                                <span>JPY ¥</span>
                            </li>
                        </ul>
                    </div>
                </div>

            </div>
        </header>
    );
}
