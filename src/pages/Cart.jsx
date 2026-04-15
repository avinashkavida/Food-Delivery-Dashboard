import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

const Cart = () => {

const {
  cart,
  removeFromCart,
  increaseQty,
  decreaseQty,
  totalPrice
} = useContext(CartContext);

return (
<div className="max-w-6xl mx-auto p-4">

<h2 className="text-2xl font-bold mb-4">
Your Cart
</h2>

{cart.length === 0 ? (
<p>Your cart is empty</p>
) : (

<div>

<div className="space-y-4">

{cart.map((item) => (

<div
key={item.id}
className="flex justify-between items-center bg-white p-4 rounded-lg shadow"
>

<div className="flex items-center gap-4">

<img
src={item.image}
className="w-20 h-20 object-cover rounded"
/>

<div>
<h3 className="font-semibold">
{item.name}
</h3>

<p>₹{item.price}</p>

<div className="flex gap-2 mt-2">

<button
onClick={()=>decreaseQty(item.id)}
className="px-2 bg-gray-200 rounded"
>
-
</button>

<span>{item.qty}</span>

<button
onClick={()=>increaseQty(item.id)}
className="px-2 bg-gray-200 rounded"
>
+
</button>

</div>

</div>

</div>

<div>

<p className="font-bold mb-2">
₹{item.price * item.qty}
</p>

<button
onClick={() => removeFromCart(item.id)}
className="bg-red-500 text-white px-3 py-1 rounded"
>
Remove
</button>

</div>

</div>

))}

</div>

{/* Total Section */}

<div className="mt-6 bg-white p-4 shadow rounded-lg">

<div className="flex justify-between text-xl font-bold">

<span>Total</span>

<span>₹{totalPrice}</span>

</div>

<Link to="/checkout">

<button className="w-full mt-4 bg-red-500 text-white py-2 rounded-lg hover:bg-red-600">
Proceed to Checkout
</button>

</Link>

</div>

</div>

)}

</div>
);
};

export default Cart;