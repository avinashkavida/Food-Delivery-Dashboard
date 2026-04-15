import { useState } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

const Layout = () => {

const [category, setCategory] = useState("All");
const [search, setSearch] = useState("");

return (

<div>

<Navbar
category={category}
setCategory={setCategory}
setSearch={setSearch}
/>

<Outlet context={{ category, search }} />

</div>

);

};

export default Layout;