import * as XLSX from "xlsx";

export interface ExcelData {
  columns: string[];
  rows: Record<string, string>[];
}

export async function parseExcel(file: File): Promise<ExcelData> {
  const buffer = await file.arrayBuffer();
  const workbook = XLSX.read(buffer);
  const sheetName = workbook.SheetNames[0];
  const worksheet = workbook.Sheets[sheetName];
  
  const jsonData = XLSX.utils.sheet_to_json<Record<string, unknown>>(worksheet, { header: 1 });
  
  if (jsonData.length === 0) {
    return { columns: [], rows: [] };
  }

  const headers = (jsonData[0] as unknown as unknown[]).map((h) => String(h || ""));
  const rows = jsonData.slice(1).map((row) => {
    const obj: Record<string, string> = {};
    headers.forEach((header, index) => {
      obj[header] = String((row as unknown as unknown[])[index] || "");
    });
    return obj;
  });

  return { columns: headers, rows };
}