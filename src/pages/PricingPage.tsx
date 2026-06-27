import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Sparkles, Check, X, Zap, Building2, Users, ArrowRight, Star } from "lucide-react";

const plans = [
  {
    id: "free",
    name: "Starter",
    description: "Cocok untuk penjual baru yang ingin mulai menganalisis bisnis",
    monthlyPrice: 0,
    yearlyPrice: 0,
    color: "gray",
    icon: <Zap className="w-5 h-5" />,
    cta: "Mulai Gratis",
    ctaVariant: "outline",
    popular: false,
    features: [
      { name: "Upload data hingga 100 produk", included: true },
      { name: "AI Business Health Score", included: true },
      { name: "Laporan dasar (PDF)", included: true },
      { name: "1 marketplace integration", included: true },
      { name: "Analisis produk lanjutan", included: false },
      { name: "Pricing Analyzer", included: false },
      { name: "Business Weakness Detector", included: false },
      { name: "Export Excel & CSV", included: false },
      { name: "Dukungan prioritas", included: false },
      { name: "Multi-user / Tim", included: false },
    ],
    limits: {
      products: "100 produk",
      marketplaces: "1 marketplace",
      reports: "3 laporan/bulan",
      users: "1 pengguna",
    },
  },
  {
    id: "pro",
    name: "Pro",
    description: "Untuk penjual aktif yang butuh analisis mendalam dan rekomendasi AI",
    monthlyPrice: 149000,
    yearlyPrice: 119000,
    color: "blue",
    icon: <Star className="w-5 h-5" />,
    cta: "Mulai Pro",
    ctaVariant: "primary",
    popular: true,
    features: [
      { name: "Upload data hingga 2.000 produk", included: true },
      { name: "AI Business Health Score", included: true },
      { name: "Laporan lengkap (PDF, Excel)", included: true },
      { name: "5 marketplace integration", included: true },
      { name: "Analisis produk lanjutan", included: true },
      { name: "Pricing Analyzer", included: true },
      { name: "Business Weakness Detector", included: true },
      { name: "Export Excel & CSV", included: true },
      { name: "Dukungan prioritas (email)", included: true },
      { name: "Multi-user / Tim", included: false },
    ],
    limits: {
      products: "2.000 produk",
      marketplaces: "5 marketplace",
      reports: "Tidak terbatas",
      users: "1 pengguna",
    },
  },
  {
    id: "business",
    name: "Business",
    description: "Untuk brand, agensi, dan reseller dengan skala besar dan kebutuhan tim",
    monthlyPrice: 399000,
    yearlyPrice: 319000,
    color: "green",
    icon: <Building2 className="w-5 h-5" />,
    cta: "Mulai Business",
    ctaVariant: "green",
    popular: false,
    features: [
      { name: "Upload data tidak terbatas", included: true },
      { name: "AI Business Health Score", included: true },
      { name: "Laporan white-label (PDF, Excel)", included: true },
      { name: "Semua marketplace (tidak terbatas)", included: true },
      { name: "Analisis produk lanjutan", included: true },
      { name: "Pricing Analyzer", included: true },
      { name: "Business Weakness Detector", included: true },
      { name: "Export Excel & CSV", included: true },
      { name: "Dukungan prioritas (chat + telepon)", included: true },
      { name: "Multi-user / Tim (hingga 10 user)", included: true },
    ],
    limits: {
      products: "Tidak terbatas",
      marketplaces: "Semua platform",
      reports: "Tidak terbatas",
      users: "Hingga 10 pengguna",
    },
  },
];

const faqs = [
  {
    q: "Apakah saya bisa ganti plan kapan saja?",
    a: "Ya, kamu bisa upgrade atau downgrade plan kapan saja. Perubahan berlaku di siklus billing berikutnya, dan kami akan prorata sisa saldo.",
  },
  {
    q: "Metode pembayaran apa yang diterima?",
    a: "Kami menerima kartu kredit/debit (Visa, Mastercard), transfer bank, GoPay, OVO, DANA, dan virtual account semua bank.",
  },
  {
    q: "Apakah ada garansi uang kembali?",
    a: "Ya! Kami memberikan garansi uang kembali 14 hari tanpa pertanyaan untuk plan berbayar pertama kamu.",
  },
  {
    q: "Apakah data saya aman?",
    a: "Data kamu dienkripsi end-to-end dan disimpan di server berstandar ISO 27001. Kami tidak menjual atau membagikan data kamu ke pihak ketiga.",
  },
  {
    q: "Bagaimana cara menghubungkan marketplace?",
    a: "Setelah daftar, kamu bisa upload file CSV/Excel dari Shopee, Tokopedia, TikTok Shop, atau Shopify langsung dari dashboard. Panduan step-by-step tersedia.",
  },
];

