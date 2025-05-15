export default function CustomerName({ onCustomerNamer, customer }) {
  function handelChange(listen) {
    onCustomerNamer({ ...customer, name: listen.target.value });
  }
  return (
    <div className="mb-4">
      <label className="block text-sm font-medium mb-2">Customer Name</label>
      <input
        type="text"
        className="w-full bg-gray-700 bg-opacity-50 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-300"
        value={customer.name}
        onChange={handelChange}
      />
    </div>
  );
}
