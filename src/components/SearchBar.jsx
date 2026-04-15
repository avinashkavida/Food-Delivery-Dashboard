const SearchBar = ({ setSearch }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 mt-4">
      
      <input
        type="text"
        placeholder="Search food..."
        onChange={(e) => setSearch(e.target.value)}
        className="w-full p-3 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-red-400"
      />

    </div>
  );
};

export default SearchBar;