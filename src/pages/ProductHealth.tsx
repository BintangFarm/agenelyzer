import { useState, useEffect } from "react";
import { CheckCircle, AlertTriangle, AlertCircle, TrendingUp, TrendingDown, FileSpreadsheet, Target, Search, ChevronUp, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { collection, getDocs, query, limit } from "firebase/firestore";
import { db } from "../lib/firebase";
import { Link } from "react-router-dom";

export default function ProductHealth() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [hasData, setHasData] = useState(false);
  const [targetRoas, setTargetRoas] = useState<number | string>(5.0);
  const [adSpends, setAdSpends] = useState<Record<string, string>>({});
  const [searchTerm, setSearchTerm] = useState("");
  const [sortConfig, setSortConfig] = useState<{ key: string; direction: "asc" | "desc" } | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const q = query(collection(db, "business_health"), limit(1));
        const snapshot = await getDocs(q);
        if (!snapshot.empty) {
          const docData = snapshot.docs[0].data();
          if (docData.productsData && docData.productsData.length > 0) {
            setData(docData.productsData);
            setHasData(true);
          } else {
            setHasData(false);
          }
        } else {
          setHasData(false);
        }
      } catch (error) {
        console.error("Error fetching product data:", error);
        setHasData(false);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  if (loading) {
    return (
      <div className="p-8 animate-pulse">
        <div className="mb-8">
          <div className="h-8 bg-gray-200 dark:bg-slate-700 rounded w-1/4 mb-2"></div>
          <div className="h-4 bg-gray-200 dark:bg-slate-700 rounded w-1/3"></div>
        </div>
        <div className="h-24 bg-gray-100 dark:bg-slate-800 rounded-xl mb-8"></div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {[1, 2, 3].map((i) => <div key={i} className="h-32 bg-gray-100 dark:bg-slate-800 rounded-xl"></div>)}
        </div>
        <div className="h-[500px] bg-gray-100 dark:bg-slate-800 rounded-xl"></div>
      </div>
    );
  }

  if (!hasData) {
    return (
      <div className="flex items-center justify-center min-h-screen p-6 bg-gray-50 dark:bg-slate-900 transition-colors duration-300">
        <div className="text-center max-w-lg bg-white dark:bg-slate-800 p-10 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700">
          <div className="w-32 h-32 bg-blue-50 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
            <FileSpreadsheet className="w-16 h-16 text-blue-600 dark:text-blue-400" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-3">Belum Ada Analisis Produk</h1>
          <p className="text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
            Halaman analisis produk akan otomatis terisi setelah AI selesai memproses data CSV penjualan Anda.
            <br/><br/>
            Silakan unggah laporan penjualan Anda di menu <strong>Integrasi & Upload Data</strong>.
          </p>
          <Link
            to="/dashboard/upload"
            className="inline-block bg-blue-600 text-white px-8 py-3 rounded-xl hover:bg-blue-700 transition-colors font-medium"
          >
            Menuju Halaman Upload Data
          </Link>
        </div>
      </div>
    );
  }

  const healthyCount = data.filter(p => p.healthScore >= 70).length;
  const warningCount = data.filter(p => p.healthScore >= 50 && p.healthScore < 70).length;
  const criticalCount = data.filter(p => p.healthScore < 50).length;

  const filteredData = data.filter((p) => p.name.toLowerCase().includes(searchTerm.toLowerCase()));

  const sortedData = [...filteredData].sort((a, b) => {
    if (!sortConfig) return 0;
    const { key, direction } = sortConfig;
    if (a[key] < b[key]) return direction === "asc" ? -1 : 1;
    if (a[key] > b[key]) return direction === "asc" ? 1 : -1;
    return 0;
  });

  const totalPages = Math.ceil(sortedData.length / itemsPerPage);
  const paginatedData = sortedData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const handleSort = (key: string) => {
    let direction: "asc" | "desc" = "asc";
    if (sortConfig && sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  const SortHeader = ({ label, sortKey, align = "left", title, widthClass }: { label: string, sortKey: string, align?: "left" | "right" | "center", title?: string, widthClass?: string }) => {
    return (
      <th 
        className={`px-6 py-4 text-sm font-medium text-gray-700 dark:text-gray-300 cursor-pointer hover:bg-gray-100 dark:hover:bg-slate-700/50 transition-colors text-${align} ${widthClass || ""}`}
        onClick={() => handleSort(sortKey)}
        title={title}
      >
        <div className={`flex items-center gap-1 ${align === "right" ? "justify-end" : align === "center" ? "justify-center" : "justify-start"}`}>
          {label}
          {sortConfig?.key === sortKey ? (
            sortConfig.direction === "asc" ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />
          ) : <div className="w-4 h-4 opacity-0"></div>}
        </div>
      </th>
    )
  }

  return (
    <div className="p-8 transition-colors duration-300">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Analisis Kesehatan Produk</h1>
        <p className="text-gray-600 dark:text-gray-400">Wawasan kinerja produk dan profitabilitas bertenaga AI dari data CSV Anda</p>
      </div>

      {/* Target ROAS Config */}
      <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 p-6 shadow-sm mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-colors duration-300">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-50 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
            <Target className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">Pengaturan Simulator ROAS</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">Tentukan target ROAS untuk menghitung batas maksimal anggaran iklan Anda.</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <label className="font-medium text-gray-700 dark:text-gray-300">Target ROAS:</label>
          <div className="relative">
            <input 
              type="number"
              step="0.1"
              value={targetRoas}
              onChange={(e) => setTargetRoas(e.target.value === "" ? "" : Number(e.target.value))}
              className="w-24 pl-3 pr-8 py-2 border border-gray-300 dark:border-slate-600 rounded-lg bg-gray-50 dark:bg-slate-900 text-gray-900 dark:text-white font-bold text-right focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 font-bold">x</span>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800/50 rounded-xl p-6 transition-colors duration-300">
          <div className="flex items-center gap-3 mb-2">
            <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
            <span className="text-green-900 dark:text-green-400 font-bold">Produk Sehat</span>
          </div>
          <p className="text-3xl font-bold text-green-900 dark:text-green-400">{healthyCount}</p>
          <p className="text-sm text-green-700 dark:text-green-500 mt-1">Skor 70-100</p>
        </div>

        <div className="bg-yellow-50 dark:bg-yellow-900/30 border border-yellow-200 dark:border-yellow-800/50 rounded-xl p-6 transition-colors duration-300">
          <div className="flex items-center gap-3 mb-2">
            <AlertTriangle className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
            <span className="text-yellow-900 dark:text-yellow-400 font-bold">Peringatan</span>
          </div>
          <p className="text-3xl font-bold text-yellow-900 dark:text-yellow-400">{warningCount}</p>
          <p className="text-sm text-yellow-700 dark:text-yellow-500 mt-1">Skor 50-69</p>
        </div>

        <div className="bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800/50 rounded-xl p-6 transition-colors duration-300">
          <div className="flex items-center gap-3 mb-2">
            <AlertCircle className="w-6 h-6 text-red-600 dark:text-red-400" />
            <span className="text-red-900 dark:text-red-400 font-bold">Kritis</span>
          </div>
          <p className="text-3xl font-bold text-red-900 dark:text-red-400">{criticalCount}</p>
          <p className="text-sm text-red-700 dark:text-red-500 mt-1">Skor 0-49</p>
        </div>
      </div>

      {/* Table Actions */}
      <div className="flex justify-between items-center mb-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Cari nama produk..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1); // Reset page on search
            }}
            className="pl-10 pr-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none w-full sm:w-64 transition-all shadow-sm"
          />
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 overflow-hidden transition-colors duration-300 shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-slate-900 border-b border-gray-200 dark:border-slate-700 transition-colors duration-300">
              <tr>
                <SortHeader label="Nama Produk" sortKey="name" widthClass="min-w-[350px]" />
                <SortHeader label="Keuntungan" sortKey="profit" align="right" />
                <SortHeader label="Margin" sortKey="margin" align="right" />
                <SortHeader label="Penjualan" sortKey="sales" align="right" />
                <SortHeader label="Skor Kesehatan" sortKey="healthScore" align="center" />
                <th className="text-right px-6 py-4 text-sm font-medium text-gray-700 dark:text-gray-300" title="Break-Even ROAS">BEP ROAS</th>
                <th className="text-right px-6 py-4 text-sm font-medium text-gray-700 dark:text-gray-300">Max Iklan</th>
                <th className="text-right px-6 py-4 text-sm font-medium text-gray-700 dark:text-gray-300">Biaya Iklan (Rp)</th>
                <th className="text-right px-6 py-4 text-sm font-medium text-gray-700 dark:text-gray-300">ROAS Aktual</th>
                <th className="text-center px-6 py-4 text-sm font-medium text-gray-700 dark:text-gray-300">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-slate-700">
              {paginatedData.map((product) => {
                const bepRoas = product.margin > 0 ? (100 / product.margin) : 0;
                // Jika data lama belum ada revenue, hitung perkiraan
                const revenue = product.revenue || (product.margin > 0 ? (product.profit * 100) / product.margin : 0);
                const currentTargetRoas = Number(targetRoas) || 0;
                const maxAdSpend = currentTargetRoas > 0 ? revenue / currentTargetRoas : 0;
                const actualAdSpend = Number(adSpends[product.name]) || 0;
                const actualRoas = actualAdSpend > 0 ? revenue / actualAdSpend : 0;

                return (
                <tr key={product.name} className="hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors">
                  <td className="px-6 py-4">
                    <span className="font-medium text-gray-900 dark:text-white block" title={product.name}>{product.name}</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className={`flex items-center justify-end gap-1 ${product.profit >= 0 ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"}`}>
                      {product.profit >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                      <span className="font-medium whitespace-nowrap">Rp {Math.abs(product.profit).toLocaleString("id-ID")}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className={`font-medium whitespace-nowrap ${product.margin >= 20 ? "text-green-600 dark:text-green-400" : product.margin >= 10 ? "text-yellow-600 dark:text-yellow-400" : "text-red-600 dark:text-red-400"}`}>
                      {product.margin.toFixed(1)}%
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className="text-gray-900 dark:text-gray-300 font-medium">{product.sales}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-center gap-3">
                      <div className="w-24 bg-gray-200 dark:bg-slate-600 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${
                            product.healthScore >= 70 ? "bg-green-600 dark:bg-green-500" : product.healthScore >= 50 ? "bg-yellow-600 dark:bg-yellow-500" : "bg-red-600 dark:bg-red-500"
                          }`}
                          style={{ width: `${Math.max(0, product.healthScore)}%` }}
                        ></div>
                      </div>
                      <span className="font-bold text-gray-900 dark:text-white w-8 text-right">{product.healthScore}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className="font-bold text-gray-900 dark:text-white">
                      {bepRoas > 0 ? `${bepRoas.toFixed(1)}x` : "-"}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className="text-gray-600 dark:text-gray-400 whitespace-nowrap">
                      Rp {Math.round(maxAdSpend).toLocaleString("id-ID")}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <input 
                      type="number" 
                      value={adSpends[product.name] || ""}
                      onChange={(e) => setAdSpends({...adSpends, [product.name]: e.target.value})}
                      placeholder="0"
                      className="w-24 px-2 py-1 text-right text-sm border border-gray-300 dark:border-slate-600 rounded bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                    />
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className={`font-bold ${actualRoas >= currentTargetRoas ? "text-green-600 dark:text-green-400" : actualRoas > 0 ? "text-red-600 dark:text-red-400" : "text-gray-400"}`}>
                      {actualRoas > 0 ? `${actualRoas.toFixed(1)}x` : "-"}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <StatusBadge status={product.status} />
                  </td>
                </tr>
              )})}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-slate-900">
          <span className="text-sm text-gray-600 dark:text-gray-400">
            Menampilkan {sortedData.length > 0 ? (currentPage - 1) * itemsPerPage + 1 : 0} - {Math.min(currentPage * itemsPerPage, sortedData.length)} dari {sortedData.length} produk
          </span>
          <div className="flex gap-2">
            <button 
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(prev => prev - 1)}
              className="p-2 border border-gray-300 dark:border-slate-600 rounded-lg disabled:opacity-50 hover:bg-white dark:hover:bg-slate-700 text-gray-900 dark:text-white transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button 
              disabled={currentPage === totalPages || totalPages === 0}
              onClick={() => setCurrentPage(prev => prev + 1)}
              className="p-2 border border-gray-300 dark:border-slate-600 rounded-lg disabled:opacity-50 hover:bg-white dark:hover:bg-slate-700 text-gray-900 dark:text-white transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const colors = {
    Sehat: "bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-400 border-green-200 dark:border-green-800",
    Peringatan: "bg-yellow-100 dark:bg-yellow-900/40 text-yellow-700 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800",
    Kritis: "bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-400 border-red-200 dark:border-red-800",
  };

  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${colors[status as keyof typeof colors]} transition-colors duration-300`}>
      {status === "Sehat" && <CheckCircle className="w-3.5 h-3.5" />}
      {status === "Peringatan" && <AlertTriangle className="w-3.5 h-3.5" />}
      {status === "Kritis" && <AlertCircle className="w-3.5 h-3.5" />}
      {status}
    </span>
  );
}
