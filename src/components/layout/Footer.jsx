import React from 'react';
import logo from '/logo.png';
import { FaLinkedin, FaFacebook, FaGithub } from 'react-icons/fa';
import { LuCopyright } from 'react-icons/lu'; 

const Footer = () => {
    return (
        <footer className="footer footer-horizontal footer-center bg-base-300 text-amber-600 p-10">
            <aside>
                <img src={logo} alt="Website Logo" className="w-14 h-14 mx-auto mb-2 rounded-full" />
                <p className="font-bold">
                    TaskHive
                    <br />
                    Empowering project creators since 2020
                </p>
                <p className="flex items-center gap-1 text-gray-500 text-sm">
                    <LuCopyright /> {new Date().getFullYear()} - All rights reserved
                </p>
            </aside>
            <nav>
                <div className="grid grid-flow-col gap-6 text-2xl">
                    <a
                        href="https://www.linkedin.com/in/sauda-tus-sahadia/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-white text-blue-600"
                        title="LinkedIn"
                    >
                        <FaLinkedin />
                    </a>
                    <a
                        href="https://github.com/SaudaTusSahadia"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-white text-gray-500"
                        title="GitHub"
                    >
                        <FaGithub />
                    </a>
                    <a
                        href="https://www.facebook.com/saudatussahadia.Bhuiyan"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-white text-blue-600"
                        title="Facebook"
                    >
                        <FaFacebook />
                    </a>
                </div>
            </nav>
        </footer>
    );
};

export default Footer;
