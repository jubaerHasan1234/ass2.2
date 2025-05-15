import HTwo from "../../Common/HTwo";
import CustomDiv from "./CustomDiv";

export default function SummaryOrder({ customerOrders }) {
  return (
    <div>
      <HTwo h2Style="text-xl font-bold mb-4">Order Summary</HTwo>
      <div className="grid grid-cols-3 gap-4 mb-6">
        {/*  Total Orders */}
        <CustomDiv
          numberStyle={"text-5xl font-bold text-yellow-500 mb-2"}
          number={customerOrders.length}
          string={"Total Order"}
          stringStyle={
            "bg-yellow-800 bg-opacity-50 text-yellow-200 text-xs font-medium px-3 py-1 rounded-full inline-block"
          }
        />
        {/* Pending Orders */}
        <CustomDiv
          numberStyle={"text-5xl font-bold text-red-500 mb-2"}
          number={
            customerOrders.filter((customer) => customer.status === "PENDING")
              .length
          }
          string={"Pending"}
          stringStyle={
            "bg-red-800 bg-opacity-50 text-red-200 text-xs font-medium px-3 py-1 rounded-full inline-block"
          }
        />
        {/* Delivered Orders */}
        <CustomDiv
          numberStyle={"text-5xl font-bold text-green-500 mb-2"}
          number={
            customerOrders.filter((customer) => customer.status === "DELIVER")
              .length
          }
          string={"Delivered"}
          stringStyle={
            "bg-green-800 bg-opacity-50 text-green-200 text-xs font-medium px-3 py-1 rounded-full inline-block"
          }
        />
      </div>
    </div>
  );
}
