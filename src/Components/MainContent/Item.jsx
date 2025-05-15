import { useState } from "react";
import Button from "../Common/Button";
import Minus from "../ComponentSvg/Minus";
import Plus from "../ComponentSvg/Plus";

export default function Item({ svg, name, price, onItem }) {
  const [item, setItem] = useState(true);

  function handelItem(price) {
    if (item) {
      onItem((prev) => ({
        ...prev,
        amount: prev.amount + price,
        items: prev.items + 1,
      }));
    } else {
      onItem((prev) => ({
        ...prev,
        amount: prev.amount - price,
        items: prev.items - 1,
      }));
    }
    setItem(!item);
  }
  return (
    <div className="bg-gray-700 bg-opacity-30 rounded-md p-3 mb-3 flex justify-between items-center hover:bg-opacity-40 transition-all duration-300">
      <div className="flex items-center">
        <div className="w-12 h-12 flex items-center justify-center mr-3">
          <img src={svg} alt="Hamburger" className="w-10 h-10" />
        </div>
        <div>
          <h3 className="font-medium ">{name}</h3>
          <p className="text-xs text-gray-400">BDT {price}</p>
        </div>
      </div>
      <Button
        buttonStyle="w-8 h-8 bg-gray-800 hover:bg-primary rounded-full flex items-center justify-center transition-colors duration-300 cursor-pointer"
        onClick={() => handelItem(item ? price : price)}
      >
        {item ? <Plus /> : <Minus />}
      </Button>
    </div>
  );
}
