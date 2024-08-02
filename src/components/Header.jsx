import React, { useState } from 'react';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    console.log('meu open',isMenuOpen)
    return (

        
        <nav className="bg-white border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex">
                        <div className="shrink-0 flex items-center">
                            <a href="#" className="text-xl font-bold text-gray-800">Logo</a>
                        </div>
                        <div className="hidden md:flex md:space-x-8 md:ml-6">
                            <a href="#" className="text-gray-800 hover:text-gray-600">Inicio</a>
                            <a href="#" className="text-gray-800 hover:text-gray-600">Servicios</a>
                            <a href="#" className="text-gray-800 hover:text-gray-600">Sobre Nosotros</a>
                            <a href="#" className="text-gray-800 hover:text-gray-600">Contacto</a>
                        </div>
                    </div>
                    <div className="flex items-center md:hidden">
                        <button
                            onClick={toggleMenu}
                            className="text-gray-800 hover:text-gray-600 focus:outline-none focus:text-gray-600"
                        >
                            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
            {isMenuOpen && (
                <div className="md:hidden">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        <a href="#" className="block text-gray-800 hover:bg-gray-200 hover:text-gray-600 rounded-md px-3 py-2">Inicio</a>
                        <a href="#" className="block text-gray-800 hover:bg-gray-200 hover:text-gray-600 rounded-md px-3 py-2">Servicios</a>
                        <a href="#" className="block text-gray-800 hover:bg-gray-200 hover:text-gray-600 rounded-md px-3 py-2">Sobre Nosotros</a>
                        <a href="#" className="block text-gray-800 hover:bg-gray-200 hover:text-gray-600 rounded-md px-3 py-2">Contacto</a>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
