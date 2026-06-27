import { useState, useEffect } from "react";
import { TrendingUp, TrendingDown, DollarSign, ShoppingCart, Package, AlertTriangle, CheckCircle, Sparkles, FileSpreadsheet, Receipt, Activity, RotateCcw, MinusCircle } from "lucide-react";
import { AreaChart, Area, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { collection, getDocs, query, limit } from "firebase/firestore";
import { db } from "../lib/firebase";
import { Link } from "react-router-dom";

export default function ExecutiveDashboard() {
  const [data, setData] = useState<any>(null);
  const [revData, setRevData] = useState<any>(null);
  const [catData, setCatData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [hasData, setHasData] = useState(false);
  const [timeFilter, setTimeFilter] = useState("Bulan Ini");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const q = query(collection(db, "business_health"), limit(1));
        const snapshot = await getDocs(q);
        if (!snapshot.empty) {
          const docData = snapshot.docs[0].data();
          if (docData.kpiData) setData(docData.kpiData);
          if (docData.revenueData) setRevData(docData.revenueData);
          if (docData.categoryData) setCatData(docData.categoryData);
          setHasData(true);
        } else {
          setHasData(false);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
        setHasData(false);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="p-8 animate-pulse">
        <div className="mb-8">
          <div className="h-8 bg-gray-200 dark:bg-slate-700 rounded w-1/4 mb-2"></div>
          <div className="h-4 bg-gray-200 dark:bg-slate-700 rounded w-1/3"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="bg-gray-100 dark:bg-slate-800 rounded-xl h-28"></div>
          ))}
        </div>
        <div className="bg-gray-100 dark:bg-slate-800 rounded-xl h-40 mb-8"></div>
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-gray-100 dark:bg-slate-800 rounded-xl h-80"></div>
          <div className="bg-gray-100 dark:bg-slate-800 rounded-xl h-80"></div>
        </div>
      </div>
    );
  }

  if (!hasData || !data || !revData || !catData) {
    return (
      <div className="flex items-center justify-center min-h-screen p-6 bg-gray-50 dark:bg-slate-900 transition-colors duration-300">
        <div className="text-center max-w-lg bg-white dark:bg-slate-800 p-10 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700">
          <div className="w-32 h-32 bg-blue-50 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
            <FileSpreadsheet className="w-16 h-16 text-blue-600 dark:text-blue-400" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-3">Belum Ada Data Bisnis</h1>
          <p className="text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
            Dashboard ini akan terisi secara otomatis setelah AI menganalisis data penjualan Anda. 
            <br/><br/>
            Silakan buka menu <strong>Integrasi & Upload Data</strong> di sebelah kiri untuk mengunggah file CSV Anda terlebih dahulu.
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

  const healthScore = 82; // Bisa dihitung dinamis nanti
  const healthStatus = healthScore >= 90 ? "Sangat Baik" : healthScore >= 70 ? "Sehat" : healthScore >= 50 ? "Perlu Perbaikan" : "Kritis";
  const healthColor = healthScore >= 90 ? "green" : healthScore >= 70 ? "blue" : healthScore >= 50 ? "yellow" : "red";

  return (
    <div className="p-8">
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Dashboard Eksekutif</h1>
          <p className="text-gray-600 dark:text-gray-400">Wawasan bisnis dan metrik kinerja bertenaga AI</p>
        </div>
        <div className="flex items-center gap-2">
          <select 
            value={timeFilter}
            onChange={(e) => setTimeFilter(e.target.value)}
            className="bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-600 text-gray-900 dark:text-white rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none shadow-sm transition-colors"
          >
            <option value="Hari Ini">Hari Ini</option>
            <option value="7 Hari Terakhir">7 Hari Terakhir</option>
            <option value="30 Hari Terakhir">30 Hari Terakhir</option>
            <option value="Bulan Ini">Bulan Ini</option>
            <option value="Tahun Ini">Tahun Ini</option>
          </select>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
        <KPICard
          title="Pendapatan"
          value={data.revenue?.value || data.revenue}
          change={data.revenue?.change || "+0%"}
          isPositive={data.revenue?.isPositive !== false}
          icon={<DollarSign className="w-6 h-6" />}
        />
        <KPICard
          title="Laba Kotor"
          value={data.grossProfit?.value || "Rp 210.000"}
          change={data.grossProfit?.change || "+0%"}
          isPositive={data.grossProfit?.isPositive !== false}
          icon={<Activity className="w-6 h-6" />}
        />
        <KPICard
          title="Biaya Operasional (+Voucher)"
          value={data.operationalCost?.value || "Rp 44.425"}
          change={data.operationalCost?.change || "+0%"}
          isPositive={data.operationalCost?.isPositive !== false}
          icon={<Receipt className="w-6 h-6" />}
        />
        <KPICard
          title="Laba Bersih"
          value={data.netProfit?.value || data.netProfit}
          change={data.netProfit?.change || "+0%"}
          isPositive={data.netProfit?.isPositive !== false}
          icon={<TrendingUp className="w-6 h-6" />}
        />
        <KPICard
          title="Margin"
          value={data.margin?.value || data.margin}
          change={data.margin?.change || "+0%"}
          isPositive={data.margin?.isPositive !== false}
          icon={<Package className="w-6 h-6" />}
        />
        <KPICard
          title="Pesanan"
          value={data.orders?.value || data.orders}
          change={data.orders?.change || "+0%"}
          isPositive={data.orders?.isPositive !== false}
          icon={<ShoppingCart className="w-6 h-6" />}
        />
        <KPICard
          title="Pengembalian"
          value={data.returnedOrders?.value || "124"}
          change={data.returnedOrders?.change || "-2%"}
          isPositive={false}
          icon={<RotateCcw className="w-6 h-6" />}
        />
        <KPICard
          title="Rugi Pengembalian"
          value={data.returnLosses?.value || "Rp 3.500.000"}
          change={data.returnLosses?.change || "-5%"}
          isPositive={false}
          icon={<MinusCircle className="w-6 h-6" />}
        />
        <KPICard
          title="Produk Unggulan"
          value={data.winningProducts?.value || data.winningProducts}
          change={data.winningProducts?.change || "+0%"}
          isPositive={data.winningProducts?.isPositive !== false}
          icon={<CheckCircle className="w-6 h-6" />}
        />
        <KPICard
          title="Produk Merugi"
          value={data.losingProducts?.value || data.losingProducts}
          change={data.losingProducts?.change || "+0%"}
          isPositive={data.losingProducts?.isPositive !== false}
          icon={<AlertTriangle className="w-6 h-6" />}
        />
      </div>

      {/* Business Health Score */}
      <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 p-6 mb-8 transition-colors duration-300">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-6 h-6 text-blue-600 dark:text-blue-400" />
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Skor Kesehatan Bisnis AI</h2>
        </div>
        <div className="flex items-center gap-8">
          <div className="relative w-32 h-32">
            <svg className="w-32 h-32 transform -rotate-90">
              <circle cx="64" cy="64" r="56" stroke="#e5e7eb" className="dark:stroke-slate-700" strokeWidth="12" fill="none" />
              <circle
                cx="64"
                cy="64"
                r="56"
                stroke={healthColor === "green" ? "#10b981" : healthColor === "blue" ? "#3b82f6" : healthColor === "yellow" ? "#f59e0b" : "#ef4444"}
                strokeWidth="12"
                fill="none"
                strokeDasharray={`${(healthScore / 100) * 352} 352`}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-3xl font-bold text-gray-900 dark:text-white">{healthScore}</span>
            </div>
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white mb-1">{healthStatus}</p>
            <p className="text-gray-600 dark:text-gray-400">Bisnis Anda berjalan dengan baik dengan peluang pengoptimalan</p>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-8 mb-8">
        {/* Revenue Trend */}
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 p-6 transition-colors duration-300">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Tren Pendapatan</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={revData}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" className="dark:stroke-slate-700/50" />
              <XAxis dataKey="month" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" tickFormatter={(value) => new Intl.NumberFormat("id-ID", { notation: "compact", compactDisplay: "short" }).format(value)} />
              <Tooltip
                formatter={(value: any) => [new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(Number(value)), "Pendapatan"]}
                contentStyle={{ backgroundColor: "rgba(30, 41, 59, 0.9)", border: "1px solid #334155", borderRadius: "8px", color: "#fff" }}
              />
              <Area type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Category Distribution */}
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 p-6 transition-colors duration-300">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Penjualan Berdasarkan Kategori</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={catData} cx="50%" cy="50%" labelLine={false} outerRadius={100} fill="#8884d8" dataKey="value" label={({ name, value }) => `${name} ${value}%`}>
                {catData.map((entry: any, index: number) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                formatter={(value) => [`${value}%`, "Porsi"]}
                contentStyle={{ backgroundColor: "rgba(30, 41, 59, 0.9)", border: "1px solid #334155", borderRadius: "8px", color: "#fff" }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

function KPICard({ title, value, change, isPositive, icon }: { title: string; value: string | number; change: string; isPositive: boolean; icon: React.ReactNode }) {
  const displayValue = typeof value === 'number' 
    ? new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(value)
    : value;

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 p-6 transition-colors duration-300">
      <div className="flex items-center justify-between mb-3">
        <span className="text-gray-600 dark:text-gray-400">{title}</span>
        <div className="text-blue-600 dark:text-blue-400">{icon}</div>
      </div>
      <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{displayValue}</div>
      <div className={`flex items-center gap-1 ${isPositive ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"}`}>
        {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
        <span className="text-sm font-medium">{change}</span>
      </div>
    </div>
  );
}
