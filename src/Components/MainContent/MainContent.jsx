import { useState } from "react";
import Create from "./Create";
import SummaryAndReports from "./SummaryAndReports/SummaryAndReports";

export default function MainContent() {
  const [customerOrders, setCustomerOrders] = useState([]);
  console.log(customerOrders);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6 flex-grow">
      <Create />
      <SummaryAndReports />
    </div>
  );
}
