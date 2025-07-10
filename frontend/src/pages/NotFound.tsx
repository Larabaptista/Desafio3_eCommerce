import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Header } from "@/components/ui/Header";
import { Footer } from "@/components/ui/Footer";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-poppins text-[72px] font-bold text-furniro-primary mb-4">
            404
          </h1>
          <p className="font-poppins text-[24px] text-furniro-gray-3 mb-8">
            Oops! Page not found
          </p>
          <Link
            to="/"
            className="inline-block w-[200px] h-[48px] bg-furniro-primary text-white font-poppins text-[16px] font-semibold leading-[48px] text-center hover:bg-furniro-primary/90 transition-colors"
          >
            Return to Home
          </Link>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default NotFound;
