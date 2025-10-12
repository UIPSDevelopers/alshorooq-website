import { Link } from "react-router-dom";
import logo from "../assets/alshorooq-nobg.png";

const Navbar = () => {
  return (
    <nav className="bg-primary text-white shadow-md">
      <div className="container mx-auto flex justify-between items-center py-4 px-6">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <img src={logo} alt="Al Shorooq Logo" className="h-12 w-auto" />
          <span className="text-2xl font-bold">Al Shorooq Cleaning</span>
        </div>
        <div className="space-x-4 hidden md:flex">
          <Link className="hover:text-accent transition" to="/">
            Home
          </Link>
          <Link className="hover:text-accent transition" to="/about">
            About
          </Link>
          <Link className="hover:text-accent transition" to="/services">
            Services
          </Link>
          <Link className="hover:text-accent transition" to="/pricing">
            Pricing
          </Link>
          <Link className="hover:text-accent transition" to="/faq">
            FAQ
          </Link>
          <Link className="hover:text-accent transition" to="/testimonials">
            Testimonials
          </Link>
          <Link className="hover:text-accent transition" to="/booking">
            Booking
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
