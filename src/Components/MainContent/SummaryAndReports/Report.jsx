import { useState } from "react";
import AllReport from "./AllReport";
import ReportSetting from "./ReportSetting";

export default function Report({ customerOrders, setCustomerOrders }) {
  /* state menegmant start */
  const [catagori, setCatagori] = useState("ALL");

  /* state menegmant end */
  /* handel function start */

  const filterCustomer = customerOrders.filter((customer) => {
    if (customer.status === catagori) {
      return customer;
    } else if (catagori === "ALL") {
      return customer;
    }
  });
  /* handel function end */
  return (
    <div>
      <ReportSetting onCatagori={setCatagori} />
      <AllReport
        customerOrders={filterCustomer}
        setCustomerOrders={setCustomerOrders}
      />
    </div>
  );
}
