const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 backdrop-blur-lg bg-black/70 flex justify-between items-center px-6 md:px-10 py-5 border-b border-gray-800">

      <h1 className="text-2xl md:text-3xl font-bold text-blue-500">
        Smart ATS
      </h1>

      <ul className="hidden md:flex gap-8 text-lg">

        <a href="#home">
          <li className="cursor-pointer hover:text-blue-400 transition">
            Home
          </li>
        </a>

        <a href="#features">
          <li className="cursor-pointer hover:text-blue-400 transition">
            Features
          </li>
        </a>

        <a href="#contact">
          <li className="cursor-pointer hover:text-blue-400 transition">
            Contact
          </li>
        </a>

      </ul>

      <button className="bg-blue-500 hover:bg-blue-600 hover:scale-105 px-4 md:px-5 py-2 rounded-lg transition text-sm md:text-base">
        Get Started
      </button>

    </nav>
  );
};

export default Navbar;