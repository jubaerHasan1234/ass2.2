import Report from "./Report";
import SummaryOrder from "./SummaryOrder";

export default function SummaryAndReports({
  customerOrders,
  setCustomerOrders,
}) {
  return (
    <div className="md:col-span-2 h-[calc(100vh_-_130px)]">
      {/* Order Summary  */}

      <SummaryOrder customerOrders={customerOrders} />
      {/* Order Reports */}
      <Report
        customerOrders={customerOrders}
        setCustomerOrders={setCustomerOrders}
      />
    </div>
  );
}
