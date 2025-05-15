import Report from "./Report";
import SummaryOrder from "./SummaryOrder";

export default function SummaryAndReports() {
  return (
    <div className="md:col-span-2 h-[calc(100vh_-_130px)]">
      {/* Order Summary  */}

      <SummaryOrder />
      {/* Order Reports */}
      <Report />
    </div>
  );
}
