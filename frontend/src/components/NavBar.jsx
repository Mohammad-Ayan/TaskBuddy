import React, { useState } from 'react';
import { Link } from 'react-router-dom'; // For routing between pages

const Navbar = () => {
    const [dropdownOpen, setDropdownOpen] = useState(false);

    const toggleDropdown = () => {
        setDropdownOpen(!dropdownOpen);
    };

    const handleScroll = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            window.scrollTo({
                top: element.offsetTop,
                behavior: 'smooth',
            });
        }
    };

    return (
        <nav className="flex justify-between items-center pr-4 bg-white text-grey-800">
            {/* Logo */}
            <div className="text-2xl font-bold">
                <img src="/assets/logo.png" alt="Logo" className="h-20 w-auto" />
            </div>

            {/* Dropdown for Tools */}
            <div className="relative">
                <button
                    onClick={toggleDropdown}
                    className="bg-gray-700 text-white px-4 py-2 rounded-md hover:bg-gray-600 focus:outline-none"
                >
                    Tools
                </button>
                {dropdownOpen && (
                    <div className="absolute bg-gray-700 top-full left-0 w-48 rounded-md shadow-lg">
                        <Link
                            to="/email"
                            className="block text-white px-4 py-2 hover:bg-gray-600"
                        >
                            Email Form
                        </Link>
                        <Link
                            to="/article"
                            className="block text-white px-4 py-2 hover:bg-gray-600"
                        >
                            Article Form
                        </Link>

                        <Link
                            to="/books"
                            className="block text-white px-4 py-2 hover:bg-gray-600"
                        >
                            Book Form
                        </Link>

                        <Link
                            to="/movies"
                            className="block text-white px-4 py-2 hover:bg-gray-600"
                        >
                            Movie Form
                        </Link>
                        <Link
                            to="/translate"
                            className="block text-white px-4 py-2 hover:bg-gray-600"
                        >
                            Translate Form
                        </Link>
                        <Link
                            to="/travel"
                            className="block text-white px-4 py-2 hover:bg-gray-600"
                        >
                            Travel Form
                        </Link>
                        <Link
                            to="/aichat"
                            className="block text-white px-4 py-2 hover:bg-gray-600"
                        >
                            AI ChatBot
                        </Link>
                    </div>
                )}
            </div>

            {/* Scroll Links */}
            <div className="text-black flex space-x-4">
                <button
                    onClick={() => handleScroll('how-it-works')}
                    className="bg-white hover:text-gray-400 focus:outline-none"
                >
                    How it works
                </button>
                <button
                    onClick={() => handleScroll('features-boxes')}
                    className="bg-white hover:text-gray-400 focus:outline-none"
                >
                    Features Boxes
                </button>
                <button
                    onClick={() => handleScroll('how-it-works')}
                    className="bg-white hover:text-gray-400 focus:outline-none"
                >
                    Testimonials
                </button>
            </div>

            {/* Auth Buttons */}
            <div className="flex space-x-4">
                <button className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-400 focus:outline-none">
                    Login
                </button>
                <button className="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-400 focus:outline-none">
                    Sign Up Free
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
