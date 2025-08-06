"use client";

import { CSVLink } from "react-csv";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

interface Props {
  data: any[];
  filename?: string;
}

export default function ExportButtons({ data, filename = "report" }: Props) {
  const headers = Object.keys(data[0] || {});

  const handlePDF = () => {
    const doc = new jsPDF();
    autoTable(doc, {
      head: [headers],
      body: data.map((row) => headers.map((h) => row[h])),
    });
    doc.save(`${filename}.pdf`);
  };

  return (
    <div className="flex gap-4 mt-4">
      <CSVLink
        data={data}
        filename={`${filename}.csv`}
        className="bg-pink-500 text-white px-4 py-2 rounded hover:bg-pink-600"
      >
        Export CSV
      </CSVLink>
      <button
        onClick={handlePDF}
        className="bg-pink-500 text-white px-4 py-2 rounded hover:bg-pink-600"
      >
        Export PDF
      </button>
    </div>
  );
}
