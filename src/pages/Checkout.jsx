import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

const Checkout = () => {

const { cart, totalPrice } = useContext(CartContext);
const navigate = useNavigate();

const [address, setAddress] = useState("");
const [payment, setPayment] = useState("COD");

const handleOrder = () => {

if(!address){
alert("Please enter address");
return;
}

alert("Order Placed Successfully");

navigate("/tracking");

};

return (

<div className="max-w-6xl mx-auto p-4">

<h1 className="text-2xl font-bold mb-6">
Checkout
</h1>

<div className="grid md:grid-cols-2 gap-6">

{/* Left Section */}

<div className="space-y-6">

{/* Address */}

<div className="bg-white p-4 shadow rounded-lg">

<h2 className="font-semibold mb-2">
Delivery Address
</h2>

<textarea
placeholder="Enter your address"
value={address}
onChange={(e)=>setAddress(e.target.value)}
className="w-full border p-2 rounded"
rows="3"
/>

</div>

{/* Payment */}

<div className="bg-white p-4 shadow rounded-lg">

<h2 className="font-semibold mb-2">
Payment Method
</h2>

<div className="space-y-2">

<label className="flex gap-2">
<input
type="radio"
value="COD"
checked={payment==="COD"}
onChange={(e)=>setPayment(e.target.value)}
/>
Cash on Delivery
</label>

<label className="flex gap-2">
<input
type="radio"
value="UPI"
checked={payment==="UPI"}
onChange={(e)=>setPayment(e.target.value)}
/>
UPI Payment
</label>

<label className="flex gap-2">
<input
type="radio"
value="Card"
checked={payment==="Card"}
onChange={(e)=>setPayment(e.target.value)}
/>
Credit / Debit Card
</label>

</div>

</div>

</div>

{/* Right Section */}

<div className="bg-white p-4 shadow rounded-lg">

<h2 className="font-semibold mb-4">
Order Summary
</h2>

<div className="space-y-3">

{cart.map((item)=>(
<div
key={item.id}
className="flex justify-between"
>

<span>
{item.name} x {item.qty}
</span>

<span>
₹{item.price * item.qty}
</span>

</div>
))}

</div>

<hr className="my-4"/>

<div className="flex justify-between font-bold text-lg">
<span>Total</span>
<span>₹{totalPrice}</span>
</div>

<button
onClick={handleOrder}
className="w-full mt-4 bg-red-500 text-white py-2 rounded-lg hover:bg-red-600"
>
Place Order
</button>

</div>

</div>

</div>

);

};

export default Checkout;