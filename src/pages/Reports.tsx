import { FileText, Download, FileSpreadsheet, File, Sparkles } from "lucide-react";

export default function Reports() {
  const handleExport = (format: string) => {
    console.log(`Exporting as ${format}`);
  };

  return (
    <div className="p-8 transition-colors duration-300">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Laporan & Ekspor Data</h1>
        <p className="text-gray-600 dark:text-gray-400">Unduh analisis bisnis Anda dalam berbagai format</p>
      </div>

      {/* Export Options */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <ExportCard
          title="Laporan PDF"
          description="Laporan dengan format profesional lengkap dengan grafik dan wawasan"
          icon={<File className="w-8 h-8" />}
          format="PDF"
          onExport={() => handleExport("PDF")}
        />
        <ExportCard
          title="Ekspor Excel"
          description="Tabel data terperinci untuk analisis yang lebih mendalam"
          icon={<FileSpreadsheet className="w-8 h-8" />}
          format="Excel"
          onExport={() => handleExport("Excel")}
        />
        <ExportCard
          title="Ekspor CSV"
          description="Data mentah dalam format standar (Comma-Separated Values)"
          icon={<FileText className="w-8 h-8" />}
          format="CSV"
          onExport={() => handleExport("CSV")}
        />
        <ExportCard
          title="Ringkasan AI"
          description="Ringkasan eksekutif dengan rekomendasi utama yang dapat ditindaklanjuti"
          icon={<Sparkles className="w-8 h-8" />}
          format="AI Summary"
          onExport={() => handleExport("AI Summary")}
        />
      </div>

      {/* AI Summary Preview */}
      <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 p-8 transition-colors duration-300">
        <div className="flex items-center gap-3 mb-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Ringkasan Bisnis AI</h2>
        </div>

        <div className="space-y-6">
          <Section
            title="Kinerja Keseluruhan"
            content="Bisnis Anda menghasilkan pendapatan sebesar Rp 125.45 Jt dengan laba bersih Rp 32.85 Jt (margin 26.2%). Kinerja Anda jauh di atas rata-rata industri sebesar 18% margin, meskipun masih ada peluang untuk mengoptimalkan harga dan menekan biaya iklan."
          />

          <Section
            title="Produk Unggulan"
            content="Premium Wireless Headphones dan Smart Watch Series 5 adalah produk bintang Anda, menghasilkan 38% dari total laba sementara hanya mewakili 22% dari volume penjualan. Produk-produk ini memiliki margin yang sehat (>30%) dan permintaan pasar yang kuat."
          />

          <Section
            title="Masalah Kritis"
            content="Dua produk (Budget Earbuds dan Cable Organizer Set) saat ini merugi akibat biaya iklan yang tinggi dan margin yang tipis. Pertimbangkan untuk menghentikan penjualan atau segera menyesuaikan harga produk ini untuk mencegah kerugian lebih lanjut."
          />

          <Section
            title="Peluang Pertumbuhan"
            content="Analisis menunjukkan adanya potensi peningkatan pendapatan sebesar Rp 1.8 Jt/bulan dengan menyesuaikan harga pada 5 produk yang dihargai terlalu rendah. Selain itu, mengurangi biaya iklan sebesar 15% pada produk berkinerja rendah dapat menghemat Rp 2.5 Jt/bulan tanpa berdampak signifikan pada penjualan."
          />

          <Section
            title="Rekomendasi Tindakan"
            content={
              <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
                <li>Naikkan harga sebesar 5-8% pada produk-produk terlaris</li>
                <li>Kurangi atau hentikan iklan pada 2 produk yang tidak menguntungkan</li>
                <li>Fokuskan anggaran pemasaran pada kategori Fesyen dan Elektronik</li>
                <li>Buat paket bundling antara inventaris yang lambat terjual dengan produk terlaris</li>
                <li>Negosiasikan harga pemasok yang lebih baik untuk meningkatkan margin sebesar 3-5%</li>
              </ul>
            }
          />

          <Section
            title="Skor Kesehatan Bisnis: 82/100"
            content="Bisnis Anda tergolong sehat dengan fundamental yang kuat. Kekuatan utama meliputi portofolio produk yang beragam dan margin di atas rata-rata. Area utama untuk peningkatan adalah optimasi biaya dan strategi penetapan harga."
          />
        </div>

        <div className="mt-8 pt-6 border-t border-gray-200 dark:border-slate-700">
          <button
            onClick={() => handleExport("Full Report")}
            className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors inline-flex items-center gap-2 font-medium"
          >
            <Download className="w-5 h-5" />
            Unduh Laporan Lengkap
          </button>
        </div>
      </div>
    </div>
  );
}

function ExportCard({ title, description, icon, format, onExport }: { title: string; description: string; icon: React.ReactNode; format: string; onExport: () => void }) {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 p-6 hover:border-blue-300 dark:hover:border-blue-500 transition-colors duration-300">
      <div className="text-blue-600 dark:text-blue-400 mb-4">{icon}</div>
      <h3 className="font-bold text-gray-900 dark:text-white mb-2">{title}</h3>
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{description}</p>
      <button
        onClick={onExport}
        className="w-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 py-2 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors font-medium"
      >
        Ekspor {format}
      </button>
    </div>
  );
}

function Section({ title, content }: { title: string; content: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{title}</h3>
      {typeof content === "string" ? <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{content}</p> : content}
    </div>
  );
}
