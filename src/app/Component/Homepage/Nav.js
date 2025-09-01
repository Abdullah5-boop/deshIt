import React from 'react'

export default function Nav() {
    return (
        <div>
            <nav className="bg-transparent border-gray-200 border-b-1">
                <div className="max-w-screen-xl flex  items-center mx-auto p-4 ">
                    {/* Logo */}
                    <a
                        href="https://flowbite.com/"
                        className="flex items-center space-x-3 rtl:space-x-reverse"
                    >
                        <img
                            src="https://flowbite.com/docs/images/logo.svg"
                            className="h-8"
                            alt="Flowbite Logo"
                        />
                        <span className="self-center text-2xl font-semibold whitespace-nowrap text-white">
                            sdfsadf
                        </span>
                    </a>

                    {/* Mobile Menu Button */}
                    <button
                        data-collapse-toggle="navbar-default"
                        type="button"
                        className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-white rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 ml-auto"
                        aria-controls="navbar-default"
                        aria-expanded="false"
                    >
                        <span className="sr-only">Open main menu</span>
                        <svg
                            className="w-5 h-5"
                            aria-hidden="true"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 17 14"
                        >
                            <path
                                stroke="currentColor"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M1 1h15M1 7h15M1 13h15"
                            />
                        </svg>
                    </button>

                    {/* Navbar Links */}
                    <div className="hidden w-full md:block" id="navbar-default ">
                        <ul className="font-medium flex flex-col md:flex-row md:items-center md:space-x-8 w-full md:w-full p-4 md:p-0 mt-4 border border-gray-100 rounded-lg bg-transparent md:mt-0 md:border-0 font-inter font-semibold text-[16px] leading-[24px] tracking-[0em]">
                            <li>
                                <a
                                    href="#"
                                    className="block py-2 px-3 text-white rounded-sm md:p-0 hover:text-blue-700 ml-10"
                                    aria-current="page"
                                >
                                    Home
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#"
                                    className="block py-2 px-3 text-white rounded-sm md:p-0 hover:text-blue-700"
                                >
                                    About
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#"
                                    className="block py-2 px-3 text-white rounded-sm md:p-0 hover:text-blue-700"
                                >
                                    Services
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#"
                                    className="block py-2 px-3 text-white rounded-sm md:p-0 hover:text-blue-700"
                                >
                                    Contact
                                </a>
                            </li>

                            {/* Pricing at the far right */}
                            <li className="md:ml-auto">
                                <a href="#" className="block py-2 px-3 text-white rounded-sm md:p-0 hover:text-blue-700" >
                                    Login
                                </a>
                            </li>
                            <li className="">
                                <a href="#" className="block py-2 px-3 text-white rounded-sm md:p-0 hover:text-blue-700" >
                                    Signup
                                </a>
                            </li>

                            
                        </ul>
                    </div>

                </div>
            </nav>
        </div>
    );
}
