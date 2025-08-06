"use client";

import { useRef } from "react";
import { Button } from "../../components/ui/button";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import * as XLSX from "xlsx";

export const DataTableExport = ({ data }: { data: any[] }) => {
  const tableRef = useRef<HTMLTableElement>(null);

  const exportToPDF = () => {
    const doc = new jsPDF();
    autoTable(doc, {
      head: [Object.keys(data[0])],
      body: data.map((row) => Object.values(row)),
    });
    doc.save("data_export.pdf");
  };

  const exportToCSV = () => {
    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Data");
    XLSX.writeFile(workbook, "data_export.csv");
  };

  return (
    <div className="flex gap-4 mb-4">
      <Button onClick={exportToCSV}>Export CSV</Button>
      <Button onClick={exportToPDF}>Export PDF</Button>
    </div>
  );
};
