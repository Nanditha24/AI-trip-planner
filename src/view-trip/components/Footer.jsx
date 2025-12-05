import React from "react";
import {
    FaFacebookF,
    FaTwitter,
    FaInstagram,
    FaLinkedinIn,
} from "react-icons/fa";

function Footer() {
    return (
        <footer className="bg-gray-50 text-black text-center py-6">
            <div className="container mx-auto flex flex-col md:flex-row justify-between items-center px-4">
                {/* Left Section */}
                <div className="mb-4 md:mb-0">
                    <h2 className="text-xl font-bold mb-2">AI Trip Planner</h2>
                    <p className="text-sm text-gray-700">
                        Your personalized AI-powered travel assistant.
                    </p>
                </div>

                {/* Social Icons */}
                <div className="flex space-x-4 mb-4 md:mb-0">
                    <a href="#" className="text-black hover:text-blue-500">
                        <FaFacebookF />
                    </a>
                    <a href="#" className="text-black hover:text-blue-300">
                        <FaTwitter />
                    </a>
                    <a href="#" className="text-black hover:text-pink-500">
                        <FaInstagram />
                    </a>
                    <a href="#" className="text-black hover:text-blue-700">
                        <FaLinkedinIn />
                    </a>
                </div>

                {/* Right Section */}
                <div className="text-sm text-gray-600 text-center md:text-right">
                    &copy; {new Date().getFullYear()} AI Trip Planner. All rights
                    reserved.
                </div>
            </div>
        </footer>
    );
}

export default Footer;