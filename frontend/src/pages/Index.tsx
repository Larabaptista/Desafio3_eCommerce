import { Header } from "../components/ui/Header";
import { Footer } from "../components/ui/Footer";
import { ProductCard } from "../components/ui/ProductCard";
import { Features } from "../components/ui/Features";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { getProducts } from "../services/api";
import { ProductForCard } from "../types";



const browseRangeData = [
  {
    image:
      "https://cdn.builder.io/api/v1/image/assets/TEMP/d97552b4b1272852060df88e7f6d26d54493cb2e?width=762",
    title: "Dining",
    categoryId: 1,
  },
  {
    image:
      "https://cdn.builder.io/api/v1/image/assets/TEMP/7e33619638dd8daf4ab322dd555f323483aed6c5?width=762",
    title: "Living",
    categoryId: 2,
  },
  {
    image:
      "https://cdn.builder.io/api/v1/image/assets/TEMP/cf862e680096185e63792714d5d5c292c4d18a46?width=762",
    title: "Bedroom",
    categoryId: 3,
  },
];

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
  {
    id: "5",
    name: "Grifo",
    description: "Night lamp",
    price: 1500000,
    image:
      "https://cdn.builder.io/api/v1/image/assets/TEMP/dc7c55cd052d2754bce2990fa09e240f5518e64d?width=570",
  },
  {
    id: "6",
    name: "Muggo",
    description: "Small mug",
    price: 150000,
    image:
      "https://cdn.builder.io/api/v1/image/assets/TEMP/43588a5db119fdd377b579e05910a97c25604580?width=570",
    badge: { type: "new" as const, text: "New" },
  },
  {
    id: "7",
    name: "Pingky",
    description: "Cute bed set",
    price: 7000000,
    originalPrice: 14000000,
    image:
      "https://cdn.builder.io/api/v1/image/assets/TEMP/f92f1250623661fe6afb442a384c85a6eca19123?width=570",
    badge: { type: "discount" as const, text: "-50%" },
  },
  {
    id: "8",
    name: "Potty",
    description: "Minimalist flower pot",
    price: 500000,
    image:
      "https://cdn.builder.io/api/v1/image/assets/TEMP/1ac81f134c7607ea13ddd387f718b8e1897c0550?width=570",
    badge: { type: "new" as const, text: "New" },
  },
];

export default function Index() {
  const [products, setProducts] = useState<ProductForCard[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await getProducts(1, 8); // Buscar 8 produtos para a home
        // Converter id de number para string para compatibilidade
        const productsWithStringId = response.products.map(product => ({
          ...product,
          id: product.id.toString()
        }));
        setProducts(productsWithStringId);
      } catch (error) {
        console.error('Erro ao buscar produtos:', error);
        // Fallback: usar dados estáticos se a API falhar
        const fallbackProducts: ProductForCard[] = [
          {
            id: "1",
            name: "Syltherine",
            description: "Stylish cafe chair",
            price: 2500000,
            oldPrice: 3500000,
            discountText: "-30%",
            isNew: false,
            images: ["https://picsum.photos/400/400?random=chair1"],
            categoryId: 1,
          },
          {
            id: "2",
            name: "Leviosa",
            description: "Stylish cafe chair",
            price: 2500000,
            isNew: true,
            images: ["https://picsum.photos/400/400?random=chair2"],
            categoryId: 1,
          },
          {
            id: "3",
            name: "Lolito",
            description: "Luxury big sofa",
            price: 7000000,
            oldPrice: 14000000,
            discountText: "-50%",
            isNew: false,
            images: ["https://picsum.photos/400/400?random=sofa1"],
            categoryId: 2,
          },
          {
            id: "4",
            name: "Respira",
            description: "Outdoor bar table and stool",
            price: 500000,
            isNew: true,
            images: ["https://picsum.photos/400/400?random=table1"],
            categoryId: 1,
          },
          {
            id: "5",
            name: "Grifo",
            description: "Night lamp",
            price: 1500000,
            isNew: false,
            images: ["https://picsum.photos/400/400?random=lamp1"],
            categoryId: 3,
          },
          {
            id: "6",
            name: "Muggo",
            description: "Small mug",
            price: 150000,
            isNew: true,
            images: ["https://picsum.photos/400/400?random=mug1"],
            categoryId: 1,
          },
          {
            id: "7",
            name: "Pingky",
            description: "Cute bed set",
            price: 7000000,
            oldPrice: 14000000,
            discountText: "-50%",
            isNew: false,
            images: ["https://picsum.photos/400/400?random=bed1"],
            categoryId: 3,
          },
          {
            id: "8",
            name: "Potty",
            description: "Minimalist flower pot",
            price: 500000,
            isNew: true,
            images: ["https://picsum.photos/400/400?random=pot1"],
            categoryId: 2,
          },
        ];
        setProducts(fallbackProducts);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative w-full h-[595px]">
        <img
          src="https://cdn.builder.io/api/v1/image/assets/TEMP/5bf05963dc51f5e1a6e9668d09b8b0ac67a71841?width=2880"
          alt="Hero Banner"
          className="w-full h-full object-cover"
        />
      </section>

      {/* Browse The Range Section */}
      <section className="py-[56px] px-[131px]">
        <div className="text-center mb-[62px]">
          <h2 className="font-poppins text-[32px] font-bold text-furniro-font-color mb-2">
            Browse The Range
          </h2>
          <p className="font-poppins text-[20px] text-furniro-gray-3">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>
        </div>

        <div className="flex justify-center gap-[20px]">
          {browseRangeData.map((item, index) => (
            <div key={index} className="text-center">
              <div className="w-[381px] h-[480px] mb-[30px]">
                <Link to={`/shop?categoryId=${item.categoryId}`}>
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover rounded-lg"
                  />
                </Link>
              </div>
              <h3 className="font-poppins text-[24px] font-semibold text-furniro-font-color">
                {item.title}
              </h3>
            </div>
          ))}
        </div>
      </section>

      {/* Our Products Section */}
      <section className="py-[56px] px-[102px]">
        <div className="text-center mb-[32px]">
          <h2 className="font-poppins text-[40px] font-bold text-furniro-gray-1">
            Our Products
          </h2>
        </div>

        <div className="grid grid-cols-4 gap-[32px] mb-[32px]">
          {loading ? (
            // Loading skeleton
            Array.from({ length: 8 }).map((_, index) => (
              <div key={index} className="w-[285px] h-[446px] bg-gray-200 animate-pulse rounded-lg"></div>
            ))
          ) : (
            products.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))
          )}
        </div>

        <div className="text-center">
          <Link
            to="/shop"
            className="inline-block w-[245px] h-[48px] border border-furniro-primary bg-white text-furniro-primary font-poppins text-[16px] font-semibold leading-[48px] text-center hover:bg-furniro-primary hover:text-white transition-colors"
          >
            Show More
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <Features />

      <Footer />
    </div>
  );
}