export default function PricingPage() {
  const [isYearly, setIsYearly] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const navigate = useNavigate();

  const formatPrice = (price: number) => {
    if (price === 0) return "Gratis";
    return `Rp ${price.toLocaleString("id-ID")}`;
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 transition-colors duration-300">
      {/* Header */}
      <header className="border-b border-gray-200 dark:border-gray-800 sticky top-0 bg-white/95 dark:bg-slate-900/95 backdrop-blur z-10 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <img src="/logo.png" alt="Agenelyzer Logo" className="w-7 h-7 object-contain" />
            <span className="text-xl font-bold text-gray-900 dark:text-white">AGENELYZER</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link to="/login" className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors text-sm font-medium">
              Masuk
            </Link>
            <Link to="/register" className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
              Daftar Sekarang
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="text-center pt-20 pb-12 px-6">
        <div className="inline-flex items-center gap-2 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-4 py-2 rounded-full text-sm font-medium mb-6 border border-blue-200 dark:border-blue-800/50">
          <Sparkles className="w-4 h-4" />
          Hemat hingga 20% dengan tagihan tahunan
        </div>
        <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
          Pilih Plan yang Sesuai<br />
          <span className="text-blue-600 dark:text-blue-500">Skala Bisnismu</span>
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-10">
          Mulai gratis, upgrade kapan saja. Tidak perlu kartu kredit untuk plan Starter.
        </p>

        {/* Billing toggle */}
        <div className="inline-flex items-center gap-4 bg-gray-100 dark:bg-slate-800 rounded-xl p-1.5 transition-colors">
          <button
            onClick={() => setIsYearly(false)}
            className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-all ${!isYearly ? "bg-white dark:bg-slate-700 text-gray-900 dark:text-white shadow-sm" : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"}`}
          >
            Bulanan
          </button>
          <button
            onClick={() => setIsYearly(true)}
            className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${isYearly ? "bg-white dark:bg-slate-700 text-gray-900 dark:text-white shadow-sm" : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"}`}
          >
            Tahunan
            {isYearly && (
              <span className="bg-green-100 dark:bg-green-900/50 text-green-700 dark:text-green-400 text-xs px-2 py-0.5 rounded-full font-semibold">-20%</span>
            )}
            {!isYearly && (
              <span className="bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400 text-xs px-2 py-0.5 rounded-full">Hemat 20%</span>
            )}
          </button>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((plan) => {
            const price = isYearly ? plan.yearlyPrice : plan.monthlyPrice;
            return (
              <div
                key={plan.id}
                className={`relative rounded-2xl border-2 p-8 flex flex-col transition-all duration-300 hover:-translate-y-1 bg-white dark:bg-slate-800 ${
                  plan.popular
                    ? "border-blue-500 shadow-xl shadow-blue-100 dark:shadow-blue-900/20"
                    : "border-gray-200 dark:border-slate-700 shadow-sm hover:shadow-md dark:shadow-none"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="bg-blue-600 text-white text-xs font-bold px-4 py-1.5 rounded-full tracking-wide">
                      PALING POPULER
                    </span>
                  </div>
                )}

                <div className="mb-6">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${
                      plan.color === "blue"
                        ? "bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400"
                        : plan.color === "green"
                        ? "bg-green-100 dark:bg-green-900/40 text-green-600 dark:text-green-400"
                        : "bg-gray-100 dark:bg-slate-700 text-gray-600 dark:text-gray-300"
                    }`}
                  >
                    {plan.icon}
                  </div>
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-1">{plan.name}</h2>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{plan.description}</p>
                </div>

                <div className="mb-6">
                  <div className="flex items-end gap-1">
                    <span className="text-4xl font-bold text-gray-900 dark:text-white">{formatPrice(price)}</span>
                    {price > 0 && (
                      <span className="text-gray-500 dark:text-gray-400 mb-1.5 text-sm">/bulan</span>
                    )}
                  </div>
                  {isYearly && price > 0 && (
                    <p className="text-sm text-green-600 dark:text-green-400 mt-1 font-medium">
                      Hemat Rp {((plan.monthlyPrice - plan.yearlyPrice) * 12).toLocaleString("id-ID")}/tahun
                    </p>
                  )}
                  {price === 0 && (
                    <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">Selamanya gratis</p>
                  )}
                </div>

                <button
                  onClick={() => navigate("/register")}
                  className={`w-full py-3 rounded-xl font-semibold text-sm mb-8 transition-all flex items-center justify-center gap-2 ${
                    plan.ctaVariant === "primary"
                      ? "bg-blue-600 text-white hover:bg-blue-700 shadow-md shadow-blue-200 dark:shadow-none"
                      : plan.ctaVariant === "green"
                      ? "bg-green-600 text-white hover:bg-green-700 shadow-md shadow-green-200 dark:shadow-none"
                      : "border-2 border-gray-300 dark:border-slate-600 text-gray-700 dark:text-gray-200 hover:border-gray-400 dark:hover:border-slate-500 hover:bg-gray-50 dark:hover:bg-slate-700"
                  }`}
                >
                  {plan.cta}
                  <ArrowRight className="w-4 h-4" />
                </button>

                {/* Limits */}
                <div className="bg-gray-50 dark:bg-slate-700/50 rounded-xl p-4 mb-6 grid grid-cols-2 gap-3 border border-transparent dark:border-slate-700">
                  {Object.entries(plan.limits).map(([key, val]) => (
                    <div key={key}>
                      <p className="text-xs text-gray-400 dark:text-gray-500 capitalize">{key === "products" ? "Produk" : key === "marketplaces" ? "Marketplace" : key === "reports" ? "Laporan" : "Pengguna"}</p>
                      <p className="text-xs font-semibold text-gray-700 dark:text-gray-300">{val}</p>
                    </div>
                  ))}
                </div>

                <ul className="space-y-3 flex-1">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      {feature.included ? (
                        <Check className="w-4 h-4 text-green-500 dark:text-green-400 flex-shrink-0 mt-0.5" />
                      ) : (
                        <X className="w-4 h-4 text-gray-300 dark:text-gray-600 flex-shrink-0 mt-0.5" />
                      )}
                      <span className={`text-sm ${feature.included ? "text-gray-700 dark:text-gray-300" : "text-gray-400 dark:text-gray-500"}`}>
                        {feature.name}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Enterprise callout */}
        <div className="mt-8 bg-gradient-to-r from-gray-900 to-gray-800 dark:from-slate-800 dark:to-slate-900 border dark:border-slate-700 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
              <Users className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-white font-bold text-lg">Enterprise / Agensi Besar</h3>
              <p className="text-gray-400 text-sm">Untuk tim 10+ pengguna, white-label, API akses, dan onboarding khusus</p>
            </div>
          </div>
          <a
            href="mailto:hello@agenelyzer.id"
            className="flex-shrink-0 bg-white text-gray-900 px-6 py-3 rounded-xl font-semibold text-sm hover:bg-gray-100 transition-colors flex items-center gap-2"
          >
            Hubungi Sales
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-gray-50 dark:bg-slate-800/50 py-20 px-6 transition-colors duration-300">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-12">Pertanyaan yang Sering Ditanyakan</h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 overflow-hidden transition-colors">
                <button
                  className="w-full text-left px-6 py-5 flex items-center justify-between gap-4"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className="font-semibold text-gray-900 dark:text-white">{faq.q}</span>
                  <span className={`text-gray-400 dark:text-gray-500 transition-transform flex-shrink-0 ${openFaq === i ? "rotate-45" : ""}`}>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </span>
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-5 border-t border-gray-100 dark:border-slate-700 pt-4">
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 text-center bg-white dark:bg-slate-900 transition-colors duration-300">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Siap tingkatkan profitabilitas bisnismu?</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-8">Mulai gratis sekarang, upgrade kapan saja</p>
        <Link
          to="/register"
          className="inline-flex items-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200 dark:shadow-none"
        >
          <Sparkles className="w-5 h-5" />
          Coba Gratis Sekarang
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-8 px-6 transition-colors duration-300">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-400 dark:text-gray-500">
          <div className="flex items-center gap-2">
            <img src="/logo.png" alt="Agenelyzer Logo" className="w-5 h-5 object-contain" />
            <span className="font-bold text-gray-900 dark:text-white">AGENELYZER</span>
            <span>© 2026</span>
          </div>
          <div className="flex items-center gap-6">
            <Link to="/login" className="hover:text-gray-600 dark:hover:text-gray-300 transition-colors">Masuk</Link>
            <a href="#" className="hover:text-gray-600 dark:hover:text-gray-300 transition-colors">Syarat & Ketentuan</a>
            <a href="#" className="hover:text-gray-600 dark:hover:text-gray-300 transition-colors">Privasi</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
