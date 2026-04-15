import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { FaUser, FaEnvelope } from "react-icons/fa";

const Login = () => {

const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [error, setError] = useState("");

const { login } = useContext(AuthContext);
const navigate = useNavigate();

const handleLogin = () => {

if(!name || !email){
setError("All fields are required");
return;
}

login({ name, email });

navigate("/");

};

return (

<div className="max-w-md mx-auto mt-20 bg-white p-6 shadow-lg rounded-lg">

<h2 className="text-2xl font-bold mb-6 text-center">
Login
</h2>

{error && (
<p className="text-red-500 text-sm mb-3">
{error}
</p>
)}

{/* Name */}
<div className="relative mb-4">
<FaUser className="absolute left-3 top-3 text-gray-400"/>
<input
type="text"
placeholder="Enter your name"
value={name}
onChange={(e)=>setName(e.target.value)}
className="w-full border pl-10 p-2 rounded"
/>
</div>

{/* Email */}
<div className="relative mb-4">
<FaEnvelope className="absolute left-3 top-3 text-gray-400"/>
<input
type="email"
placeholder="Enter your email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
className="w-full border pl-10 p-2 rounded"
/>
</div>

<button
onClick={handleLogin}
className="w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded transition"
>
Login
</button>

</div>

);

};

export default Login;