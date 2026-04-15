import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const FoodCard = ({ item }) => {

  const { addToCart } = useContext(CartContext);

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition relative">

      {item.popular && (
        <span className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
          Popular
        </span>
      )}

      <img
        src={item.image}
        alt={item.name}
        className="w-full h-40 object-cover"
      />

      <div className="p-4">
        
        <h3 className="font-semibold text-lg">
          {item.name}
        </h3>

        <div className="flex items-center gap-2 mt-1">
          ⭐ {item.rating}
        </div>

        <div className="flex justify-between items-center mt-2">
          
          <p className="font-bold text-red-500">
            ₹{item.price}
          </p>

          <button
            onClick={() => {
              console.log("Item Added:", item);
              addToCart(item);
            }}
            className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg transition"
          >
            Add
          </button>

        </div>

      </div>

    </div>
  );
};

export default FoodCard;