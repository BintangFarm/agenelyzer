import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import {
  Zap, Star, Building2, Check, ArrowUpRight,
  AlertCircle, Users, Package, FileText, RefreshCw, X
} from "lucide-react";
import { collection, getDocs, query, where, limit } from "firebase/firestore";
import { db } from "../lib/firebase";
import { useAuth } from "../context/AuthContext";

type PlanId = "free" | "pro" | "business";

const CURRENT_PLAN: PlanId = "pro";

const plans = [
  {
    id: "free" as PlanId,
    name: "Starter",
    desc: "Cocok untuk penjual baru yang ingin mulai menganalisis bisnis",
    monthlyPrice: 0,
    yearlyPrice: 0,
    color: "gray",
    icon: <Zap className="w-5 h-5" />,
    popular: false,
    features: [
      { name: "Upload data hingga 100 produk", included: true },
      { name: "Laporan dasar (PDF)", included: true },
      { name: "Analisis Produk Lanjutan", included: false },
      { name: "Pricing Analyzer", included: false },
      { name: "Kalkulator ROAS & Iklan", included: false },
      { name: "Akses AgenelyzerAi", included: false },
      { name: "Export Excel & CSV", included: false },
      { name: "Dukungan prioritas", included: false },
      { name: "Multi-user / Tim", included: false },
    ],
  },
  {
    id: "pro" as PlanId,
    name: "Pro",
    desc: "Untuk penjual aktif yang butuh analisis mendalam dan rekomendasi AI",
    monthlyPrice: 149000,
    yearlyPrice: 119000,
    color: "blue",
    icon: <Star className="w-5 h-5" />,
    popular: true,
    features: [
      { name: "Upload data hingga 2.000 produk", included: true },
      { name: "Laporan lengkap (PDF, Excel)", included: true },
      { name: "Analisis Produk Lanjutan", included: true },
      { name: "Pricing Analyzer", included: true },
      { name: "Kalkulator ROAS & Iklan", included: true },
      { name: "Akses AgenelyzerAi", included: true },
      { name: "Export Excel & CSV", included: true },
      { name: "Dukungan prioritas (email)", included: true },
      { name: "Multi-user / Tim", included: false },
    ],
  },
  {
    id: "business" as PlanId,
    name: "Business",
    desc: "Untuk brand, agensi, dan reseller skala besar dan tim",
    monthlyPrice: 399000,
    yearlyPrice: 319000,
    color: "green",
    icon: <Building2 className="w-5 h-5" />,
    popular: false,
    features: [
      { name: "Upload data tidak terbatas", included: true },
      { name: "Laporan white-label (PDF, Excel)", included: true },
      { name: "Analisis Produk Lanjutan", included: true },
      { name: "Pricing Analyzer", included: true },
      { name: "Kalkulator ROAS & Iklan", included: true },
      { name: "Akses AgenelyzerAi", included: true },
      { name: "Export Excel & CSV", included: true },
      { name: "Dukungan prioritas (chat + telepon)", included: true },
      { name: "Multi-user (hingga 10 user)", included: true },
    ],
  },
];

const invoices = [
  { id: "INV-2026-06", date: "1 Jun 2026", amount: "Rp 149.000", status: "Lunas", plan: "Pro" },
  { id: "INV-2026-05", date: "1 Mei 2026", amount: "Rp 149.000", status: "Lunas", plan: "Pro" },
  { id: "INV-2026-04", date: "1 Apr 2026", amount: "Rp 149.000", status: "Lunas", plan: "Pro" },
  { id: "INV-2026-03", date: "1 Mar 2026", amount: "Rp 149.000", status: "Lunas", plan: "Pro" },
];

const usage = [
  { label: "Produk dianalisis", used: 847, total: 2000, icon: <Package className="w-4 h-4" /> },
  { label: "Laporan dibuat", used: 23, total: Infinity, icon: <FileText className="w-4 h-4" /> },
  { label: "Marketplace terhubung", used: 3, total: 5, icon: <RefreshCw className="w-4 h-4" /> },
  { label: "Pengguna aktif", used: 1, total: 1, icon: <Users className="w-4 h-4" /> },
];

