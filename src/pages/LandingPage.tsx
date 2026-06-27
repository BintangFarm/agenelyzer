import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { 
  TrendingUp, Target, DollarSign, AlertCircle, Upload, Search, 
  LineChart, CheckCircle, Sparkles, Zap, Star, Building2, Check, X, ArrowRight 
} from "lucide-react";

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
    id: "business",
    name: "Business",
    description: "Untuk brand, agensi, dan reseller skala besar dan tim",
    monthlyPrice: 399000,
    yearlyPrice: 319000,
    color: "green",
    icon: <Building2 className="w-5 h-5" />,
    cta: "Mulai Business",
    ctaVariant: "green",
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

export default function LandingPage() {
  const [isYearly, setIsYearly] = useState(false);
  const navigate = useNavigate();

  const formatPrice = (price: number) => {
    if (price === 0) return "Gratis";
    return `Rp ${price.toLocaleString("id-ID")}`;
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans selection:bg-blue-200 dark:selection:bg-blue-900 transition-colors duration-300">
      {/* Background Decor */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-blue-400/20 dark:bg-blue-900/20 blur-[120px]" />
        <div className="absolute top-[20%] -right-[10%] w-[40%] h-[40%] rounded-full bg-purple-400/20 dark:bg-purple-900/20 blur-[120px]" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-gray-100 dark:border-slate-800 shadow-sm/50 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src="/logo.png" alt="Agenelyzer Logo" className="w-8 h-8 object-contain" />
            <span className="text-2xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-indigo-800 dark:from-blue-400 dark:to-indigo-400 tracking-tight">AGENELYZER</span>
          </div>
          <div className="flex items-center gap-6">
            <Link to="/pricing" className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
              Harga
            </Link>
            <Link to="/login" className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
              Masuk
            </Link>
            <Link to="/register" className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-5 py-2.5 rounded-full font-medium hover:shadow-lg hover:shadow-blue-500/30 hover:-translate-y-0.5 transition-all duration-300">
              Daftar Gratis
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-24 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100/50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800/50 text-blue-700 dark:text-blue-300 text-sm font-medium mb-8 animate-fade-in-up">
          <Sparkles className="w-4 h-4 text-blue-600 dark:text-blue-400" />
          <span>Analitik E-Commerce Bertenaga AI</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 dark:text-white mb-8 tracking-tight leading-tight">
          Ubah Data Penjualan Anda <br className="hidden md:block" />
          Menjadi <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 dark:from-blue-400 dark:via-indigo-400 dark:to-purple-400">Keuntungan Murni.</span>
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed">
          Unggah data marketplace Anda dan biarkan AI kami mengidentifikasi kerugian tersembunyi, kesalahan harga, produk unggulan, dan peluang pertumbuhan besar secara instan.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/register" className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 rounded-full hover:shadow-2xl hover:shadow-blue-500/40 hover:-translate-y-1 transition-all duration-300 text-lg font-semibold flex items-center justify-center gap-2">
            Mulai Analisis Gratis <ArrowRight className="w-5 h-5" />
          </Link>
          <button className="w-full sm:w-auto bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-700 dark:text-gray-200 px-8 py-4 rounded-full hover:bg-gray-50 dark:hover:bg-slate-700 hover:border-gray-300 dark:hover:border-slate-600 transition-all duration-300 text-lg font-semibold shadow-sm">
            Lihat Demo Langsung
          </button>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="relative z-10 bg-white dark:bg-slate-900 py-24 border-y border-gray-100 dark:border-slate-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Mengapa Memilih AGENELYZER?</h2>
            <p className="text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">Berhenti menebak. Buat keputusan berdasarkan data yang berdampak langsung pada keuntungan Anda.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <BenefitCard
              icon={<CheckCircle className="w-7 h-7" />}
              title="Identifikasi Produk Unggulan"
              desc="Ketahui secara instan produk mana yang benar-benar memberikan keuntungan bersih untuk Anda."
              color="text-green-600 dark:text-green-400"
              bg="bg-green-100 dark:bg-green-900/30"
            />
            <BenefitCard
              icon={<AlertCircle className="w-7 h-7" />}
              title="Hentikan Kerugian"
              desc="Deteksi kerugian tersembunyi dari biaya iklan, potongan admin, dan biaya operasional."
              color="text-red-600 dark:text-red-400"
              bg="bg-red-100 dark:bg-red-900/30"
            />
            <BenefitCard
              icon={<DollarSign className="w-7 h-7" />}
              title="Harga Pintar"
              desc="Dapatkan rekomendasi berbasis AI yang akurat untuk harga jual paling ideal."
              color="text-emerald-600 dark:text-emerald-400"
              bg="bg-emerald-100 dark:bg-emerald-900/30"
            />
            <BenefitCard
              icon={<TrendingUp className="w-7 h-7" />}
              title="Atasi Penurunan Penjualan"
              desc="Pahami mengapa penjualan Anda menurun dan pelajari cara paling efektif untuk memperbaikinya."
              color="text-blue-600 dark:text-blue-400"
              bg="bg-blue-100 dark:bg-blue-900/30"
            />
            <BenefitCard
              icon={<Target className="w-7 h-7" />}
              title="Temukan Kelemahan Bisnis"
              desc="Temukan celah operasional sebelum kelemahan tersebut menghancurkan margin keuntungan Anda."
              color="text-purple-600 dark:text-purple-400"
              bg="bg-purple-100 dark:bg-purple-900/30"
            />
            <BenefitCard
              icon={<Sparkles className="w-7 h-7" />}
              title="Rekomendasi Cerdas AI"
              desc="Terima rencana tindakan yang disesuaikan secara khusus untuk mengembangkan toko Anda."
              color="text-indigo-600 dark:text-indigo-400"
              bg="bg-indigo-100 dark:bg-indigo-900/30"
            />
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="relative z-10 py-24 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Cara Kerjanya</h2>
            <p className="text-lg text-gray-500 dark:text-gray-400">Ubah data mentah Anda menjadi wawasan yang dapat ditindaklanjuti dalam 4 langkah mudah.</p>
          </div>
          <div className="grid md:grid-cols-4 gap-12 relative">
            {/* Connecting Line */}
            <div className="hidden md:block absolute top-[45px] left-[10%] right-[10%] h-[2px] bg-gradient-to-r from-blue-200 via-indigo-200 to-purple-200 dark:from-blue-900 dark:via-indigo-900 dark:to-purple-900 -z-10" />
            
            <StepCard
              number="1"
              icon={<Upload className="w-8 h-8" />}
              title="Ekspor Data"
              description="Ekspor data transaksi toko Anda dari Shopee, Tokopedia, TikTok Shop, atau Shopify."
            />
            <StepCard
              number="2"
              icon={<Search className="w-8 h-8" />}
              title="Unggah File"
              description="Cukup seret dan letakkan (drag and drop) file Anda langsung ke platform kami."
            />
            <StepCard
              number="3"
              icon={<Sparkles className="w-8 h-8" />}
              title="Analisis AI"
              description="Sistem AI kami akan langsung memproses angka dan menganalisis polanya."
            />
            <StepCard
              number="4"
              icon={<LineChart className="w-8 h-8" />}
              title="Dapatkan Wawasan"
              description="Terima laporan komprehensif, saran harga, dan langkah optimasi bisnis."
            />
          </div>
        </div>
      </section>

      {/* Pricing Section (Added Above Footer) */}
      <section className="relative z-10 bg-white dark:bg-slate-900 py-24 border-t border-gray-100 dark:border-slate-800 transition-colors duration-300">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Investasi Untuk Pertumbuhan Bisnis</h2>
            <p className="text-lg text-gray-500 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
              Pilih paket yang sesuai dengan skala bisnismu. Mulai gratis, upgrade kapan saja.
            </p>

            {/* Billing Toggle */}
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

          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan) => {
              const price = isYearly ? plan.yearlyPrice : plan.monthlyPrice;
              return (
                <div
                  key={plan.id}
                  className={`relative rounded-3xl border p-8 flex flex-col transition-all duration-300 hover:-translate-y-2 bg-white dark:bg-slate-800 ${
                    plan.popular
                      ? "border-blue-500 shadow-2xl shadow-blue-500/20 dark:shadow-blue-900/30"
                      : "border-gray-200 dark:border-slate-700 shadow-lg shadow-gray-200/40 dark:shadow-none hover:shadow-xl"
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="bg-blue-600 text-white text-[11px] font-bold px-4 py-1.5 rounded-full tracking-wider uppercase shadow-sm">
                      PALING POPULER
                    </span>
                  </div>
                  )}

                  <div className="mb-6">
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
                    <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{plan.description}</p>
                  </div>

                  <div className="mb-8">
                    <div className="flex items-end gap-1">
                      <span className="text-5xl font-black text-gray-900 dark:text-white tracking-tight">{formatPrice(price)}</span>
                      {price > 0 && <span className="text-gray-500 dark:text-gray-400 mb-2 font-medium">/bln</span>}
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

                  <button
                    onClick={() => navigate("/register")}
                    className={`w-full py-4 rounded-xl font-bold text-sm mb-8 transition-all duration-300 flex items-center justify-center gap-2 ${
                      plan.ctaVariant === "primary"
                        ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:shadow-lg hover:shadow-blue-500/30 hover:-translate-y-0.5"
                        : plan.ctaVariant === "green"
                        ? "bg-gradient-to-r from-green-600 to-emerald-600 text-white hover:shadow-lg hover:shadow-green-500/30 hover:-translate-y-0.5"
                        : "bg-white dark:bg-slate-800 border-2 border-gray-200 dark:border-slate-600 text-gray-800 dark:text-gray-200 hover:border-gray-300 dark:hover:border-slate-500 hover:bg-gray-50 dark:hover:bg-slate-700"
                    }`}
                  >
                    {plan.cta}
                  </button>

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
      </section>

      {/* CTA Section */}
      <section className="relative z-10 py-24 bg-gray-900 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/40 via-indigo-900/40 to-purple-900/40 mix-blend-multiply" />
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/20 rounded-full blur-[100px]" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/20 rounded-full blur-[100px]" />
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
            Siap memaksimalkan keuntungan Anda?
          </h2>
          <p className="text-xl text-blue-100/80 mb-10">
            Bergabung dengan ratusan penjual yang mempercayai AGENELYZER untuk mendominasi marketplace mereka.
          </p>
          <Link to="/register" className="bg-white text-gray-900 px-10 py-5 rounded-full hover:shadow-2xl hover:shadow-white/20 hover:-translate-y-1 transition-all duration-300 text-lg font-bold inline-flex items-center gap-2">
            Mulai Analisis Gratis <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-950 text-gray-400 py-16 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col items-center md:items-start gap-4">
            <div className="flex items-center gap-3">
              <img src="/logo.png" alt="Agenelyzer Logo" className="w-8 h-8 object-contain" />
              <span className="text-2xl font-bold text-white tracking-tight">AGENELYZER</span>
            </div>
            <p className="text-sm">Memberdayakan penjual dengan profitabilitas berbasis AI.</p>
          </div>
          
          <div className="flex gap-8 text-sm font-medium">
            <Link to="/pricing" className="hover:text-white transition-colors">Harga</Link>
            <Link to="/login" className="hover:text-white transition-colors">Masuk</Link>
            <Link to="/register" className="hover:text-white transition-colors">Daftar</Link>
          </div>

          <p className="text-sm">© 2026 AGENELYZER. Hak Cipta Dilindungi.</p>
        </div>
      </footer>
    </div>
  );
}

function BenefitCard({ icon, title, desc, color, bg }: { icon: React.ReactNode; title: string; desc: string; color: string; bg: string }) {
  return (
    <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl border border-gray-100 dark:border-slate-700 hover:border-blue-200 dark:hover:border-slate-500 hover:shadow-xl hover:shadow-blue-900/5 dark:hover:shadow-none transition-all duration-300 hover:-translate-y-1 group">
      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110 ${bg} ${color}`}>
        {icon}
      </div>
      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{title}</h3>
      <p className="text-gray-500 dark:text-gray-400 leading-relaxed">{desc}</p>
    </div>
  );
}

function StepCard({ number, icon, title, description }: { number: string; icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="text-center relative group">
      <div className="w-20 h-20 bg-white dark:bg-slate-800 shadow-lg border border-gray-100 dark:border-slate-700 rounded-2xl flex items-center justify-center mx-auto mb-6 relative z-10 transition-transform duration-300 group-hover:-translate-y-2 group-hover:shadow-xl group-hover:border-blue-200 dark:group-hover:border-slate-500">
        <div className="absolute -top-3 -right-3 w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold shadow-md">
          {number}
        </div>
        <div className="text-blue-600 dark:text-blue-400 transition-transform duration-300 group-hover:scale-110">
          {icon}
        </div>
      </div>
      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{title}</h3>
      <p className="text-gray-500 dark:text-gray-400 leading-relaxed text-sm">{description}</p>
    </div>
  );
}
