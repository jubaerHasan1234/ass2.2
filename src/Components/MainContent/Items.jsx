import { itemsData } from "../../data/data";
import Item from "./Item";

export default function Items({ onItem }) {
  return (
    <div className="mb-4">
      <label className="block text-sm font-medium mb-2">Choose Items</label>
      <div className="items-container">
        {itemsData.map((item, index) => {
          return (
            <Item
              svg={item.svg}
              name={item.name}
              price={item.price}
              key={index}
              onItem={onItem}
            />
          );
        })}
      </div>
    </div>
  );
}