export default function Subscription() {
  const { user } = useAuth();
  const [currentPlan, setCurrentPlan] = useState<PlanId>(CURRENT_PLAN);
  const [, setInvData] = useState(invoices);
  const [usageData, setUsageData] = useState(usage);
  const [loading, setLoading] = useState(true);
  
  const [isYearly, setIsYearly] = useState(false);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState<PlanId | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchSubscriptionData = async () => {
      if (!user) {
        setLoading(false);
        return;
      }
      try {
        const q = query(collection(db, "subscriptions"), where("userId", "==", user.uid), limit(1));
        const snapshot = await getDocs(q);
        if (!snapshot.empty) {
          const docData = snapshot.docs[0].data();
          if (docData.planId) setCurrentPlan(docData.planId as PlanId);
          if (docData.invoices) setInvData(docData.invoices);
          if (docData.usage) setUsageData(docData.usage);
        }
      } catch (error) {
        console.warn("Menggunakan mock data (Firebase belum dikonfigurasi):", error);
      } finally {
        setLoading(false);
      }
    };
    fetchSubscriptionData();
  }, [user]);

  if (loading) {
    return (
      <div className="p-8 flex justify-center items-center h-64">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const activePlan = plans.find((p) => p.id === currentPlan)!;
  const nextBilling = "1 Juli 2026";

  const formatPrice = (price: number) => {
    if (price === 0) return "Gratis";
    return `Rp ${price.toLocaleString("id-ID")}`;
  };

  const getPlanOrder = (id: PlanId) => ["free", "pro", "business"].indexOf(id);

  return (
    <div className="p-8 max-w-5xl transition-colors duration-300">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Langganan & Tagihan</h1>
        <p className="text-gray-600 dark:text-gray-400">Kelola paket, metode pembayaran, dan riwayat tagihan kamu</p>
      </div>

      {/* Current Plan */}
      <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 p-6 mb-6 transition-colors duration-300">
        <div className="flex items-start justify-between flex-wrap gap-4 mb-6">
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Paket Aktif</p>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 rounded-lg flex items-center justify-center">
                {activePlan.icon}
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">{activePlan.name}</h2>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {formatPrice(isYearly ? activePlan.yearlyPrice : activePlan.monthlyPrice)}/bulan
                  {currentPlan !== "free" && ` · Perpanjang ${nextBilling}`}
                </p>
              </div>
              <span className="bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-400 text-xs font-semibold px-2.5 py-1 rounded-full border border-green-200 dark:border-green-800">Aktif</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {currentPlan !== "free" && (
              <button
                onClick={() => setShowCancelModal(true)}
                className="text-sm text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors"
              >
                Batalkan langganan
              </button>
            )}
            <button
              onClick={() => navigate("/pricing")}
              className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
            >
              <ArrowUpRight className="w-4 h-4" />
              Upgrade Paket
            </button>
          </div>
        </div>

        {/* Usage */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {usageData.map((item, i) => {
            const pct = item.total === Infinity ? null : Math.round((item.used / item.total) * 100);
            return (
              <div key={i} className="bg-gray-50 dark:bg-slate-800/50 rounded-xl p-4 border border-transparent dark:border-slate-700 transition-colors duration-300">
                <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 mb-2">
                  <span className="text-gray-400 dark:text-gray-500"><Check className="w-4 h-4"/></span>
                  <span className="text-xs">{item.label}</span>
                </div>
                <p className="text-lg font-bold text-gray-900 dark:text-white">
                  {item.used.toLocaleString()}
                  {item.total !== Infinity && (
                    <span className="text-sm font-normal text-gray-400 dark:text-gray-500"> / {item.total.toLocaleString()}</span>
                  )}
                  {item.total === Infinity && (
                    <span className="text-sm font-normal text-gray-400 dark:text-gray-500"> laporan</span>
                  )}
                </p>
                {pct !== null && (
                  <div className="mt-2">
                    <div className="w-full h-1.5 bg-gray-200 dark:bg-slate-700 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${pct > 80 ? "bg-red-500" : pct > 60 ? "bg-yellow-500" : "bg-blue-500"}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <p className={`text-xs mt-1 ${pct > 80 ? "text-red-600 dark:text-red-400" : "text-gray-400 dark:text-gray-500"}`}>
                      {pct}% terpakai
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Plan Comparison */}
      <div className="bg-white dark:bg-[#0f0f0f] border-t border-gray-100 dark:border-slate-800 pt-16 mt-8 transition-colors duration-300">
       
        <div className="flex justify-center mb-12">
          <div className="inline-flex items-center gap-4 bg-gray-100 dark:bg-slate-800 rounded-full p-1.5 shadow-inner transition-colors">
            <button
              onClick={() => setIsYearly(false)}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${!isYearly ? "bg-white dark:bg-slate-700 text-gray-900 dark:text-white shadow-sm" : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"}`}
            >
              Bulanan
            </button>
            <button
              onClick={() => setIsYearly(true)}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 flex items-center gap-2 ${isYearly ? "bg-white dark:bg-slate-700 text-gray-900 dark:text-white shadow-sm" : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"}`}
            >
              Tahunan
              {isYearly ? (
                <span className="bg-green-100 dark:bg-green-900/50 text-green-700 dark:text-green-400 text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider">-20%</span>
              ) : (
                <span className="bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400 text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider">Hemat 20%</span>
              )}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto">
          {plans.map((plan) => {
            const isCurrent = plan.id === currentPlan;
            const isUpgrade = getPlanOrder(plan.id) > getPlanOrder(currentPlan);
            const price = isYearly ? plan.yearlyPrice : plan.monthlyPrice;

            return (
              <div
                key={plan.id}
                className={`relative rounded-3xl border p-8 flex flex-col transition-all duration-300 bg-white dark:bg-slate-800 ${
                  plan.popular
                    ? "border-blue-500 shadow-2xl shadow-blue-500/20 dark:shadow-blue-900/30 md:-translate-y-2"
                    : "border-gray-200 dark:border-slate-700 shadow-lg shadow-gray-200/40 dark:shadow-none hover:shadow-xl hover:-translate-y-2"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="bg-blue-600 text-white text-[11px] font-bold px-4 py-1.5 rounded-full tracking-wider uppercase shadow-sm">
                      PALING POPULER
                    </span>
                  </div>
                )}
                
                <div className="mb-6 mt-2">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 shadow-sm ${
                      plan.color === "blue"
                        ? "bg-blue-50 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 border border-blue-100 dark:border-blue-800/50"
                        : plan.color === "green"
                        ? "bg-green-50 dark:bg-green-900/40 text-green-600 dark:text-green-400 border border-green-100 dark:border-green-800/50"
                        : "bg-gray-50 dark:bg-slate-700 text-gray-600 dark:text-gray-300 border border-gray-100 dark:border-slate-600"
                    }`}
                  >
                    {plan.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{plan.name}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{plan.desc}</p>
                </div>

                <div className="mb-8">
                  <div className="flex items-end gap-1 text-gray-900 dark:text-white">
                    {price === 0 ? (
                      <span className="text-5xl font-black tracking-tight">Gratis</span>
                    ) : (
                      <>
                        <span className="text-xl font-medium text-gray-500 dark:text-gray-400 mb-1">Rp</span>
                        <span className="text-5xl font-black tracking-tight">{price.toLocaleString("id-ID")}</span>
                        <span className="text-gray-500 dark:text-gray-400 mb-2 font-medium">/bln</span>
                      </>
                    )}
                  </div>
                  {isYearly && price > 0 && (
                    <p className="text-sm text-green-600 dark:text-green-400 mt-2 font-semibold bg-green-50 dark:bg-green-900/30 inline-block px-2 py-1 rounded-md">
                      Hemat Rp {((plan.monthlyPrice - plan.yearlyPrice) * 12).toLocaleString("id-ID")}/tahun
                    </p>
                  )}
                  {price === 0 && (
                    <p className="text-sm text-gray-400 dark:text-gray-500 mt-2 font-medium">Selamanya gratis</p>
                  )}
                </div>
                
                {isCurrent ? (
                  <div className="w-full py-4 rounded-xl bg-gray-100 dark:bg-slate-700 text-gray-600 dark:text-gray-300 font-bold text-sm text-center mb-8 border border-gray-200 dark:border-slate-600">
                    Paket Anda Saat Ini
                  </div>
                ) : isUpgrade ? (
                  <button
                    onClick={() => setShowUpgradeModal(plan.id)}
                    className={`w-full py-4 rounded-xl font-bold text-sm transition-all duration-300 flex items-center justify-center gap-2 mb-8 ${
                      plan.color === "blue"
                        ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:shadow-lg hover:shadow-blue-500/30 hover:-translate-y-0.5"
                        : plan.color === "green"
                        ? "bg-gradient-to-r from-green-600 to-emerald-600 text-white hover:shadow-lg hover:shadow-green-500/30 hover:-translate-y-0.5"
                        : "bg-white dark:bg-slate-800 border-2 border-gray-200 dark:border-slate-600 text-gray-800 dark:text-gray-200 hover:border-gray-300 dark:hover:border-slate-500 hover:bg-gray-50 dark:hover:bg-slate-700"
                    }`}
                  >
                    Upgrade ke {plan.name}
                  </button>
                ) : (
                  <button
                    onClick={() => setShowUpgradeModal(plan.id)}
                    className="w-full py-4 rounded-xl font-bold text-sm border-2 border-gray-200 dark:border-slate-600 text-gray-800 dark:text-gray-200 hover:border-gray-300 dark:hover:border-slate-500 hover:bg-gray-50 dark:hover:bg-slate-700 transition-all duration-300 mb-8"
                  >
                    Turunkan ke {plan.name}
                  </button>
                )}

                <ul className="space-y-4 mt-auto">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      {feature.included ? (
                        <div className="mt-0.5 bg-green-100 dark:bg-green-900/40 p-1 rounded-full text-green-600 dark:text-green-400 flex-shrink-0">
                          <Check className="w-3 h-3" strokeWidth={3} />
                        </div>
                      ) : (
                        <div className="mt-0.5 bg-gray-100 dark:bg-slate-700 p-1 rounded-full text-gray-400 dark:text-gray-500 flex-shrink-0">
                          <X className="w-3 h-3" strokeWidth={3} />
                        </div>
                      )}
                      <span className={`text-sm ${feature.included ? "text-gray-700 dark:text-gray-300 font-medium" : "text-gray-400 dark:text-gray-500"}`}>
                        {feature.name}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>

      {/* Cancel Modal */}
      {showCancelModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 max-w-md w-full shadow-2xl">
            <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 rounded-xl flex items-center justify-center mb-4">
              <AlertCircle className="w-6 h-6 text-red-600 dark:text-red-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Batalkan Langganan?</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-2">Kamu akan turun ke paket Starter mulai 1 Juli 2026. Fitur yang akan hilang:</p>
            <ul className="mb-6 space-y-1">
              {["Analisis lebih dari 100 produk", "Pricing Analyzer", "Business Weakness Detector", "Ekspor Excel & CSV"].map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm text-red-700 dark:text-red-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-400 dark:bg-red-500 flex-shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
            <div className="flex gap-3">
              <button
                onClick={() => setShowCancelModal(false)}
                className="flex-1 py-3 border border-gray-300 dark:border-slate-600 rounded-xl text-gray-700 dark:text-gray-300 font-semibold hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors"
              >
                Tetap Pro
              </button>
              <button
                onClick={() => setShowCancelModal(false)}
                className="flex-1 py-3 bg-red-600 text-white rounded-xl font-semibold hover:bg-red-700 transition-colors"
              >
                Ya, Batalkan
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Upgrade Modal */}
      {showUpgradeModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 max-w-md w-full shadow-2xl">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center mb-4">
              <ArrowUpRight className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              {getPlanOrder(showUpgradeModal) > getPlanOrder(currentPlan) ? "Upgrade" : "Turunkan"} ke {plans.find(p => p.id === showUpgradeModal)?.name}?
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              {getPlanOrder(showUpgradeModal) > getPlanOrder(currentPlan)
                ? "Upgrade berlaku segera. Sisa saldo bulan ini akan diprorata."
                : "Penurunan plan berlaku di siklus tagihan berikutnya (1 Juli 2026)."}
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowUpgradeModal(null)}
                className="flex-1 py-3 border border-gray-300 dark:border-slate-600 rounded-xl text-gray-700 dark:text-gray-300 font-semibold hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors"
              >
                Batal
              </button>
              <button
                onClick={() => setShowUpgradeModal(null)}
                className="flex-1 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors"
              >
                Konfirmasi
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
