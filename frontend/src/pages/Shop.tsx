import { Header } from "@/components/ui/Header";
import { Footer } from "@/components/ui/Footer";
import { ProductCard } from "@/components/ui/ProductCard";
import { Features } from "@/components/ui/Features";
import { ChevronRight, Filter, Grid3X3, List, LayoutGrid } from "lucide-react";

const productsData = [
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
    showOverlay: true,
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
  // Duplicate for pagination demo
  {
    id: "5",
    name: "Syltherine",
    description: "Stylish cafe chair",
    price: 2500000,
    originalPrice: 3500000,
    image:
      "https://cdn.builder.io/api/v1/image/assets/TEMP/6577306b6a93671a2d13f4c6ed10df586c9914c7?width=570",
    badge: { type: "discount" as const, text: "-30%" },
  },
  {
    id: "6",
    name: "Leviosa",
    description: "Stylish cafe chair",
    price: 2500000,
    image:
      "https://cdn.builder.io/api/v1/image/assets/TEMP/d585a8df29699f42785e8b807450865250542080?width=570",
  },
  {
    id: "7",
    name: "Lolito",
    description: "Luxury big sofa",
    price: 7000000,
    originalPrice: 14000000,
    image:
      "https://cdn.builder.io/api/v1/image/assets/TEMP/a15a2980b151dfffec332d9e2f7b92bc98953b46?width=570",
    badge: { type: "discount" as const, text: "-50%" },
  },
  {
    id: "8",
    name: "Respira",
    description: "Outdoor bar table and stool",
    price: 500000,
    image:
      "https://cdn.builder.io/api/v1/image/assets/TEMP/c1934fe5b67c888003ab130db6bc63887531b656?width=570",
    badge: { type: "new" as const, text: "New" },
  },
  {
    id: "9",
    name: "Syltherine",
    description: "Stylish cafe chair",
    price: 2500000,
    originalPrice: 3500000,
    image:
      "https://cdn.builder.io/api/v1/image/assets/TEMP/6577306b6a93671a2d13f4c6ed10df586c9914c7?width=570",
    badge: { type: "discount" as const, text: "-30%" },
  },
  {
    id: "10",
    name: "Leviosa",
    description: "Stylish cafe chair",
    price: 2500000,
    image:
      "https://cdn.builder.io/api/v1/image/assets/TEMP/d585a8df29699f42785e8b807450865250542080?width=570",
  },
  {
    id: "11",
    name: "Lolito",
    description: "Luxury big sofa",
    price: 7000000,
    originalPrice: 14000000,
    image:
      "https://cdn.builder.io/api/v1/image/assets/TEMP/a15a2980b151dfffec332d9e2f7b92bc98953b46?width=570",
    badge: { type: "discount" as const, text: "-50%" },
  },
  {
    id: "12",
    name: "Respira",
    description: "Outdoor bar table and stool",
    price: 500000,
    image:
      "https://cdn.builder.io/api/v1/image/assets/TEMP/c1934fe5b67c888003ab130db6bc63887531b656?width=570",
    badge: { type: "new" as const, text: "New" },
  },
  {
    id: "13",
    name: "Syltherine",
    description: "Stylish cafe chair",
    price: 2500000,
    originalPrice: 3500000,
    image:
      "https://cdn.builder.io/api/v1/image/assets/TEMP/6577306b6a93671a2d13f4c6ed10df586c9914c7?width=570",
    badge: { type: "discount" as const, text: "-30%" },
  },
  {
    id: "14",
    name: "Leviosa",
    description: "Stylish cafe chair",
    price: 2500000,
    image:
      "https://cdn.builder.io/api/v1/image/assets/TEMP/d585a8df29699f42785e8b807450865250542080?width=570",
  },
  {
    id: "15",
    name: "Lolito",
    description: "Luxury big sofa",
    price: 7000000,
    originalPrice: 14000000,
    image:
      "https://cdn.builder.io/api/v1/image/assets/TEMP/a15a2980b151dfffec332d9e2f7b92bc98953b46?width=570",
    badge: { type: "discount" as const, text: "-50%" },
  },
  {
    id: "16",
    name: "Respira",
    description: "Outdoor bar table and stool",
    price: 500000,
    image:
      "https://cdn.builder.io/api/v1/image/assets/TEMP/c1934fe5b67c888003ab130db6bc63887531b656?width=570",
    badge: { type: "new" as const, text: "New" },
  },
];

