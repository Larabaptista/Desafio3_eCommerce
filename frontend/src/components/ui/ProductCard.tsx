import { useState } from "react";
import { Link } from "react-router-dom";
import { Share2, RotateCcw, Heart } from "lucide-react";

interface ProductCardProps {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  oldPrice?: number; // Para compatibilidade com backend
  image?: string; // Opcional
  images?: string[]; // Para múltiplas imagens do backend
  discountText?: string; // Para compatibilidade com backend
  isNew?: boolean; // Para compatibilidade com backend
  badge?: {
    type: "discount" | "new";
    text: string;
  };
  showOverlay?: boolean;
}

export const ProductCard = ({
  id,
  name,
  description,
  price,
  originalPrice,
  oldPrice,
  image,
  images,
  discountText,
  isNew,
  badge,
  showOverlay = false,
}: ProductCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [imageError, setImageError] = useState(false);

  // Usar a primeira imagem do array ou a imagem única
  const imageUrl = image || (images && images.length > 0 ? images[0] : '/imagens/placeholder.jpg');
  
  // URL de fallback para quando a imagem não carregar
  const fallbackImage = 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center';
  
  // Determinar se é um produto novo baseado na prop isNew
  const showNewBadge = isNew || badge?.type === 'new';
  
  // Usar originalPrice ou oldPrice para mostrar preço riscado
  const displayOriginalPrice = originalPrice || oldPrice;

  const formatPrice = (price: number) => {
    return `Rp ${price.toLocaleString("id-ID")}`;
  };

  const handleImageError = () => {
    setImageError(true);
  };

  return (
    <div
      className="w-[285px] h-[446px] relative group cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Product Image */}
      <div className="relative w-full h-[301px] overflow-hidden">
        <img 
          src={imageError ? fallbackImage : imageUrl} 
          alt={name} 
          className="w-full h-full object-cover"
          onError={handleImageError}
        />

        {/* Badge */}
        {(badge || showNewBadge) && (
          <div className="absolute top-[24px] right-[24px] w-[48px] h-[48px] rounded-full flex items-center justify-center">
            <div
              className={`w-full h-full rounded-full flex items-center justify-center ${
                badge?.type === "discount"
                  ? "bg-furniro-red-accents"
                  : "bg-furniro-green-accents"
              }`}
            >
              <span className="font-poppins text-[16px] font-medium text-white">
                {badge?.text || (showNewBadge ? "New" : "")}
              </span>
            </div>
          </div>
        )}

        {/* Hover Overlay */}
        {(isHovered || showOverlay) && (
          <div className="absolute inset-0 bg-furniro-gray-1/70 flex flex-col items-center justify-center gap-[24px]">
            {/* Add to Cart Button */}
            <Link
              to={`/product/${id}`}
              className="w-[202px] h-[48px] bg-white flex items-center justify-center font-poppins text-[16px] font-semibold text-furniro-primary hover:bg-furniro-primary hover:text-white transition-colors"
            >
              See Details
            </Link>

            {/* Action Buttons */}
            <div className="flex items-center gap-[20px]">
              <button className="flex items-center gap-[2px] text-white hover:text-furniro-primary transition-colors">
                <Share2 size={16} />
                <span className="font-poppins text-[16px] font-semibold">
                  Share
                </span>
              </button>
              <button className="flex items-center gap-[2px] text-white hover:text-furniro-primary transition-colors">
                <RotateCcw size={16} />
                <span className="font-poppins text-[16px] font-semibold">
                  Compare
                </span>
              </button>
              <button className="flex items-center gap-[2px] text-white hover:text-furniro-primary transition-colors">
                <Heart size={16} />
                <span className="font-poppins text-[16px] font-semibold">
                  Like
                </span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="w-full h-[145px] bg-furniro-light-bg p-[16px]">
        <div className="mb-[8px]">
          <h3 className="font-poppins text-[24px] font-semibold text-furniro-gray-1 mb-[8px]">
            {name}
          </h3>
          <p className="font-poppins text-[16px] font-medium text-furniro-gray-3">
            {description}
          </p>
        </div>

        <div className="flex items-center gap-[16px]">
          <span className="font-poppins text-[20px] font-semibold text-furniro-gray-1">
            {formatPrice(price)}
          </span>
          {displayOriginalPrice && (
            <span className="font-poppins text-[16px] text-furniro-gray-4 line-through">
              {formatPrice(displayOriginalPrice)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
