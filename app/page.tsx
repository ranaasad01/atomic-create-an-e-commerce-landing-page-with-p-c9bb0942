import HeroBanner from "@/components/HeroBanner";
import ProductGrid from "@/components/ProductGrid";
import NewsletterSignup from "@/components/NewsletterSignup";
import { Truck, RotateCcw, Shield, Headphones } from 'lucide-react';

const perks = [
  {
    icon: Truck,
    title: "Free Shipping",
    desc: "On all orders over $50. Fast delivery to your door.",
  },
  {
    icon: RotateCcw,
    title: "Easy Returns",
    desc: "30-day hassle-free returns on every purchase.",
  },
  {
    icon: Shield,
    title: "Secure Payments",
    desc: "Your data is protected with 256-bit SSL encryption.",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    desc: "Our team is always here to help you, any time.",
  },
];

const deals = [
  {
    label: "Electronics",
    discount: "Up to 40% off",
    image: "https://securepayments.com/wp-content/uploads/2022/09/Secure-Payments_Logo_Full-Color-01-1.png",
    color: "from-blue-600 to-blue-800",
  },
  {
    label: "Clothing",
    discount: "Up to 30% off",
    image: "https://upload.wikimedia.org/wikipedia/commons/d/d9/Arduino_ftdi_chip-1.jpg",
    color: "from-purple-600 to-purple-800",
  },
  {
    label: "Sports",
    discount: "Up to 35% off",
    image: "https://n.nordstrommedia.com/is/image/nordstrom/WMNS_ADC09F_0126_075.jpeg?width=240&dpr=2&crop=2155.697%3A2694.622%2Coffset-x53.673%2Coffset-y50&trim=0%2C0.101%2C0.335%2C0.193",
    color: "from-green-600 to-green-800",
  },
];

export default function HomePage() {
  return (
    <>
      <HeroBanner />

      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {perks.map((perk) => (
              <div key={perk.title} className="flex items-start gap-3">
                <div className="shrink-0 w-10 h-10 bg-orange-50 rounded-xl flex items-center justify-center">
                  <perk.icon className="w-5 h-5 text-orange-500" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">{perk.title}</p>
                  <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{perk.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="deals" className="bg-gray-50 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-2">
              Hot Deals This Week
            </h2>
            <p className="text-gray-500">Limited-time offers across our most popular categories.</p>
          </div>
          <div className="grid sm:grid-cols-3 gap-5">
            {deals.map((deal) => (
              <div
                key={deal.label}
                className={"relative rounded-2xl overflow-hidden bg-gradient-to-br " + deal.color + " h-44 flex flex-col justify-end p-5 cursor-pointer group"}
              >
                <img
                  src={deal.image}
                  alt={deal.label}
                  className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:opacity-40 group-hover:scale-105 transition-all duration-500"
                />
                <div className="relative z-10">
                  <p className="text-white/80 text-xs font-semibold uppercase tracking-widest mb-1">
                    {deal.label}
                  </p>
                  <p className="text-white text-2xl font-extrabold">{deal.discount}</p>
                  <p className="text-white/70 text-xs mt-1">Shop the sale &rarr;</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProductGrid />

      <NewsletterSignup />
    </>
  );
}
