import { Link as RouterLink, useLocation } from "react-router-dom";
import { Link as ScrollLink } from "react-scroll";

const Navbar = () => {
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/25 text-white px-2 sm:px-8 lg:px-22 py-4 flex justify-between items-center shadow-sm">
      <div className="text-lg sm:text-2xl lg:text-4xl font-bold">
        <RouterLink to="/">ARCHI</RouterLink>
      </div>
      <ul className="flex space-x-4 sm:space-x-6 lg:space-x-10 font-medium [&>*]:text-xs sm:[&>*]:text-sm lg:[&>*]:text-lg">
        <li>
          {isHomePage ? (
            <ScrollLink
              to="hero-section"
              smooth={true}
              duration={500}
              offset={-70}
              className="cursor-pointer">
              Home
            </ScrollLink>
          ) : (
            <RouterLink to="/">Home</RouterLink>
          )}
        </li>
        <li>
          {isHomePage ? (
            <ScrollLink
              to="about-section"
              smooth={true}
              duration={500}
              offset={-120}
              className="cursor-pointer">
              About
            </ScrollLink>
          ) : (
            <RouterLink to="/#about-section">About</RouterLink>
          )}
        </li>
        <li>
          <RouterLink to="/portfolio">Portfolio</RouterLink>
        </li>
        <li>
          <RouterLink to="/contact">Contact</RouterLink>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
