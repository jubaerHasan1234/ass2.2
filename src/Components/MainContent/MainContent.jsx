import { useState } from "react";

import { itemsData as items } from "../../data/data";
import Create from "./Create";
import SummaryAndReports from "./SummaryAndReports/SummaryAndReports";

export default function MainContent() {
  /* initial value start */
  const initialCustomer = {
    id: Math.floor(Math.random() * 9000) + 1000,
    name: "",
    items: 0,
    amount: 0,
    status: "PENDING",
  };
  /* initial value end */
  const [customerOrders, setCustomerOrders] = useState([]);
  const [customer, setCustomer] = useState(initialCustomer);
  const [itemsData, setItemsData] = useState([...items]);
  /* handel function start */
  function handelSubmit(customer) {
    if (customer.name && customer.items) {
      setCustomerOrders([...customerOrders, customer]);
      setCustomer({ ...initialCustomer });
      setItemsData((prev) =>
        prev.map((item) => {
          if (item.position) {
            return item;
          } else {
            return { ...item, position: true };
          }
        })
      );
    }
  }

  /* handel function end */

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6 flex-grow">
      <Create
        onSubmit={handelSubmit}
        setCustomer={setCustomer}
        customer={customer}
        itemsData={itemsData}
        setItemsData={setItemsData}
      />
      <SummaryAndReports
        customerOrders={customerOrders}
        setCustomerOrders={setCustomerOrders}
      />
    </div>
  );
}
