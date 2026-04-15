import { useState, useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

import {
FaPizzaSlice,
FaHamburger,
FaIceCream,
FaCoffee,
FaUtensils,
FaFire
} from "react-icons/fa";

import {
FaMapMarkerAlt,
FaShoppingCart,
FaUser,
FaTag,
FaSearch
} from "react-icons/fa";


const Navbar = ({ category, setCategory, setSearch }) => {

const [location] = useState("Hyderabad");
const { cart } = useContext(CartContext);

return (

<div className="bg-white shadow-md sticky top-0 z-50">

{/* Top Navbar */}
<div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">

{/* Left */}
<div className="flex items-center gap-6">

<Link to="/">
<h1 className="text-2xl font-bold text-red-600 cursor-pointer">
FoodExpress
</h1>
</Link>

<div className="hidden md:block">
<p className="text-xs text-gray-500">Delivery to</p>
<p className="font-semibold text-gray-800 flex items-center gap-1">
<FaMapMarkerAlt className="text-red-500"/>
{location}
</p>
</div>

</div>


{/* Search */}
<div className="hidden lg:flex flex-1 mx-10 relative">
<FaSearch className="absolute left-3 top-3 text-gray-400"/>

<input
type="text"
placeholder="Search for pizza, burgers..."
onChange={(e)=>setSearch(e.target.value)}
className="w-full border rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
/>

</div>


{/* Right */}
<div className="flex items-center gap-4">

<button className="hidden md:flex items-center gap-2 text-gray-700 font-medium">
<FaTag />
Offers
</button>

<Link to="/login">
<button className="hidden md:flex items-center gap-2 text-gray-700 font-medium">
<FaUser />
Login
</button>
</Link>

<Link to="/cart" className="relative">

<button className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition flex items-center gap-2">
<FaShoppingCart />
Cart
</button>

{cart.length > 0 && (
<span className="absolute -top-2 -right-2 bg-black text-white text-xs px-2 py-1 rounded-full">
{cart.length}
</span>
)}

</Link>

</div>

</div>


{/* Category Bar */}
<div className="border-t bg-white sticky top-16 z-40 shadow-sm">

<div className="max-w-7xl mx-auto px-4 py-2 flex gap-4 overflow-x-auto">

<button
onClick={() => setCategory("Pizza")}
className={`flex items-center gap-2 px-4 py-2 rounded-full font-medium whitespace-nowrap
${category === "Pizza"
? "bg-red-500 text-white"
: "bg-gray-100 hover:bg-red-100"}`}
>
<FaPizzaSlice />
Pizza
</button>


<button
onClick={() => setCategory("Burger")}
className={`flex items-center gap-2 px-4 py-2 rounded-full font-medium whitespace-nowrap
${category === "Burger"
? "bg-red-500 text-white"
: "bg-gray-100 hover:bg-red-100"}`}
>
<FaHamburger />
Burger
</button>


<button
onClick={() => setCategory("Sides")}
className={`flex items-center gap-2 px-4 py-2 rounded-full font-medium whitespace-nowrap
${category === "Sides"
? "bg-red-500 text-white"
: "bg-gray-100 hover:bg-red-100"}`}
>
<FaUtensils />
Sides
</button>


<button
onClick={() => setCategory("Drinks")}
className={`flex items-center gap-2 px-4 py-2 rounded-full font-medium whitespace-nowrap
${category === "Drinks"
? "bg-red-500 text-white"
: "bg-gray-100 hover:bg-red-100"}`}
>
<FaCoffee />
Drinks
</button>


<button
onClick={() => setCategory("Dessert")}
className={`flex items-center gap-2 px-4 py-2 rounded-full font-medium whitespace-nowrap
${category === "Dessert"
? "bg-red-500 text-white"
: "bg-gray-100 hover:bg-red-100"}`}
>
<FaIceCream />
Dessert
</button>


<button
onClick={() => setCategory("All")}
className={`flex items-center gap-2 px-4 py-2 rounded-full font-medium whitespace-nowrap
${category === "All"
? "bg-red-500 text-white"
: "bg-gray-100 hover:bg-red-100"}`}
>
<FaFire />
All
</button>

</div>

</div>

</div>

);

};

export default Navbar;