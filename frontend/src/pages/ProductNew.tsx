
import { Footer } from "../components/ui/Footer";
import { ProductCard } from "../components/ui/ProductCard";
import {
  ChevronRight,
  Star,
  Plus,
  Minus,
  Facebook,
  Linkedin,
  Twitter,
} from "lucide-react";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { getProducts, getProductById } from "../services/api";
import { Product, ProductForCard } from "../types";

export default function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<ProductForCard[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [imageErrors, setImageErrors] = useState<{[key: number]: boolean}>({});

  useEffect(() => {
    const fetchProductData = async () => {
      if (!id) return;
      
      try {
        setLoading(true);
        
        // Buscar produto específico
        const productData = await getProductById(id);
        setProduct(productData);
        
        // Buscar produtos relacionados da mesma categoria
        const relatedResponse = await getProducts(1, 4, productData.categoryId);
        const relatedWithStringId = relatedResponse.products
          .filter(p => p.id !== productData.id) // Excluir o produto atual
          .slice(0, 4) // Máximo 4 produtos
          .map(p => ({ ...p, id: p.id.toString() }));
        setRelatedProducts(relatedWithStringId);
        
      } catch (error) {
        console.error('Erro ao buscar dados do produto:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProductData();
  }, [id]);

  const formatPrice = (price: number) => {
    return `Rp ${price.toLocaleString("id-ID")}`;
  };

  const handleQuantityChange = (action: 'increment' | 'decrement') => {
    if (action === 'increment') {
      setQuantity(prev => prev + 1);
    } else if (action === 'decrement' && quantity > 1) {
      setQuantity(prev => prev - 1);
    }
  };

  const handleImageError = (index: number) => {
    setImageErrors(prev => ({ ...prev, [index]: true }));
  };

  const fallbackImage = 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center';

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="flex items-center justify-center h-96">
          <div className="text-xl">Carregando produto...</div>
        </div>
        <Footer />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="flex items-center justify-center h-96">
          <div className="text-xl">Produto não encontrado</div>
        </div>
        <Footer />
      </div>
    );
  }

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
              {product.name}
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
              {product.images.map((image, index) => (
                <div
                  key={index}
                  className={`w-[76px] h-[80px] cursor-pointer ${
                    selectedImage === index ? 'border-2 border-furniro-primary' : ''
                  }`}
                  onClick={() => setSelectedImage(index)}
                >
                  <img 
                    src={imageErrors[index] ? fallbackImage : image} 
                    alt={`${product.name} ${index + 1}`}
                    className="w-full h-full object-cover"
                    onError={() => handleImageError(index)}
                  />
                </div>
              ))}
            </div>

            {/* Main Image */}
            <div className="w-[423px] h-[500px]">
              <img 
                src={imageErrors[selectedImage] ? fallbackImage : product.images[selectedImage]} 
                alt={product.name}
                className="w-full h-full object-cover"
                onError={() => handleImageError(selectedImage)}
              />
            </div>
          </div>

          {/* Product Info */}
          <div className="flex-1">
            <h1 className="font-poppins text-[42px] font-normal text-black mb-[16px]">
              {product.name}
            </h1>
            
            <div className="flex items-center gap-[16px] mb-[16px]">
              <span className="font-poppins text-[24px] font-medium text-furniro-gray-4">
                {formatPrice(product.price)}
              </span>
              {product.oldPrice && (
                <span className="font-poppins text-[16px] text-furniro-gray-4 line-through">
                  {formatPrice(product.oldPrice)}
                </span>
              )}
            </div>

            <div className="flex items-center gap-[22px] mb-[13px]">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={20} className="text-yellow-400 fill-current" />
                ))}
              </div>
              <div className="w-[1px] h-[30px] bg-furniro-gray-4"></div>
              <span className="font-poppins text-[13px] text-furniro-gray-4">
                5 Customer Review
              </span>
            </div>

            <p className="font-poppins text-[13px] text-black mb-[22px] leading-relaxed">
              {product.description}
            </p>

            {/* Quantity and Add to Cart */}
            <div className="flex items-center gap-[18px] mb-[60px]">
              <div className="flex items-center border border-furniro-gray-4 rounded-[10px]">
                <button
                  onClick={() => handleQuantityChange('decrement')}
                  className="w-[32px] h-[32px] flex items-center justify-center hover:bg-gray-100"
                >
                  <Minus size={16} />
                </button>
                <span className="w-[52px] text-center font-poppins text-[16px]">
                  {quantity}
                </span>
                <button
                  onClick={() => handleQuantityChange('increment')}
                  className="w-[32px] h-[32px] flex items-center justify-center hover:bg-gray-100"
                >
                  <Plus size={16} />
                </button>
              </div>

              <button className="w-[215px] h-[64px] border border-black rounded-[15px] font-poppins text-[20px] text-black hover:bg-black hover:text-white transition-colors">
                Add To Cart
              </button>

              <button className="w-[215px] h-[64px] border border-black rounded-[15px] font-poppins text-[20px] text-black hover:bg-black hover:text-white transition-colors">
                + Compare
              </button>
            </div>

            {/* Product Meta */}
            <div className="border-t border-[#D9D9D9] pt-[41px]">
              <div className="space-y-[12px]">
                <div className="flex">
                  <span className="w-[75px] font-poppins text-[16px] text-furniro-gray-4">
                    SKU
                  </span>
                  <span className="font-poppins text-[16px] text-furniro-gray-4 mr-[12px]">
                    :
                  </span>
                  <span className="font-poppins text-[16px] text-furniro-gray-4">
                    SS001
                  </span>
                </div>
                <div className="flex">
                  <span className="w-[75px] font-poppins text-[16px] text-furniro-gray-4">
                    Category
                  </span>
                  <span className="font-poppins text-[16px] text-furniro-gray-4 mr-[12px]">
                    :
                  </span>
                  <span className="font-poppins text-[16px] text-furniro-gray-4">
                    {product.category?.name || 'N/A'}
                  </span>
                </div>
                <div className="flex">
                  <span className="w-[75px] font-poppins text-[16px] text-furniro-gray-4">
                    Tags
                  </span>
                  <span className="font-poppins text-[16px] text-furniro-gray-4 mr-[12px]">
                    :
                  </span>
                  <span className="font-poppins text-[16px] text-furniro-gray-4">
                    Sofa, Chair, Home, Shop
                  </span>
                </div>
                <div className="flex items-center">
                  <span className="w-[75px] font-poppins text-[16px] text-furniro-gray-4">
                    Share
                  </span>
                  <span className="font-poppins text-[16px] text-furniro-gray-4 mr-[12px]">
                    :
                  </span>
                  <div className="flex gap-[25px]">
                    <Facebook size={20} className="text-black" />
                    <Linkedin size={20} className="text-black" />
                    <Twitter size={20} className="text-black" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="py-[55px] px-[100px]">
        <h2 className="font-poppins text-[36px] font-medium text-black text-center mb-[26px]">
          Related Products
        </h2>

        <div className="flex justify-center gap-[32px] mb-[69px]">
          {relatedProducts.map((relatedProduct) => (
            <ProductCard key={relatedProduct.id} {...relatedProduct} />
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