export default function Shop() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative w-full h-[316px]">
        <img
          src="https://cdn.builder.io/api/v1/image/assets/TEMP/4f5914a6f44706d915243021223cc572d62ac923?width=2880"
          alt="Shop Banner"
          className="w-full h-full object-cover"
          style={{ filter: "blur(3px)" }}
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <h1 className="font-poppins text-[48px] font-medium text-black mb-[12px]">
            Shop
          </h1>
          <div className="flex items-center gap-[6px]">
            <span className="font-poppins text-[16px] font-medium text-black">
              Home
            </span>
            <ChevronRight size={20} className="text-black" />
            <span className="font-poppins text-[16px] font-light text-black">
              Shop
            </span>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="w-full h-[100px] bg-furniro-beige">
        <div className="max-w-[1440px] mx-auto px-[98px] h-full flex items-center justify-between">
          {/* Filter Controls */}
          <div className="flex items-center gap-[32px]">
            <div className="flex items-center gap-[12px]">
              <Filter size={25} className="text-black" />
              <span className="font-poppins text-[20px] text-black">
                Filter
              </span>
            </div>
            <Grid3X3 size={28} className="text-black cursor-pointer" />
            <List size={24} className="text-black cursor-pointer" />
            <LayoutGrid size={24} className="text-black cursor-pointer" />
            <div className="w-[1px] h-[37px] bg-furniro-gray-4"></div>
            <span className="font-poppins text-[16px] text-black">
              Showing 1–16 of 32 results
            </span>
          </div>

          {/* Sort Controls */}
          <div className="flex items-center gap-[32px]">
            <div className="flex items-center gap-[17px]">
              <span className="font-poppins text-[20px] text-black">Show</span>
              <div className="w-[55px] h-[55px] bg-white flex items-center justify-center">
                <span className="font-poppins text-[20px] text-furniro-gray-4">
                  16
                </span>
              </div>
            </div>
            <div className="flex items-center gap-[17px]">
              <span className="font-poppins text-[20px] text-black">
                Short by
              </span>
              <div className="w-[188px] h-[55px] bg-white flex items-center justify-center">
                <span className="font-poppins text-[20px] text-furniro-gray-4">
                  Default
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-[64px] px-[99px]">
        <div className="grid grid-cols-4 gap-[32px] mb-[38px]">
          {productsData.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-center items-center gap-[38px] pt-[30px]">
          <div className="w-[60px] h-[60px] bg-furniro-primary rounded-[10px] flex items-center justify-center">
            <span className="font-poppins text-[20px] text-white">1</span>
          </div>
          <div className="w-[60px] h-[60px] bg-furniro-beige rounded-[10px] flex items-center justify-center cursor-pointer hover:bg-furniro-primary hover:text-white transition-colors">
            <span className="font-poppins text-[20px] text-black">2</span>
          </div>
          <div className="w-[60px] h-[60px] bg-furniro-beige rounded-[10px] flex items-center justify-center cursor-pointer hover:bg-furniro-primary hover:text-white transition-colors">
            <span className="font-poppins text-[20px] text-black">3</span>
          </div>
          <div className="w-[98px] h-[60px] bg-furniro-beige rounded-[10px] flex items-center justify-center cursor-pointer hover:bg-furniro-primary hover:text-white transition-colors">
            <span className="font-poppins text-[20px] font-light text-black">
              Next
            </span>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <Features />

      <Footer />
    </div>
  );
}
