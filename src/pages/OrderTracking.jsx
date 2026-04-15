import { useState, useEffect } from "react";

const OrderTracking = () => {

const [status, setStatus] = useState(1);

useEffect(() => {

const timer1 = setTimeout(()=>setStatus(2),3000);
const timer2 = setTimeout(()=>setStatus(3),6000);
const timer3 = setTimeout(()=>setStatus(4),9000);

return ()=>{
clearTimeout(timer1)
clearTimeout(timer2)
clearTimeout(timer3)
}

},[])

const steps = [
"Order Placed",
"Preparing Food",
"Out for Delivery",
"Delivered"
]

return (

<div className="max-w-5xl mx-auto p-4">

<h1 className="text-2xl font-bold mb-6">
Order Tracking
</h1>

{/* Progress Bar */}

<div className="flex justify-between items-center mb-8">

{steps.map((step,index)=>(

<div key={index} className="flex-1 text-center">

<div
className={`w-10 h-10 mx-auto rounded-full flex items-center justify-center text-white
${status >= index+1 ? "bg-green-500" : "bg-gray-300"}
`}
>
{index+1}
</div>

<p className="mt-2 text-sm">
{step}
</p>

</div>

))}

</div>

{/* Progress Line */}

<div className="relative h-2 bg-gray-200 rounded mb-10">

<div
className="absolute h-2 bg-green-500 rounded transition-all duration-1000"
style={{width:`${(status-1)*33}%`}}
></div>

</div>

{/* Delivery Info */}

<div className="bg-white p-4 shadow rounded-lg space-y-3">

<h2 className="font-semibold text-lg">
Delivery Details
</h2>

<p>
Estimated Delivery Time : 
<span className="font-semibold">
  25 - 30 mins
</span>
</p>

<p>
Delivery Partner : 
<span className="font-semibold">
  Rahul
</span>
</p>

<p>
Contact : 
<span className="font-semibold">
  +91 9876543210
</span>
</p>

</div>

{/* Success Message */}

{status === 4 && (

<div className="mt-6 bg-green-100 text-green-700 p-4 rounded-lg text-center font-semibold">

🎉 Your Order Has Been Delivered

</div>

)}

</div>

);

};

export default OrderTracking;