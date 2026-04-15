import { useOutletContext } from "react-router-dom";


import FoodList from "../components/FoodList";
import HeroBanner from "../components/HeroBanner"

const Home = () => {

const { category, search } = useOutletContext();

return (
<div>


<HeroBanner />

<FoodList 
category={category}
search={search}
/>

</div>
);

};

export default Home;