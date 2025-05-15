import Button from "../../Common/Button";
import TrTag from "../../Common/TrTag";
export default function ReportBody({ customerOrders, setCustomerOrders }) {
  /* handel function start */
  function handelDeliver(id) {
    setCustomerOrders((prev) =>
      prev.map((customer) => {
        if (customer.id === id) {
          return { ...customer, status: "DELIVER" };
        } else {
          return customer;
        }
      })
    );
  }
  function handelDelete(id) {
    setCustomerOrders((prev) => prev.filter((customer) => customer.id !== id));
  }
  /* handel function end */
  return (
    <tbody className="text-sm">
      {/*     <!-- Row 1 --> */}
      {customerOrders.map((customer) => {
        return (
          <TrTag trStyle="border-t border-gray-700" key={customer.id}>
            <td className="py-3">{customer.id}</td>
            <td className="py-3">{customer.name}</td>
            <td className="py-3">{customer.items}</td>
            <td className="py-3">{customer.amount}</td>
            <td className="py-3">
              <span
                className={
                  customer.status === "PENDING"
                    ? `text-red-500`
                    : `text-green-500`
                }
              >
                {customer.status}
              </span>
            </td>
            <td className="py-3">
              <Button
                className="bg-gray-800 hover:bg-red-600 text-xs px-3 py-1 rounded-full mr-1 transition-colors duration-300 cursor-pointer"
                onClick={() => handelDelete(customer.id)}
              >
                Delete
              </Button>
              {customer.status === "PENDING" ? (
                <Button
                  className="bg-gray-800 hover:bg-green-600 text-xs px-3 py-1 rounded-full transition-colors duration-300 cursor-pointer"
                  onClick={() => handelDeliver(customer.id)}
                >
                  DELIVER
                </Button>
              ) : (
                false
              )}
            </td>
          </TrTag>
        );
      })}
    </tbody>
  );
}
