import { useNavigate } from "react-router";
import { Upload, FileSpreadsheet } from "lucide-react";

export default function EmptyDashboard() {
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-center min-h-screen p-6 bg-gray-50 dark:bg-slate-900 transition-colors duration-300">
      <div className="text-center max-w-md bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700">
        <div className="w-32 h-32 bg-blue-50 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
          <FileSpreadsheet className="w-16 h-16 text-blue-600 dark:text-blue-400" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-3">Belum Ada Data Bisnis</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          Unggah laporan penjualan Anda untuk memulai analisis AI dan temukan wawasan tentang bisnis Anda.
        </p>
        <button
          onClick={() => navigate("/dashboard/upload")}
          className="bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition-colors inline-flex items-center gap-2"
        >
          <Upload className="w-5 h-5" />
          Unggah Data
        </button>
      </div>
    </div>
  );
}
