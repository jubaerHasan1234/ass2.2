import { useState } from "react";

import Create from "./Create";
import SummaryAndReports from "./SummaryAndReports/SummaryAndReports";

export default function MainContent() {
  // const [orders, setOrders] = useState(true);
  // console.log(orders);

  const [orders, setOrders] = useState([]);
  console.log(orders, setOrders);

  // function handel(value) {
  //   setOrders(value);
  // }
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6 flex-grow">
      <Create />
      <SummaryAndReports />
    </div>
  );
}
