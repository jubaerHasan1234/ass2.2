import Item from "./Item";

export default function Items({ onItem, itemsData, setItemsData }) {
  return (
    <div className="mb-4">
      <label className="block text-sm font-medium mb-2">Choose Items</label>
      <div className="items-container">
        {itemsData.map((item) => {
          return (
            <Item
              svg={item.svg}
              name={item.name}
              price={item.price}
              key={item.id}
              onItem={onItem}
              position={item.position}
              setItemsData={setItemsData}
              id={item.id}
            />
          );
        })}
      </div>
    </div>
  );
}
