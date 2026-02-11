import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { Document, Packer, Paragraph, Table, TableCell, TableRow, TextRun, WidthType, BorderStyle } from 'docx';
import fileSaver from 'file-saver';

// Handle esm.sh default/module exports gracefully
const saveAs = fileSaver.saveAs || fileSaver;

const formatTitle = (type: 'MASUK' | 'KELUAR') => `Data_Surat_${type}_SMK`;

export const exportToExcel = (data: any[], type: 'MASUK' | 'KELUAR') => {
  const ws = XLSX.utils.json_to_sheet(data);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Data Surat");
  XLSX.writeFile(wb, `${formatTitle(type)}.xlsx`);
};

export const exportToPDF = (data: any[], type: 'MASUK' | 'KELUAR', columns: string[]) => {
  const doc = new jsPDF('landscape');
  
  doc.setFontSize(16);
  doc.text(`Laporan Rekapitulasi Surat ${type === 'MASUK' ? 'Masuk' : 'Keluar'} TU SMK`, 14, 22);
  
  const tableData = data.map(row => Object.values(row));

  autoTable(doc, {
    startY: 30,
    head: [columns],
    body: tableData,
    theme: 'grid',
    styles: { fontSize: 8 },
    headStyles: { fillColor: [51, 65, 85] } // slate-700
  });

  doc.save(`${formatTitle(type)}.pdf`);
};

export const exportToWord = async (data: any[], type: 'MASUK' | 'KELUAR', headers: string[]) => {
  
  const tableRows = [
    new TableRow({
      children: headers.map(header => new TableCell({
        children: [new Paragraph({ children: [new TextRun({ text: header, bold: true })] })],
        shading: { fill: "e2e8f0" },
        margins: { top: 100, bottom: 100, left: 100, right: 100 }
      })),
    }),
    ...data.map(item => new TableRow({
      children: Object.values(item).map(val => new TableCell({
        children: [new Paragraph({ text: String(val) })],
        margins: { top: 100, bottom: 100, left: 100, right: 100 }
      }))
    }))
  ];

  const doc = new Document({
    sections: [{
      properties: {},
      children: [
        new Paragraph({
          children: [
            new TextRun({ text: `Laporan Data Surat ${type === 'MASUK' ? 'Masuk' : 'Keluar'} SMK`, bold: true, size: 28 })
          ],
          spacing: { after: 400 }
        }),
        new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          borders: {
            top: { style: BorderStyle.SINGLE, size: 1 },
            bottom: { style: BorderStyle.SINGLE, size: 1 },
            left: { style: BorderStyle.SINGLE, size: 1 },
            right: { style: BorderStyle.SINGLE, size: 1 },
            insideHorizontal: { style: BorderStyle.SINGLE, size: 1 },
            insideVertical: { style: BorderStyle.SINGLE, size: 1 },
          },
          rows: tableRows,
        })
      ],
    }]
  });

  const blob = await Packer.toBlob(doc);
  saveAs(blob, `${formatTitle(type)}.docx`);
};
