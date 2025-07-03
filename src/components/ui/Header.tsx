import { Link, useLocation } from "react-router-dom";
import { Search, Heart, ShoppingCart, User } from "lucide-react";

export const Header = () => {
  const location = useLocation();

  return (
    <header className="w-full bg-white border-b">
      <div className="max-w-[1440px] mx-auto px-[54px] h-[100px] flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-[5px]">
          <img
            src="https://cdn.builder.io/api/v1/image/assets/TEMP/1facc6255ea1cc89515ef59acc389226cca9674f?width=100"
            alt="Furniro Logo"
            className="w-[50px] h-[32px]"
          />
          <span className="font-montserrat font-bold text-[34px] text-black">
            Furniro
          </span>
        </Link>

        {/* Navigation */}
        <nav className="flex items-center gap-[75px]">
          <Link
            to="/"
            className={`font-poppins font-medium text-[16px] ${
              location.pathname === "/"
                ? "text-black"
                : "text-black hover:text-furniro-primary"
            }`}
          >
            Home
          </Link>
          <Link
            to="/shop"
            className={`font-poppins font-medium text-[16px] ${
              location.pathname === "/shop"
                ? "text-black"
                : "text-black hover:text-furniro-primary"
            }`}
          >
            Shop
          </Link>
          <Link
            to="/about"
            className={`font-poppins font-medium text-[16px] ${
              location.pathname === "/about"
                ? "text-black"
                : "text-black hover:text-furniro-primary"
            }`}
          >
            About
          </Link>
          <Link
            to="/contact"
            className={`font-poppins font-medium text-[16px] ${
              location.pathname === "/contact"
                ? "text-black"
                : "text-black hover:text-furniro-primary"
            }`}
          >
            Contact
          </Link>
        </nav>

        {/* Icons */}
        <div className="flex items-center gap-[45px]">
          <button className="w-[28px] h-[28px] text-black hover:text-furniro-primary transition-colors">
            <User size={28} />
          </button>
          <button className="w-[28px] h-[28px] text-black hover:text-furniro-primary transition-colors">
            <Search size={28} />
          </button>
          <button className="w-[28px] h-[28px] text-black hover:text-furniro-primary transition-colors">
            <Heart size={28} />
          </button>
          <button className="w-[28px] h-[28px] text-black hover:text-furniro-primary transition-colors">
            <ShoppingCart size={28} />
          </button>
        </div>
      </div>
    </header>
  );
};
