import { useState } from "react";
import Button from "../Common/Button";
import HTwo from "../Common/HTwo";
import CustomerName from "./CustomerName";
import Items from "./Items";

export default function Create() {
  const [customer, setCustomer] = useState({
    id: Math.floor(1000 + Math.random() * 9000),
    name: "",
    items: 0,
    amount: 0,
    status: "pending",
  });

  console.log(customer);

  return (
    <div className="bg-cardbg rounded-lg p-6 h-[calc(100vh_-_130px)]">
      <HTwo h2Style="text-xl font-bold mb-1">CREATE ORDER</HTwo>
      <p className="text-gray-400 text-sm mb-4">
        Accurately fulfill customer orders based on a precise understanding of
        their requirements.
      </p>
      <CustomerName onCustomerNamer={setCustomer} />
      <Items onItem={setCustomer} />
      <Button buttonStyle="w-full bg-primary hover:bg-opacity-90 text-white font-medium py-3 rounded-full transition-all duration-300 hover:shadow-lg transform hover:-translate-y-1">
        Place Order (BDT {customer.amount})
      </Button>
    </div>
  );
}
