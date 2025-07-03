import { Trophy, Shield, Truck, Headphones } from "lucide-react";

const features = [
  {
    icon: Trophy,
    title: "High Quality",
    description: "crafted from top materials",
  },
  {
    icon: Shield,
    title: "Warranty Protection",
    description: "Over 2 years",
  },
  {
    icon: Truck,
    title: "Free Shipping",
    description: "Order over 150 $",
  },
  {
    icon: Headphones,
    title: "24 / 7 Support",
    description: "Dedicated support",
  },
];

export const Features = () => {
  return (
    <section className="w-full bg-furniro-beige-light py-[100px]">
      <div className="max-w-[1334px] mx-auto px-4">
        <div className="flex justify-between items-center">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="flex items-center gap-[10px]">
                <div className="w-[60px] h-[60px] flex items-center justify-center">
                  <Icon size={60} className="text-[#242424]" />
                </div>
                <div className="flex flex-col gap-[2px]">
                  <h3 className="font-poppins text-[25px] font-semibold text-[#242424]">
                    {feature.title}
                  </h3>
                  <p className="font-poppins text-[20px] font-medium text-furniro-gray-3">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
