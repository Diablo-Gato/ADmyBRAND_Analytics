'use client'

import { Button } from "../../../components/ui/button"
import { DownloadIcon } from "lucide-react"
import * as XLSX from 'xlsx'
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'

type Props = {
  data: any[] // Accepts array of objects (table rows)
  fileName?: string
}

export default function DataTableExport({ data, fileName = "table_data" }: Props) {

  const exportCSV = () => {
    const worksheet = XLSX.utils.json_to_sheet(data)
    const workbook = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1")
    XLSX.writeFile(workbook, `${fileName}.csv`)
  }

  const exportPDF = () => {
    const doc = new jsPDF()
    const tableColumn = Object.keys(data[0] || {})
    const tableRows = data.map((row: any) =>
      tableColumn.map(col => String(row[col]))
    )
    autoTable(doc, {
      head: [tableColumn],
      body: tableRows,
      theme: 'striped'
    })
    doc.save(`${fileName}.pdf`)
  }

  return (
    <div className="flex gap-4 mb-4">
      <Button onClick={exportCSV}>
        <DownloadIcon className="mr-2 h-4 w-4" />
        Export CSV
      </Button>
      <Button onClick={exportPDF}>
        <DownloadIcon className="mr-2 h-4 w-4" />
        Export PDF
      </Button>
    </div>
  )
}
