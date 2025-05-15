"use state";
import chicken from "../assets/chicken.svg";
import coffee from "../assets/coffee-svgrepo-com.svg";
import fish from "../assets/fish-svgrepo-com.svg";
import grill from "../assets/grill-bbq-svgrepo-com.svg";
import hamburger from "../assets/hamburger.svg";
import pizza from "../assets/pizza.svg";
import sandwich from "../assets/sandwich-svgrepo-com (1).svg";
import submarineSandwich from "../assets/submarine.svg";
import Minus from "../Components/ComponentSvg/Minus";
import Flas from "../Components/ComponentSvg/Plus";
/* items data start */
const itemsData = [
  { svg: hamburger, name: "Hamburger", price: 300, Flas, Minus },
  { svg: chicken, name: "Chicken Nuggets", price: 200, Flas, Minus },
  {
    svg: submarineSandwich,
    name: "Submarine Sandwich",
    price: 400,
    Flas,
    Minus,
  },
  { svg: pizza, name: "Pizza slices", price: 500, Flas, Minus },
  { svg: coffee, name: "Coffee", price: 150, Flas, Minus },
  { svg: fish, name: "Fish", price: 500, Flas, Minus },
  { svg: grill, name: "grill", price: 120, Flas, Minus },
  { svg: sandwich, name: "Sandwich", price: 500, Flas, Minus },
];
/* items data end */
/* th data start */
const thData = ["ID", "Customer Name", "Items", "Amount", "Status", "Action"];
/* th data end */
/* export start */
export { itemsData, thData };
/* export end */
