import { useState } from "react";
import { Download } from "lucide-react";
import Button from "../../../components/ui/Button";
import { notify } from "../../../lib/toast";
import { downloadHospitalReportPdf } from "../utils/generateReportPdf";

export default function ExportReportButton({ reportData }) {
  const [exporting, setExporting] = useState(false);

  async function handleExport() {
    setExporting(true);
    try {
      await downloadHospitalReportPdf(reportData);
      notify.success("Report exported as PDF.");
    } catch {
      notify.error("Couldn't generate the report. Please try again.");
    } finally {
      setExporting(false);
    }
  }

  return (
    <Button variant="primary" icon={Download} loading={exporting} onClick={handleExport}>
      Export Report
    </Button>
  );
}
