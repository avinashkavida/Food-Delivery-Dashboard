import foodData from "../data/foodData";
import FoodCard from "./FoodCard";

const FoodList = ({ category, search }) => {

 const filteredFood = foodData
  .filter((item) =>
    category === "All"
      ? true
      : item.category === category
  )
  .filter((item) =>
    item.name.toLowerCase().includes(
      (search || "").toLowerCase()
    )
  );

  return (
    <div className="max-w-7xl mx-auto px-4 mt-6">

      <h2 className="text-2xl font-bold mb-4">
        Popular Items
      </h2>

      <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-4">
        {filteredFood.map((item) => (
          <FoodCard key={item.id} item={item} />
        ))}
      </div>

    </div>
  );
};

export default FoodList;