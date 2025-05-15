import { thData } from "../../../data/data";
import TrTag from "../../Common/TrTag";

export default function ReportHead() {
  return (
    <thead>
      <TrTag trStyle="text-left text-sm">
        {thData.map((name, index) => (
          <th className="pb-3 font-medium" key={index}>
            {name}
          </th>
        ))}
      </TrTag>
    </thead>
  );
}
