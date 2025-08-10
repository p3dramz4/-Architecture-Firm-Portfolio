import {
  FaWhatsapp,
  FaTelegramPlane,
  FaEnvelope,
  FaLinkedin,
} from "react-icons/fa";

const Footer: React.FC = () => {
  return (
    <footer className="bg-zinc-200 text-zinc-800 py-10 px-6 border-t-2 border-gray-300">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-2xl font-bold tracking-wider">
          Pedram Dehghan Studio
        </div>
        <div className="text-sm space-y-2 text-center md:text-left">
          <p className="flex items-center justify-center gap-2">
            <FaEnvelope /> pedramdehghan1382@gmail.com
          </p>
          <p>Phone: +98 910 616 3341</p>
          <div className="flex justify-center md:justify-start gap-4 text-xl">
            <a
              href="https://wa.me/989106163341"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-green-600 transition">
              <FaWhatsapp />
            </a>
            <a
              href="https://t.me/pedram_z4"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-500 transition">
              <FaTelegramPlane />
            </a>
            <a
              href="https://www.linkedin.com/in/pedramdehghan/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-700 transition">
              <FaLinkedin />
            </a>
          </div>
        </div>
        <div className="text-xs text-zinc-600 text-center md:text-right">
          &copy; {new Date().getFullYear()} Pedram Dehghan Studio. All rights
          reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
