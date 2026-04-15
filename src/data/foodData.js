import margherita from "../assets/MargheritaPizza.png";
import farmhouse from "../assets/FarmhousePizza.png";
import pepperoni from "../assets/PepperoniPizza.png";
import vegBurger from "../assets/VegBurger.png";
import chickenBurger from "../assets/ChickenBurger.png";
import frenchFries from "../assets/FrenchFries.png";
import cheesyFries from "../assets/CheesyFries.png";
import coke from "../assets/Coke.png";
import coldCoffee from "../assets/ColdCoffee.png";
import chocolateCake from "../assets/ChocolateCake.png";
import iceCream from "../assets/IceCreamSundae.png";
import ChocolateIceCreamSundae from "../assets/ChocolateIceCreamSundae.png";


const foodData = [
  {
    id: 1,
    name: "Margherita Pizza",
    price: 199,
    category: "Pizza",
    rating: 4.5,
    popular: true,
    image: margherita
  },
  {
    id: 2,
    name: "Farmhouse Pizza",
    price: 299,
    category: "Pizza",
    rating: 4.7,
    popular: true,
    image: farmhouse
  },
  {
    id: 3,
    name: "Pepperoni Pizza",
    price: 349,
    category: "Pizza",
    rating: 4.6,
    popular: true,
    image: pepperoni
  },
  {
    id: 4,
    name: "Veg Burger",
    price: 129,
    category: "Burger",
    rating: 4.3,
    popular: false,
    image: vegBurger
  },
  {
    id: 5,
    name: "Chicken Burger",
    price: 179,
    category: "Burger",
    rating: 4.6,
    popular: true,
    image: chickenBurger
  },
  {
    id: 6,
    name: "French Fries",
    price: 99,
    category: "Sides",
    rating: 4.2,
    popular: true,
    image: frenchFries
  },
  {
    id: 7,
    name: "Cheesy Fries",
    price: 149,
    category: "Sides",
    rating: 4.4,
    popular: true,
    image: cheesyFries
  },
  {
    id: 8,
    name: "Coke",
    price: 60,
    category: "Drinks",
    rating: 4.1,
    popular: false,
    image: coke
  },
  {
    id: 9,
    name: "Cold Coffee",
    price: 120,
    category: "Drinks",
    rating: 4.5,
    popular: true,
    image: coldCoffee
  },
  {
    id: 10,
    name: "Chocolate Cake",
    price: 199,
    category: "Dessert",
    rating: 4.8,
    popular: true,
    image: chocolateCake
  },
  {
  id: 11,
  name: "Ice Cream Sundae",
  price: 149,
  category: "Dessert",
  rating: 4.6,
  popular: true,
  image: iceCream
},
{
  id: 12,
  name: "Chocolate Ice Cream Sundae",
  price: 149,
  category: "Dessert",
  rating: 4.6,
  popular: true,
  image: ChocolateIceCreamSundae
}
];

export default foodData;