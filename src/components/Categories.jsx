const categories = [
  "All",
  "Pizza",
  "Burger",
  "Sides",
  "Drinks",
  "Dessert"
];

const Categories = ({ setCategory }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-4 flex gap-4 overflow-x-auto">

      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => setCategory(cat)}
          className="bg-white shadow-md px-4 py-2 rounded-lg hover:bg-red-500 hover:text-white transition"
        >
          {cat}
        </button>
      ))}

    </div>
  );
};

export default Categories;