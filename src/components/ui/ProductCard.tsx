import { useState } from "react";
import { Link } from "react-router-dom";
import { Share2, RotateCcw, Heart } from "lucide-react";

interface ProductCardProps {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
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
  image,
  badge,
  showOverlay = false,
}: ProductCardProps) => {
  const [isHovered, setIsHovered] = useState(false);

  const formatPrice = (price: number) => {
    return `Rp ${price.toLocaleString("id-ID")}`;
  };

  return (
    <div
      className="w-[285px] h-[446px] relative group cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Product Image */}
      <div className="relative w-full h-[301px] overflow-hidden">
        <img src={image} alt={name} className="w-full h-full object-cover" />

        {/* Badge */}
        {badge && (
          <div className="absolute top-[24px] right-[24px] w-[48px] h-[48px] rounded-full flex items-center justify-center">
            <div
              className={`w-full h-full rounded-full flex items-center justify-center ${
                badge.type === "discount"
                  ? "bg-furniro-red-accents"
                  : "bg-furniro-green-accents"
              }`}
            >
              <span className="font-poppins text-[16px] font-medium text-white">
                {badge.text}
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
          {originalPrice && (
            <span className="font-poppins text-[16px] text-furniro-gray-4 line-through">
              {formatPrice(originalPrice)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
