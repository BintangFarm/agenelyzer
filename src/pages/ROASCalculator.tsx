import { useState } from "react";
import { Calculator, TrendingUp, TrendingDown, Sparkles, Info } from "lucide-react";

type Mode = "roas" | "iklan";

export default function ROASCalculator() {
  const [mode, setMode] = useState<Mode>("roas");

  // ROAS fields
  const [revenue, setRevenue] = useState("");
  const [adSpend, setAdSpend] = useState("");

  // Iklan fields
  const [targetROAS, setTargetROAS] = useState("");
  const [targetRevenue, setTargetRevenue] = useState("");
  const [cpc, setCpc] = useState("");
  const [conversionRate, setConversionRate] = useState("");
  const [avgOrderValue, setAvgOrderValue] = useState("");

  const fmt = (n: number) =>
    n.toLocaleString("id-ID", { maximumFractionDigits: 0 });

  // ROAS calculations
  const roas = revenue && adSpend ? parseFloat(revenue) / parseFloat(adSpend) : null;
  const roasStatus =
    roas === null ? null : roas >= 4 ? "good" : roas >= 2 ? "ok" : "bad";

  // Budget from target ROAS
  const recommendedBudget =
    targetROAS && targetRevenue
      ? parseFloat(targetRevenue) / parseFloat(targetROAS)
      : null;

  // Estimasi iklan
  const impressionsNeeded =
    cpc && conversionRate && avgOrderValue && targetRevenue
      ? (parseFloat(targetRevenue) / parseFloat(avgOrderValue)) / (parseFloat(conversionRate) / 100)
      : null;
  const totalAdBudget = impressionsNeeded && cpc ? impressionsNeeded * parseFloat(cpc) : null;
  const estimatedROAS =
    totalAdBudget && targetRevenue ? parseFloat(targetRevenue) / totalAdBudget : null;

  const roasColor =
    roasStatus === "good"
      ? "text-green-600 dark:text-green-400"
      : roasStatus === "ok"
      ? "text-yellow-600 dark:text-yellow-400"
      : "text-red-600 dark:text-red-400";
  const roasBg =
    roasStatus === "good"
      ? "bg-green-50 dark:bg-green-900/30 border-green-200 dark:border-green-800/50"
      : roasStatus === "ok"
      ? "bg-yellow-50 dark:bg-yellow-900/30 border-yellow-200 dark:border-yellow-800/50"
      : "bg-red-50 dark:bg-red-900/30 border-red-200 dark:border-red-800/50";
  const roasLabel =
    roasStatus === "good"
      ? "Iklan Sangat Efisien"
      : roasStatus === "ok"
      ? "Cukup Efisien"
      : "Iklan Tidak Efisien";

  return (
    <div className="p-8 max-w-4xl transition-colors duration-300">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Kalkulator ROAS & Iklan</h1>
        <p className="text-gray-600 dark:text-gray-400">Hitung Pengembalian Belanja Iklan dan rencanakan anggaran iklan optimal</p>
      </div>

      {/* Mode tabs */}
      <div className="flex gap-1 bg-gray-100 dark:bg-slate-800 p-1 rounded-xl mb-8 w-fit transition-colors duration-300">
        <button
          onClick={() => setMode("roas")}
          className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-all duration-300 ${mode === "roas" ? "bg-white dark:bg-slate-700 text-gray-900 dark:text-white shadow-sm" : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"}`}
        >
          Hitung ROAS
        </button>
        <button
          onClick={() => setMode("iklan")}
          className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-all duration-300 ${mode === "iklan" ? "bg-white dark:bg-slate-700 text-gray-900 dark:text-white shadow-sm" : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"}`}
        >
          Rencanakan Budget Iklan
        </button>
      </div>

      {mode === "roas" && (
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Input */}
          <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 p-6 transition-colors duration-300">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-5 flex items-center gap-2">
              <Calculator className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              Input Data Iklan
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                  Total Pendapatan dari Iklan (Rp)
                </label>
                <input
                  type="number"
                  value={revenue}
                  onChange={(e) => setRevenue(e.target.value)}
                  placeholder="Contoh: 5000000"
                  className="w-full bg-transparent border border-gray-200 dark:border-slate-600 rounded-lg px-4 py-3 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                  Total Biaya Iklan / Ad Spend (Rp)
                </label>
                <input
                  type="number"
                  value={adSpend}
                  onChange={(e) => setAdSpend(e.target.value)}
                  placeholder="Contoh: 1000000"
                  className="w-full bg-transparent border border-gray-200 dark:border-slate-600 rounded-lg px-4 py-3 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="pt-2 border-t border-gray-100 dark:border-slate-700">
                <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3 flex items-center gap-2">
                  <Info className="w-4 h-4 text-blue-500 dark:text-blue-400" />
                  Hitung Budget dari Target ROAS
                </h3>
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1">Target ROAS</label>
                    <input
                      type="number"
                      value={targetROAS}
                      onChange={(e) => setTargetROAS(e.target.value)}
                      placeholder="Contoh: 4"
                      className="w-full bg-transparent border border-gray-200 dark:border-slate-600 rounded-lg px-4 py-2.5 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1">Target Pendapatan (Rp)</label>
                    <input
                      type="number"
                      value={targetRevenue}
                      onChange={(e) => setTargetRevenue(e.target.value)}
                      placeholder="Contoh: 10000000"
                      className="w-full bg-transparent border border-gray-200 dark:border-slate-600 rounded-lg px-4 py-2.5 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="space-y-4">
            {roas !== null && (
              <div className={`rounded-xl border-2 p-6 transition-colors duration-300 ${roasBg}`}>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">ROAS Kamu</p>
                <p className={`text-5xl font-bold mb-2 ${roasColor}`}>{roas.toFixed(2)}x</p>
                <p className={`font-semibold ${roasColor}`}>{roasLabel}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                  Setiap Rp 1 iklan menghasilkan Rp {roas.toFixed(2)} pendapatan
                </p>
              </div>
            )}

            {roas !== null && (
              <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 p-5 transition-colors duration-300">
                <h3 className="font-bold text-gray-900 dark:text-white mb-3">Rincian</h3>
                <div className="space-y-3">
                  <ResultRow label="Pendapatan dari Iklan" value={`Rp ${fmt(parseFloat(revenue))}`} />
                  <ResultRow label="Biaya Iklan" value={`Rp ${fmt(parseFloat(adSpend))}`} />
                  <ResultRow label="Laba bersih iklan" value={`Rp ${fmt(parseFloat(revenue) - parseFloat(adSpend))}`} highlight />
                  <ResultRow label="Persentase biaya iklan" value={`${((parseFloat(adSpend) / parseFloat(revenue)) * 100).toFixed(1)}% dari pendapatan`} />
                </div>
              </div>
            )}

            {recommendedBudget !== null && (
              <div className="bg-blue-50 dark:bg-blue-900/30 rounded-xl border border-blue-200 dark:border-blue-800/50 p-5 transition-colors duration-300">
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  <h3 className="font-bold text-blue-900 dark:text-blue-300">Rekomendasi Budget</h3>
                </div>
                <p className="text-sm text-blue-700 dark:text-blue-400 mb-3">
                  Untuk mencapai pendapatan <strong>Rp {fmt(parseFloat(targetRevenue))}</strong> dengan ROAS <strong>{targetROAS}x</strong>:
                </p>
                <p className="text-3xl font-bold text-blue-700 dark:text-blue-400">Rp {fmt(recommendedBudget)}</p>
                <p className="text-sm text-blue-600 dark:text-blue-500 mt-1">anggaran iklan yang dibutuhkan</p>
              </div>
            )}

            {roas === null && (
              <div className="bg-gray-50 dark:bg-slate-800/50 rounded-xl border border-gray-200 dark:border-slate-700 p-6 flex flex-col items-center justify-center text-center h-48 transition-colors duration-300">
                <Calculator className="w-10 h-10 text-gray-300 dark:text-gray-600 mb-3" />
                <p className="text-gray-400 dark:text-gray-500 text-sm">Masukkan data di sebelah kiri untuk melihat hasil kalkulasi</p>
              </div>
            )}

            {/* Benchmark */}
            <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 p-5 transition-colors duration-300">
              <h3 className="font-bold text-gray-900 dark:text-white mb-3">Benchmark ROAS E-commerce Indonesia</h3>
              <div className="space-y-2">
                <BenchmarkRow label="Di bawah 2x" desc="Iklan merugi, segera evaluasi" color="red" />
                <BenchmarkRow label="2x – 3x" desc="Break even, perlu optimasi" color="yellow" />
                <BenchmarkRow label="3x – 4x" desc="Cukup menguntungkan" color="blue" />
                <BenchmarkRow label="4x ke atas" desc="Sangat efisien, scale up!" color="green" />
              </div>
            </div>
          </div>
        </div>
      )}

      {mode === "iklan" && (
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 p-6 transition-colors duration-300">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-5 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              Parameter Iklan
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Target Pendapatan (Rp)</label>
                <input type="number" value={targetRevenue} onChange={(e) => setTargetRevenue(e.target.value)} placeholder="Contoh: 20000000" className="w-full bg-transparent border border-gray-200 dark:border-slate-600 rounded-lg px-4 py-3 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Rata-rata Nilai Pesanan / AOV (Rp)</label>
                <input type="number" value={avgOrderValue} onChange={(e) => setAvgOrderValue(e.target.value)} placeholder="Contoh: 150000" className="w-full bg-transparent border border-gray-200 dark:border-slate-600 rounded-lg px-4 py-3 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Conversion Rate (%)</label>
                <input type="number" value={conversionRate} onChange={(e) => setConversionRate(e.target.value)} placeholder="Contoh: 2.5" className="w-full bg-transparent border border-gray-200 dark:border-slate-600 rounded-lg px-4 py-3 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Biaya Per Klik / CPC (Rp)</label>
                <input type="number" value={cpc} onChange={(e) => setCpc(e.target.value)} placeholder="Contoh: 500" className="w-full bg-transparent border border-gray-200 dark:border-slate-600 rounded-lg px-4 py-3 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {totalAdBudget !== null && impressionsNeeded !== null && estimatedROAS !== null ? (
              <>
                <div className="bg-blue-600 dark:bg-blue-700 rounded-xl p-6 text-white transition-colors duration-300">
                  <p className="text-blue-200 text-sm mb-1">Budget Iklan yang Dibutuhkan</p>
                  <p className="text-4xl font-bold mb-1">Rp {fmt(totalAdBudget)}</p>
                  <p className="text-blue-200 text-sm">untuk mencapai target pendapatan</p>
                </div>
                <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 p-5 transition-colors duration-300">
                  <h3 className="font-bold text-gray-900 dark:text-white mb-3">Proyeksi Hasil</h3>
                  <div className="space-y-3">
                    <ResultRow label="Target Pendapatan" value={`Rp ${fmt(parseFloat(targetRevenue))}`} />
                    <ResultRow label="Pesanan yang dibutuhkan" value={`${fmt(parseFloat(targetRevenue) / parseFloat(avgOrderValue))} order`} />
                    <ResultRow label="Klik yang dibutuhkan" value={`${fmt(impressionsNeeded)} klik`} />
                    <ResultRow label="Estimasi ROAS" value={`${estimatedROAS.toFixed(2)}x`} highlight />
                    <ResultRow label="% Biaya Iklan dari Pendapatan" value={`${((totalAdBudget / parseFloat(targetRevenue)) * 100).toFixed(1)}%`} />
                  </div>
                </div>
                <div className={`rounded-xl border-2 p-4 transition-colors duration-300 ${estimatedROAS >= 4 ? "bg-green-50 dark:bg-green-900/30 border-green-200 dark:border-green-800/50" : estimatedROAS >= 2 ? "bg-yellow-50 dark:bg-yellow-900/30 border-yellow-200 dark:border-yellow-800/50" : "bg-red-50 dark:bg-red-900/30 border-red-200 dark:border-red-800/50"}`}>
                  <div className="flex items-center gap-2">
                    {estimatedROAS >= 3 ? <TrendingUp className={`w-5 h-5 ${estimatedROAS >= 4 ? "text-green-600 dark:text-green-400" : "text-yellow-600 dark:text-yellow-400"}`} /> : <TrendingDown className="w-5 h-5 text-red-600 dark:text-red-400" />}
                    <p className={`font-semibold ${estimatedROAS >= 4 ? "text-green-700 dark:text-green-400" : estimatedROAS >= 2 ? "text-yellow-700 dark:text-yellow-400" : "text-red-700 dark:text-red-400"}`}>
                      {estimatedROAS >= 4 ? "Target sangat layak dicapai!" : estimatedROAS >= 2 ? "Target cukup realistis" : "Pertimbangkan turunkan target atau naikkan AOV"}
                    </p>
                  </div>
                </div>
              </>
            ) : (
              <div className="bg-gray-50 dark:bg-slate-800/50 rounded-xl border border-gray-200 dark:border-slate-700 p-6 flex flex-col items-center justify-center text-center h-48 transition-colors duration-300">
                <Calculator className="w-10 h-10 text-gray-300 dark:text-gray-600 mb-3" />
                <p className="text-gray-400 dark:text-gray-500 text-sm">Isi semua parameter untuk melihat proyeksi budget iklan</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function ResultRow({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className={`flex justify-between items-center py-2 ${highlight ? "border-t border-gray-100 dark:border-slate-700 pt-3" : ""}`}>
      <span className="text-sm text-gray-600 dark:text-gray-400">{label}</span>
      <span className={`text-sm font-bold ${highlight ? "text-blue-700 dark:text-blue-400" : "text-gray-900 dark:text-white"}`}>{value}</span>
    </div>
  );
}

function BenchmarkRow({ label, desc, color }: { label: string; desc: string; color: string }) {
  const dot = { red: "bg-red-500", yellow: "bg-yellow-500", blue: "bg-blue-500", green: "bg-green-500" }[color];
  return (
    <div className="flex items-center gap-3">
      <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${dot}`} />
      <span className="text-sm font-semibold text-gray-800 dark:text-gray-200 w-20">{label}</span>
      <span className="text-sm text-gray-500 dark:text-gray-400">{desc}</span>
    </div>
  );
}
