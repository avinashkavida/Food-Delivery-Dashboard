import pizzaBanner from "../assets/banner-pizza.png";
import burgerBanner from "../assets/banner-burger.png";
import deliveryBanner from "../assets/banner-delivery.png";

const bannerData = [
  {
    id: 1,
    title: "🍕 Buy 1 Get 1 Free",
    description: "On all medium pizzas",
    button: "Order Now",
    image: pizzaBanner,
    bg: "bg-red-500"
  },
  {
    id: 2,
    title: "🍔 Combo Offers",
    description: "Starting from ₹199",
    button: "View Deals",
    image: burgerBanner,
    bg: "bg-yellow-400 text-black"
  },
  {
    id: 3,
    title: "🚚 Free Delivery",
    description: "On orders above ₹299",
    button: "Order Now",
    image: deliveryBanner,
    bg: "bg-green-500"
  }
];

const HeroBanner = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 mt-5">

      <div className="grid md:grid-cols-3 gap-4">

        {bannerData.map((banner) => (

          <div
            key={banner.id}
            className="relative rounded-xl overflow-hidden shadow-lg group"
          >

            <img
              src={banner.image}
              alt="Offer"
              className="w-full h-48 object-cover group-hover:scale-110 transition duration-500"
            />

            <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/30 text-white p-6">

              <h2 className="text-xl font-bold">
                {banner.title}
              </h2>

              <p className="mt-2">
                {banner.description}
              </p>

              <button
                className={`mt-4 px-4 py-2 rounded-lg font-semibold ${banner.bg}`}
              >
                {banner.button}
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
};

export default HeroBanner;