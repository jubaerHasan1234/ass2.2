"use state";
import chicken from "../assets/chicken.svg";
import coffee from "../assets/coffee-svgrepo-com.svg";
import fish from "../assets/fish-svgrepo-com.svg";
import grill from "../assets/grill-bbq-svgrepo-com.svg";
import hamburger from "../assets/hamburger.svg";
import pizza from "../assets/pizza.svg";
import sandwich from "../assets/sandwich-svgrepo-com (1).svg";
import submarineSandwich from "../assets/submarine.svg";
/* items data start */
const itemsData = [
  {
    svg: hamburger,
    name: "Hamburger",
    price: 300,
    position: true,
    id: Math.floor(1000 + Math.random() * 9000),
  },
  {
    svg: chicken,
    name: "Chicken Nuggets",
    price: 200,
    position: true,
    id: Math.floor(1000 + Math.random() * 9000),
  },
  {
    svg: submarineSandwich,
    name: "Submarine Sandwich",
    price: 400,
    position: true,
    id: Math.floor(1000 + Math.random() * 9000),
  },
  {
    svg: pizza,
    name: "Pizza slices",
    price: 500,
    position: true,
    id: Math.floor(1000 + Math.random() * 9000),
  },
  {
    svg: coffee,
    name: "Coffee",
    price: 150,
    position: true,
    id: Math.floor(1000 + Math.random() * 9000),
  },
  {
    svg: fish,
    name: "Fish",
    price: 500,
    position: true,
    id: Math.floor(1000 + Math.random() * 9000),
  },
  {
    svg: grill,
    name: "grill",
    price: 120,
    position: true,
    id: Math.floor(1000 + Math.random() * 9000),
  },
  {
    svg: sandwich,
    name: "Sandwich",
    price: 500,
    position: true,
    id: Math.floor(1000 + Math.random() * 9000),
  },
];
/* items data end */
/* th data start */
const thData = ["ID", "Customer Name", "Items", "Amount", "Status", "Action"];
/* th data end */
/* export start */
export { itemsData, thData };
/* export end */
