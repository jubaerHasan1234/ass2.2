import ReportBody from "./ReportBody";
import ReportHead from "./ReportHead";

export default function AllReport() {
  return (
    <div className="bg-cardbg rounded-lg p-4">
      <div className="reports-container">
        <table className="min-w-full">
          <ReportHead />
          <ReportBody />
        </table>
      </div>
    </div>
  );
}
