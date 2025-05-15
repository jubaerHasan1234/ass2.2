import Button from "../Common/Button";
import HTwo from "../Common/HTwo";
import CustomerName from "./CustomerName";
import Items from "./Items";

export default function Create({
  onSubmit,
  setCustomer,
  customer,
  itemsData,
  setItemsData,
}) {
  return (
    <div className="bg-cardbg rounded-lg p-6 h-[calc(100vh_-_130px)]">
      <HTwo h2Style="text-xl font-bold mb-1">CREATE ORDER</HTwo>
      <p className="text-gray-400 text-sm mb-4 ">
        Accurately fulfill customer orders based on a precise understanding of
        their requirements.
      </p>
      <CustomerName onCustomerNamer={setCustomer} customer={customer} />
      <Items
        onItem={setCustomer}
        itemsData={itemsData}
        setItemsData={setItemsData}
      />
      <Button
        buttonStyle="w-full bg-primary hover:bg-opacity-90 text-white font-medium py-3 rounded-full transition-all duration-300 hover:shadow-lg transform hover:-translate-y-1 cursor-pointer"
        onClick={() => onSubmit(customer)}
      >
        Place Order (BDT {customer.amount})
      </Button>
    </div>
  );
}
