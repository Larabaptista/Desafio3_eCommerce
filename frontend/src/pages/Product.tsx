import { Header } from "@/components/ui/Header";
import { Footer } from "@/components/ui/Footer";
import { ProductCard } from "@/components/ui/ProductCard";
import {
  ChevronRight,
  Star,
  Plus,
  Minus,
  Facebook,
  Linkedin,
  Twitter,
} from "lucide-react";
import { useState } from "react";

const relatedProducts = [
  {
    id: "1",
    name: "Syltherine",
    description: "Stylish cafe chair",
    price: 2500000,
    originalPrice: 3500000,
    image:
      "https://cdn.builder.io/api/v1/image/assets/TEMP/6577306b6a93671a2d13f4c6ed10df586c9914c7?width=570",
    badge: { type: "discount" as const, text: "-30%" },
  },
  {
    id: "2",
    name: "Leviosa",
    description: "Stylish cafe chair",
    price: 2500000,
    image:
      "https://cdn.builder.io/api/v1/image/assets/TEMP/d585a8df29699f42785e8b807450865250542080?width=570",
  },
  {
    id: "3",
    name: "Lolito",
    description: "Luxury big sofa",
    price: 7000000,
    originalPrice: 14000000,
    image:
      "https://cdn.builder.io/api/v1/image/assets/TEMP/a15a2980b151dfffec332d9e2f7b92bc98953b46?width=570",
    badge: { type: "discount" as const, text: "-50%" },
  },
  {
    id: "4",
    name: "Respira",
    description: "Outdoor bar table and stool",
    price: 500000,
    image:
      "https://cdn.builder.io/api/v1/image/assets/TEMP/c1934fe5b67c888003ab130db6bc63887531b656?width=570",
    badge: { type: "new" as const, text: "New" },
  },
];

