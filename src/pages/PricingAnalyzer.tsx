import { useState } from "react";
import { Calculator, TrendingUp, Sparkles, Package, Percent } from "lucide-react";

export default function PricingAnalyzer() {
  // A. Biaya Dasar
  const [hpp, setHpp] = useState("");
  const [voucher, setVoucher] = useState("");
  const [packing, setPacking] = useState("");
  
  // B. Biaya Layanan & Margin
  const [operasional, setOperasional] = useState("");
  const [gratisOngkir, setGratisOngkir] = useState("");
  const [cashback, setCashback] = useState("");
  const [targetMargin, setTargetMargin] = useState("");
  
  const [showResults, setShowResults] = useState(false);

  const calculatePricing = () => {
    // Parsed Inputs
    const valHpp = parseFloat(hpp) || 0;
    const valVoucher = parseFloat(voucher) || 0;
    const valPacking = parseFloat(packing) || 0;
    const valOperasional = parseFloat(operasional) || 0;
    const valGrtOngkir = parseFloat(gratisOngkir) || 0;
    const valCashback = parseFloat(cashback) || 0;
    const valTargetMargin = parseFloat(targetMargin) || 0;

    // Formulas
    const totalPotonganPct = valOperasional + valGrtOngkir + valCashback;
    const totalDivider = 1 - ((totalPotonganPct + valTargetMargin) / 100);
    
    // Prevent Division by Zero or Negatives
    const safeDivider = totalDivider <= 0 ? 0.01 : totalDivider;

    const baseCost = valHpp + valVoucher + valPacking;
    let hargaJual = baseCost / safeDivider;
    
    // Rounding to nearest 100
    hargaJual = Math.ceil(hargaJual / 100) * 100;

    const nominalFee = hargaJual * (totalPotonganPct / 100);
    const profitBersih = hargaJual - nominalFee - valHpp - valPacking;
    
    const bepRoas = profitBersih > 0 ? hargaJual / profitBersih : 0;
    const targetRoasIdeal = bepRoas * 1.5;
    const maksBiayaIklan = targetRoasIdeal > 0 ? hargaJual / targetRoasIdeal : 0;

    return {
      totalPotonganPct,
      hargaJual,
      nominalFee,
      profitBersih,
      bepRoas,
      targetRoasIdeal,
      maksBiayaIklan,
    };
  };

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    setShowResults(true);
  };

  const results = showResults ? calculatePricing() : null;

  return (
    <div className="p-8 transition-colors duration-300">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Penganalisis Harga Jual (Marketplace)</h1>
        <p className="text-gray-600 dark:text-gray-400">Hitung harga jual ideal, profit riil, dan matriks batas biaya iklan Anda secara presisi.</p>
      </div>

      <div className="grid lg:grid-cols-12 gap-8">
        {/* Form Inputs */}
        <div className="lg:col-span-5 space-y-6">
          <form onSubmit={handleCalculate} className="space-y-6">
            
            {/* Bagian A: Biaya Dasar */}
            <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-6">
                <Package className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                <h2 className="text-lg font-bold text-gray-900 dark:text-white">A. Biaya Dasar Produk (Rp)</h2>
              </div>
              <div className="space-y-4">
                <InputField label="HPP (Harga Pokok Penjualan)" value={hpp} onChange={setHpp} placeholder="0" required />
                <InputField label="Estimasi Voucher Toko" value={voucher} onChange={setVoucher} placeholder="0" />
                <InputField label="Biaya Packing (Kardus, dll)" value={packing} onChange={setPacking} placeholder="0" />
              </div>
            </div>

            {/* Bagian B: Biaya Layanan */}
            <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-6">
                <Percent className="w-5 h-5 text-green-600 dark:text-green-400" />
                <h2 className="text-lg font-bold text-gray-900 dark:text-white">B. Biaya Layanan & Margin (%)</h2>
              </div>
              <div className="space-y-4">
                <InputField label="Biaya Operasional/Admin Basic" value={operasional} onChange={setOperasional} placeholder="0" isPercentage />
                <InputField label="Biaya Gratis Ongkir XTRA" value={gratisOngkir} onChange={setGratisOngkir} placeholder="0" isPercentage />
                <InputField label="Biaya Cashback XTRA" value={cashback} onChange={setCashback} placeholder="0" isPercentage />
                <div className="pt-4 border-t border-gray-100 dark:border-slate-700">
                  <InputField label="Target Margin Keuntungan" value={targetMargin} onChange={setTargetMargin} placeholder="0" required isPercentage />
                </div>
              </div>
            </div>

            <button type="submit" className="w-full bg-blue-600 text-white py-4 rounded-xl hover:bg-blue-700 transition-colors font-bold text-lg shadow-md flex items-center justify-center gap-2">
              <Calculator className="w-5 h-5" />
              Kalkulasi Harga & ROAS
            </button>
          </form>
        </div>

        {/* Results */}
        <div className="lg:col-span-7">
          {showResults && results ? (
            <div className="space-y-6">
              
              {/* Main Recommendation */}
              <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-8 text-white shadow-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-20">
                  <Sparkles className="w-32 h-32" />
                </div>
                <h2 className="text-blue-100 font-medium mb-2">Harga Jual Rekomendasi</h2>
                <div className="text-5xl font-extrabold tracking-tight mb-6">
                  Rp {results.hargaJual.toLocaleString("id-ID")}
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="bg-white/10 rounded-lg p-3 backdrop-blur-sm">
                    <p className="text-blue-200 mb-1">Total Potongan Marketplace</p>
                    <p className="font-bold text-lg">{results.totalPotonganPct}% (Rp {Math.round(results.nominalFee).toLocaleString("id-ID")})</p>
                  </div>
                  <div className="bg-white/10 rounded-lg p-3 backdrop-blur-sm">
                    <p className="text-blue-200 mb-1">Profit Bersih (Maksimal)*</p>
                    <p className="font-bold text-lg text-green-300">Rp {Math.round(results.profitBersih).toLocaleString("id-ID")}</p>
                  </div>
                </div>
                <p className="text-xs text-blue-200 mt-4 opacity-80">*Profit Bersih jika pembeli tidak memakai Voucher Toko. Jika terpakai, profit Anda akan kembali persis di margin target {targetMargin}%.</p>
              </div>

              {/* ROAS Metrics */}
              <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 p-6 shadow-sm transition-colors duration-300">
                <div className="flex items-center gap-2 mb-6 border-b border-gray-100 dark:border-slate-700 pb-4">
                  <TrendingUp className="w-6 h-6 text-orange-500" />
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">Metrik Iklan (ROAS Target)</h3>
                </div>
                
                <div className="grid md:grid-cols-3 gap-6">
                  <MetricItem 
                    title="BEP ROAS" 
                    value={results.bepRoas.toFixed(2)} 
                    subtitle="Titik impas (Break-even)"
                    color="text-red-600 dark:text-red-400"
                  />
                  <MetricItem 
                    title="Target ROAS Ideal" 
                    value={results.targetRoasIdeal.toFixed(2)} 
                    subtitle="Batas aman profitabilitas"
                    color="text-green-600 dark:text-green-400"
                  />
                  <MetricItem 
                    title="Maks. Iklan/Pcs" 
                    value={`Rp ${Math.round(results.maksBiayaIklan).toLocaleString("id-ID")}`} 
                    subtitle="Batas bakar uang produk"
                    color="text-orange-600 dark:text-orange-400"
                  />
                </div>
              </div>

            </div>
          ) : (
            <div className="h-full min-h-[400px] flex items-center justify-center bg-gray-50 dark:bg-slate-800/30 rounded-2xl border-2 border-dashed border-gray-200 dark:border-slate-700 p-12 transition-colors duration-300">
              <div className="text-center text-gray-500 dark:text-gray-400 max-w-sm">
                <div className="bg-white dark:bg-slate-800 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm transition-colors duration-300">
                  <Calculator className="w-10 h-10 text-blue-500" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200 mb-2">Siap Dikalkulasi</h3>
                <p>Masukkan rincian biaya Anda di form sebelah kiri untuk mendapatkan analisis harga dan metrik iklan profesional.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function InputField({ label, value, onChange, placeholder, required = false, isPercentage = false }: { label: string; value: string; onChange: (val: string) => void; placeholder: string; required?: boolean; isPercentage?: boolean }) {
  return (
    <div>
      <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5 transition-colors">{label}</label>
      <div className="relative">
        {!isPercentage && <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400 font-medium transition-colors">Rp</span>}
        <input
          type="number"
          step="any"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`w-full bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 text-gray-900 dark:text-white rounded-lg py-2.5 ${isPercentage ? 'pl-4 pr-10' : 'pl-10 pr-4'} focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all`}
          required={required}
        />
        {isPercentage && <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400 font-medium transition-colors">%</span>}
      </div>
    </div>
  );
}

function MetricItem({ title, value, subtitle, color }: { title: string; value: string; subtitle: string; color: string }) {
  return (
    <div className="flex flex-col">
      <span className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1 transition-colors">{title}</span>
      <span className={`text-3xl font-extrabold mb-1 tracking-tight ${color} transition-colors`}>{value}</span>
      <span className="text-xs text-gray-400 dark:text-gray-500 transition-colors">{subtitle}</span>
    </div>
  );
}
