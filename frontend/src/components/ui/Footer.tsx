import { Link } from "react-router-dom";

export const Footer = () => {
  return (
    <footer className="w-full bg-white border-t border-black/[0.17]">
      <div className="max-w-[1440px] mx-auto px-[100px] py-[48px]">
        <div className="flex justify-between">
          {/* Company Info */}
          <div className="w-[285px]">
            <h3 className="font-poppins font-bold text-[24px] text-black mb-[50px]">
              Funiro.
            </h3>
            <p className="font-poppins text-[16px] text-[#9F9F9F] leading-normal">
              400 University Drive Suite 200 Coral Gables,
              <br />
              FL 33134 USA
            </p>
          </div>

          {/* Links Section */}
          <div className="flex gap-[212px]">
            {/* Links Column */}
            <div>
              <h4 className="font-poppins font-medium text-[16px] text-[#9F9F9F] mb-[55px]">
                Links
              </h4>
              <div className="space-y-[46px]">
                <Link
                  to="/"
                  className="block font-poppins font-medium text-[16px] text-black hover:text-furniro-primary"
                >
                  Home
                </Link>
                <Link
                  to="/shop"
                  className="block font-poppins font-medium text-[16px] text-black hover:text-furniro-primary"
                >
                  Shop
                </Link>
                <Link
                  to="/about"
                  className="block font-poppins font-medium text-[16px] text-black hover:text-furniro-primary"
                >
                  About
                </Link>
                <Link
                  to="/contact"
                  className="block font-poppins font-medium text-[16px] text-black hover:text-furniro-primary"
                >
                  Contact
                </Link>
              </div>
            </div>

            {/* Help Column */}
            <div>
              <h4 className="font-poppins font-medium text-[16px] text-[#9F9F9F] mb-[55px]">
                Help
              </h4>
              <div className="space-y-[46px]">
                <Link
                  to="/payment-options"
                  className="block font-poppins font-medium text-[16px] text-black hover:text-furniro-primary"
                >
                  Payment Options
                </Link>
                <Link
                  to="/returns"
                  className="block font-poppins font-medium text-[16px] text-black hover:text-furniro-primary"
                >
                  Returns
                </Link>
                <Link
                  to="/privacy-policies"
                  className="block font-poppins font-medium text-[16px] text-black hover:text-furniro-primary"
                >
                  Privacy Policies
                </Link>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div className="w-[286px]">
            <h4 className="font-poppins font-medium text-[16px] text-[#9F9F9F] mb-[53px]">
              Newsletter
            </h4>
            <div className="flex items-center gap-[11px]">
              <div className="flex-1">
                <input
                  type="email"
                  placeholder="Enter Your Email Address"
                  className="w-full font-poppins text-[14px] text-[#9F9F9F] border-b border-black pb-1 focus:outline-none focus:border-furniro-primary bg-transparent"
                />
              </div>
              <button className="font-poppins font-medium text-[14px] text-black border-b border-black pb-1 hover:text-furniro-primary hover:border-furniro-primary transition-colors">
                SUBSCRIBE
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Border and Copyright */}
        <div className="mt-[48px] pt-[35px] border-t border-[#D9D9D9]">
          <p className="font-poppins text-[16px] text-black">
            2023 furino. All rights reverved
          </p>
        </div>
      </div>
    </footer>
  );
};
