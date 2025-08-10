import { Link } from "react-router-dom";
import type { FC, ReactNode } from "react";

interface LayoutProps {
  children: ReactNode;
}

const Layout: FC<LayoutProps> = ({ children }) => {
  return (
    <>
      <header className="bg-white shadow p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">
          <Link to="/">ARCHI</Link>
        </h1>
        <nav className="space-x-4">
          <Link to="/" className="text-gray-700 hover:underline">
            Home
          </Link>
          <Link to="/portfolio" className="text-gray-700 hover:underline">
            Portfolio
          </Link>
          <Link to="/contact" className="text-gray-700 hover:underline">
            Contact
          </Link>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">{children}</main>
    </>
  );
};

export default Layout;
