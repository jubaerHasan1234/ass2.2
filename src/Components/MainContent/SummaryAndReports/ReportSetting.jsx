import HTwo from "../../Common/HTwo";
import SettingSvg from "../../ComponentSvg/SettingSvg";

export default function ReportSetting({ onCatagori }) {
  return (
    <div className="flex justify-between">
      <HTwo h2Style="text-xl font-bold mb-4">Order Reports</HTwo>

      <div className="flex gap-4 items-center">
        <SettingSvg />
        <select
          className="appearance-none bg-zinc-900 border border-zinc-900 rounded-md  focus:ring-2 focus:ring-orange-600 shadow-sm"
          onChange={(listen) => onCatagori(listen.target.value)}
        >
          <option value={"ALL"}>All</option>
          <option value={"PENDING"}>Pending</option>
          <option value={"DELIVER"}>Delivered</option>
        </select>
      </div>
    </div>
  );
}