export default function Product() {
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState("L");
  const [selectedColor, setSelectedColor] = useState("purple");

  const sizes = ["L", "XL", "XS"];
  const colors = [
    { name: "purple", value: "#816DFA" },
    { name: "black", value: "#000" },
    { name: "brown", value: "#B88E2F" },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Breadcrumb */}
      <section className="w-full h-[100px] bg-furniro-beige">
        <div className="max-w-[1440px] mx-auto px-[99px] h-full flex items-center">
          <div className="flex items-center gap-[6px]">
            <span className="font-poppins text-[16px] text-furniro-gray-4">
              Home
            </span>
            <ChevronRight size={20} className="text-black" />
            <span className="font-poppins text-[16px] text-furniro-gray-4">
              Shop
            </span>
            <ChevronRight size={20} className="text-black" />
            <div className="w-[1px] h-[37px] bg-furniro-gray-4 mx-[12px]"></div>
            <span className="font-poppins text-[16px] text-black">
              Asgaard sofa
            </span>
          </div>
        </div>
      </section>

      {/* Product Details */}
      <section className="py-[35px] px-[99px]">
        <div className="flex gap-[105px]">
          {/* Product Images */}
          <div className="flex gap-[30px]">
            {/* Thumbnails */}
            <div className="flex flex-col gap-[32px]">
              <img
                src="https://cdn.builder.io/api/v1/image/assets/TEMP/3f1b47f982c4b51fd7f39b2082fe511fafca5e70?width=152"
                alt="Thumbnail 1"
                className="w-[76px] h-[80px] object-cover rounded-[10px] cursor-pointer"
              />
              <div className="w-[76px] h-[80px] bg-furniro-beige rounded-[10px] overflow-hidden">
                <img
                  src="https://cdn.builder.io/api/v1/image/assets/TEMP/943732337ff9af9921560de13b92ae5580f74e36?width=198"
                  alt="Thumbnail 2"
                  className="w-full h-full object-cover cursor-pointer"
                />
              </div>
              <div className="w-[76px] h-[80px] bg-furniro-beige rounded-[10px] overflow-hidden">
                <img
                  src="https://cdn.builder.io/api/v1/image/assets/TEMP/14c5c6d201849eb6eb7b3af6cac9d2ee511e3dd7?width=154"
                  alt="Thumbnail 3"
                  className="w-full h-full object-cover cursor-pointer"
                />
              </div>
              <div className="w-[76px] h-[80px] bg-furniro-beige rounded-[10px] overflow-hidden">
                <img
                  src="https://cdn.builder.io/api/v1/image/assets/TEMP/acf92c3bb7e5423ea3197f00cddc804684d9008a?width=148"
                  alt="Thumbnail 4"
                  className="w-full h-full object-cover cursor-pointer"
                />
              </div>
            </div>

            {/* Main Image */}
            <div className="w-[481px] h-[500px]">
              <img
                src="https://cdn.builder.io/api/v1/image/assets/TEMP/5117e40b2068d049a1295dc2947b624fdb18effe?width=962"
                alt="Asgaard sofa"
                className="w-full h-full object-cover rounded-[10px]"
              />
            </div>
          </div>

          {/* Product Info */}
          <div className="flex-1">
            <h1 className="font-poppins text-[42px] text-black mb-[4px]">
              Asgaard sofa
            </h1>
            <p className="font-poppins text-[24px] font-medium text-furniro-gray-4 mb-[16px]">
              Rs. 250,000.00
            </p>

            {/* Rating */}
            <div className="flex items-center gap-[22px] mb-[13px]">
              <div className="flex items-center gap-[6px]">
                {[...Array(4)].map((_, i) => (
                  <Star
                    key={i}
                    size={20}
                    className="fill-[#FFC700] text-[#FFC700]"
                  />
                ))}
                <Star size={20} className="fill-[#FFC700]/50 text-[#FFC700]" />
              </div>
              <div className="w-[30px] h-[1px] bg-furniro-gray-4"></div>
              <span className="font-poppins text-[13px] text-furniro-gray-4">
                5 Customer Review
              </span>
            </div>

            {/* Description */}
            <p className="font-poppins text-[13px] text-black mb-[32px] leading-normal">
              Setting the bar as one of the loudest speakers in its class, the
              Kilburn is a compact, stout-hearted hero with a well-balanced
              audio which boasts a clear midrange and extended highs for a
              sound.
            </p>

            {/* Size */}
            <div className="mb-[32px]">
              <span className="font-poppins text-[14px] text-furniro-gray-4 block mb-[12px]">
                Size
              </span>
              <div className="flex gap-[16px]">
                {sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-[30px] h-[30px] rounded-[5px] font-poppins text-[13px] ${
                      selectedSize === size
                        ? "bg-furniro-primary text-white"
                        : "bg-furniro-beige text-black"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Color */}
            <div className="mb-[32px]">
              <span className="font-poppins text-[14px] text-furniro-gray-4 block mb-[12px]">
                Color
              </span>
              <div className="flex gap-[16px]">
                {colors.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color.name)}
                    className="w-[30px] h-[30px] rounded-full border-2 border-transparent"
                    style={{
                      backgroundColor: color.value,
                      borderColor:
                        selectedColor === color.name ? "#000" : "transparent",
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Quantity and Add to Cart */}
            <div className="flex gap-[18px] mb-[60px]">
              <div className="flex items-center border border-furniro-gray-4 rounded-[10px] w-[123px] h-[64px]">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="flex-1 flex items-center justify-center"
                >
                  <Minus size={16} />
                </button>
                <span className="flex-1 text-center font-poppins text-[16px] font-medium">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="flex-1 flex items-center justify-center"
                >
                  <Plus size={16} />
                </button>
              </div>
              <button className="w-[215px] h-[64px] border border-black rounded-[15px] font-poppins text-[20px] text-black hover:bg-black hover:text-white transition-colors">
                Add To Cart
              </button>
              <button className="w-[215px] h-[64px] border border-black rounded-[15px] font-poppins text-[20px] text-black hover:bg-black hover:text-white transition-colors flex items-center justify-center gap-[10px]">
                <Plus size={23} />
                Compare
              </button>
            </div>

            {/* Product Details */}
            <div className="border-t border-[#D9D9D9] pt-[41px] space-y-[12px]">
              <div className="flex items-center">
                <span className="font-poppins text-[16px] text-furniro-gray-4 w-[75px]">
                  SKU
                </span>
                <span className="font-poppins text-[16px] text-furniro-gray-4 mx-[16px]">
                  :
                </span>
                <span className="font-poppins text-[16px] text-furniro-gray-4">
                  SS001
                </span>
              </div>
              <div className="flex items-center">
                <span className="font-poppins text-[16px] text-furniro-gray-4 w-[75px]">
                  Category
                </span>
                <span className="font-poppins text-[16px] text-furniro-gray-4 mx-[16px]">
                  :
                </span>
                <span className="font-poppins text-[16px] text-furniro-gray-4">
                  Sofas
                </span>
              </div>
              <div className="flex items-center">
                <span className="font-poppins text-[16px] text-furniro-gray-4 w-[75px]">
                  Tags
                </span>
                <span className="font-poppins text-[16px] text-furniro-gray-4 mx-[16px]">
                  :
                </span>
                <span className="font-poppins text-[16px] text-furniro-gray-4">
                  Sofa, Chair, Home, Shop
                </span>
              </div>
              <div className="flex items-center">
                <span className="font-poppins text-[16px] text-furniro-gray-4 w-[75px]">
                  Share
                </span>
                <span className="font-poppins text-[16px] text-furniro-gray-4 mx-[16px]">
                  :
                </span>
                <div className="flex items-center gap-[25px]">
                  <Facebook
                    size={20}
                    className="text-black cursor-pointer hover:text-furniro-primary"
                  />
                  <Linkedin
                    size={20}
                    className="text-black cursor-pointer hover:text-furniro-primary"
                  />
                  <Twitter
                    size={25}
                    className="text-black cursor-pointer hover:text-furniro-primary"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Description Section */}
      <section className="border-t border-[#D9D9D9]">
        <div className="py-[48px] px-[516px]">
          <div className="flex justify-center gap-[52px] mb-[37px]">
            <button className="font-poppins text-[24px] font-medium text-black">
              Description
            </button>
            <button className="font-poppins text-[24px] text-furniro-gray-4">
              Additional Information
            </button>
          </div>

          <div className="space-y-[30px] text-justify">
            <p className="font-poppins text-[16px] text-furniro-gray-4">
              Embodying the raw, wayward spirit of rock 'n' roll, the Kilburn
              portable active stereo speaker takes the unmistakable look and
              sound of Marshall, unplugs the chords, and takes the show on the
              road.
            </p>
            <p className="font-poppins text-[16px] text-furniro-gray-4">
              Weighing in under 7 pounds, the Kilburn is a lightweight piece of
              vintage styled engineering. Setting the bar as one of the loudest
              speakers in its class, the Kilburn is a compact, stout-hearted
              hero with a well-balanced audio which boasts a clear midrange and
              extended highs for a sound that is both articulate and pronounced.
              The analogue knobs allow you to fine tune the controls to your
              personal preferences while the guitar-influenced leather strap
              enables easy and stylish travel.
            </p>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="py-[55px] px-[100px]">
        <h2 className="font-poppins text-[36px] font-medium text-black text-center mb-[26px]">
          Related Products
        </h2>

        <div className="flex justify-center gap-[32px] mb-[44px]">
          {relatedProducts.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>

        <div className="text-center">
          <button className="w-[245px] h-[48px] border border-furniro-primary bg-white text-furniro-primary font-poppins text-[16px] font-semibold hover:bg-furniro-primary hover:text-white transition-colors">
            Show More
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
