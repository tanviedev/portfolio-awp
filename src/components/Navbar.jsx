import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('tw-dark');
    } else {
      document.documentElement.classList.remove('tw-dark');
    }
  }, [darkMode]);

  return (
    <nav className="tw-bg-rosegold tw-p-4 tw-flex tw-justify-between tw-items-center">
      <ul className="tw-flex tw-space-x-6 tw-text-champagne">
        <li><a href="#about" className="hover:tw-underline">About</a></li>
        <li><a href="#projects" className="hover:tw-underline">Projects</a></li>
        <li><a href="#skills" className="hover:tw-underline">Skills</a></li>
        <li><a href="#testimonials" className="hover:tw-underline">Testimonials</a></li>
        <li><a href="#certificates" className="hover:tw-underline">Certificates</a></li>
        <li><a href="#contact" className="hover:tw-underline">Contact</a></li>
      </ul>
      <button
        onClick={() => setDarkMode(!darkMode)}
        className="tw-bg-champagne tw-text-rosegold tw-px-3 tw-py-1 tw-rounded"
      >
        {darkMode ? 'Light Mode' : 'Dark Mode'}
      </button>
    </nav>
  );
};

export default Navbar;
