import { useState } from "react";
import { useNavigate } from "react-router";
import { Upload, FileSpreadsheet, CheckCircle, X } from "lucide-react";
import Papa from "papaparse";
import * as XLSX from "xlsx";

export default function UploadData() {
  const navigate = useNavigate();
  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState<File | null>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      setFile(droppedFile);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
    }
  };

  const handleAnalyze = () => {
    if (file) {
      if (file.name.toLowerCase().endsWith('.csv')) {
        Papa.parse(file, {
          header: false,
          skipEmptyLines: true,
          complete: (results) => {
            const aoa = results.data as any[][];
            let headerRowIndex = 0;
            
            for (let i = 0; i < Math.min(20, aoa.length); i++) {
               const row = aoa[i] || [];
               const validColumns = row.filter((cell: any) => cell !== undefined && cell !== null && String(cell).trim() !== "").length;
               const rowStr = row.join("").toLowerCase();
               
               if (validColumns >= 3 && (rowStr.includes("produk") || rowStr.includes("nama") || rowStr.includes("harga") || rowStr.includes("jumlah") || rowStr.includes("pesanan") || rowStr.includes("qty") || rowStr.includes("omset") || rowStr.includes("biaya"))) {
                   headerRowIndex = i;
                   break;
               }
            }

            const headers = aoa[headerRowIndex] || [];
            const json: any[] = [];
            for (let i = headerRowIndex + 1; i < aoa.length; i++) {
                const row = aoa[i] || [];
                const obj: any = {};
                let hasData = false;
                headers.forEach((h: string, idx: number) => {
                    if (h) {
                        obj[h] = row[idx] !== undefined ? row[idx] : "";
                        if (row[idx] !== undefined && row[idx] !== "") hasData = true;
                    }
                });
                if (hasData) json.push(obj);
            }

            if (json && json.length > 0) {
              navigate("/dashboard/analysis", { state: { parsedData: json } });
            } else {
              alert("File CSV kosong atau tidak memiliki data yang dapat dibaca.");
            }
          },
          error: (error) => {
            console.error("Error parsing CSV:", error);
            alert("Gagal membaca file CSV. Pastikan formatnya benar.");
          }
        });
      } else if (file.name.toLowerCase().endsWith('.xlsx') || file.name.toLowerCase().endsWith('.xls')) {
        const reader = new FileReader();
        reader.onload = (e) => {
          try {
            const data = e.target?.result;
            const workbook = XLSX.read(data, { type: "binary" });
            const sheetName = workbook.SheetNames[0];
            const worksheet = workbook.Sheets[sheetName];
            
            // Read as array of arrays to find the actual header row
            const aoa = XLSX.utils.sheet_to_json(worksheet, { header: 1 }) as any[][];
            
            let headerRowIndex = 0;
            // Search first 20 rows for something that looks like a header
            for (let i = 0; i < Math.min(20, aoa.length); i++) {
               const row = aoa[i] || [];
               const validColumns = row.filter((cell: any) => cell !== undefined && cell !== null && String(cell).trim() !== "").length;
               const rowStr = row.join("").toLowerCase();
               
               if (validColumns >= 3 && (rowStr.includes("produk") || rowStr.includes("nama") || rowStr.includes("harga") || rowStr.includes("jumlah") || rowStr.includes("pesanan") || rowStr.includes("qty") || rowStr.includes("omset") || rowStr.includes("biaya"))) {
                   headerRowIndex = i;
                   break;
               }
            }

            const headers = aoa[headerRowIndex] || [];
            const json: any[] = [];
            for (let i = headerRowIndex + 1; i < aoa.length; i++) {
                const row = aoa[i] || [];
                const obj: any = {};
                let hasData = false;
                headers.forEach((h: string, idx: number) => {
                    if (h) {
                        obj[h] = row[idx] !== undefined ? row[idx] : "";
                        if (row[idx] !== undefined && row[idx] !== "") hasData = true;
                    }
                });
                if (hasData) json.push(obj);
            }
            
            if (json && json.length > 0) {
              navigate("/dashboard/analysis", { state: { parsedData: json } });
            } else {
              alert("File Excel kosong atau tidak memiliki data yang dapat dibaca.");
            }
          } catch (error) {
            console.error("Error parsing Excel:", error);
            alert("Gagal membaca file Excel. Pastikan formatnya benar.");
          }
        };
        reader.onerror = (error) => {
          console.error("Error reading file:", error);
          alert("Gagal membaca file.");
        };
        reader.readAsBinaryString(file);
      } else {
        alert("Format file tidak didukung. Harap unggah file .csv atau .xlsx");
      }
    }
  };

  return (
    <div className="p-8 transition-colors duration-300">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Unggah Data Penjualan Anda</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          Unggah data ekspor marketplace atau file Excel Anda untuk memulai analisis bertenaga AI.
        </p>

        {/* Drag and Drop Area */}
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`border-2 border-dashed rounded-xl p-12 text-center transition-colors duration-300 ${
            isDragging ? "border-blue-500 bg-blue-50 dark:bg-blue-900/30" : "border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800"
          }`}
        >
          <Upload className={`w-16 h-16 mx-auto mb-4 ${isDragging ? "text-blue-600 dark:text-blue-400" : "text-gray-400 dark:text-gray-500"}`} />
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Tarik dan lepas file Anda di sini</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">atau</p>
          <label className="inline-block">
            <input type="file" onChange={handleFileSelect} accept=".csv,.xlsx,.xls" className="hidden" />
            <span className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors cursor-pointer inline-block font-medium">
              Pilih File
            </span>
          </label>
        </div>

        {/* Supported Files */}
        <div className="mt-6 bg-gray-50 dark:bg-slate-800/50 rounded-lg p-6 transition-colors duration-300">
          <h4 className="font-bold text-gray-900 dark:text-white mb-3">File yang Didukung:</h4>
          <div className="grid grid-cols-2 gap-3">
            <FileType name="CSV" />
            <FileType name="Excel (.xlsx)" />
            <FileType name="Ekspor Shopee" />
            <FileType name="Ekspor Tokopedia" />
            <FileType name="Ekspor TikTok Shop" />
            <FileType name="Ekspor Shopify" />
          </div>
        </div>

        {/* File Preview */}
        {file && (
          <div className="mt-6 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg p-6 transition-colors duration-300">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-bold text-gray-900 dark:text-white">File yang Dipilih:</h4>
              <button onClick={() => setFile(null)} className="text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex items-center gap-4">
              <FileSpreadsheet className="w-12 h-12 text-green-600 dark:text-green-500" />
              <div className="flex-1">
                <p className="font-medium text-gray-900 dark:text-white">{file.name}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">{(file.size / 1024).toFixed(2)} KB</p>
              </div>
              <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-500" />
            </div>
          </div>
        )}

        {/* Analyze Button */}
        {file && (
          <button
            onClick={handleAnalyze}
            className="w-full mt-6 bg-blue-600 text-white py-4 rounded-lg hover:bg-blue-700 transition-colors text-lg font-medium"
          >
            Mulai Analisis AI
          </button>
        )}
      </div>
    </div>
  );
}

function FileType({ name }: { name: string }) {
  return (
    <div className="flex items-center gap-2">
      <CheckCircle className="w-4 h-4 text-green-600 dark:text-green-500" />
      <span className="text-gray-700 dark:text-gray-300">{name}</span>
    </div>
  );
}
