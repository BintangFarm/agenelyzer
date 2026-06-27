import { useEffect, useState, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Sparkles, CheckCircle } from "lucide-react";
import { collection, addDoc, serverTimestamp, getDocs, query, limit, deleteDoc } from "firebase/firestore";
import { db } from "../lib/firebase";

const analysisSteps = [
  "Pendapatan",
  "Biaya Produk",
  "Biaya Marketplace",
  "Biaya Iklan",
  "Profitabilitas",
  "Kinerja Produk",
  "Struktur Harga",
  "Kelemahan Bisnis",
];

export default function AIAnalysis() {
  const navigate = useNavigate();
  const location = useLocation();
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);
  
  const parsedData = location.state?.parsedData;
  const analysisStarted = useRef(false);

  useEffect(() => {
    // Only run analysis once
    if (parsedData && !analysisStarted.current) {
      analysisStarted.current = true;
      performAnalysis(parsedData);
    }

    const stepInterval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < analysisSteps.length - 1) {
          return prev + 1;
        }
        return prev;
      });
    }, 800);

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev < 100) {
          return prev + 1;
        }
        return prev;
      });
    }, 60);

    // If there is no parsed data (visited directly), just redirect like before
    if (!parsedData) {
      const timer = setTimeout(() => {
        navigate("/dashboard");
      }, 8000);
      return () => {
        clearInterval(stepInterval);
        clearInterval(progressInterval);
        clearTimeout(timer);
      };
    }

    return () => {
      clearInterval(stepInterval);
      clearInterval(progressInterval);
    };
  }, [navigate, parsedData]);

  const performAnalysis = async (data: any[]) => {
     let totalRevenue = 0;
     let totalCost = 0;
     let totalOrders = 0;
     const categoryMap: Record<string, number> = {};
     const revenueByMonth: Record<string, number> = {};
     const productMap: Record<string, { profit: number; revenue: number; sales: number; }> = {};

     data.forEach((row: any) => {
        const keys = Object.keys(row);
        
        // Helper function to find a matching key case-insensitively and ignoring spaces/underscores
        const findKey = (searchTerms: string[]) => {
           return keys.find(k => {
               const cleanKey = k.toLowerCase().replace(/[^a-z0-9]/g, '');
               return searchTerms.some(term => cleanKey.includes(term.replace(/[^a-z0-9]/g, '')));
           }) || "";
        };

        const dateKey = findKey(["tanggal", "date", "waktu"]);
        const productKey = findKey(["namaproduk", "productname", "produk", "nama", "item"]);
        const categoryKey = findKey(["kategori", "category"]);
        
        const unitPriceKey = findKey(["hargajual", "hargaawal", "hargaproduk", "price", "jual"]);
        const totalRevKey = findKey(["omset", "totalpembayaran", "subtotal", "nilai", "penjualan"]);
        
        const unitCostKey = findKey(["hargamodal", "modal", "hpp", "cost", "beli", "pokok"]);
        const totalCostKey = findKey(["biaya", "pengeluaran"]);
        
        const qtyKey = findKey(["jumlahterjual", "jumlah", "qty", "quantity", "terjual", "kuantitas", "pcs"]);

        const date = dateKey ? String(row[dateKey]) : "";
        const productName = productKey ? String(row[productKey]) : "Produk Tanpa Nama";
        const category = categoryKey ? String(row[categoryKey]) : "Lainnya";
        
        const qtyStr = qtyKey ? String(row[qtyKey]) : "1";

        const cleanNumber = (str: string) => {
            if (!str) return 0;
            let s = String(str).replace(/Rp|IDR| /gi, "").trim();
            if (s.includes(".") && s.includes(",")) {
                s = s.replace(/\./g, "").replace(",", ".");
            } else if (s.includes(",")) {
                if (s.split(",").length > 2 || !s.match(/,\d{1,2}$/)) {
                    s = s.replace(/,/g, ""); 
                } else {
                    s = s.replace(",", "."); 
                }
            } else if (s.includes(".")) {
                if (s.split(".").length > 2 || !s.match(/\.\d{1,2}$/)) {
                    s = s.replace(/\./g, ""); 
                }
            }
            const num = Number(s.replace(/[^0-9.-]/g, ""));
            return isNaN(num) ? 0 : num;
        };

        let qty = cleanNumber(qtyStr);
        if (qty === 0) qty = 1;

        let rev = 0;
        let cost = 0;

        if (unitPriceKey && row[unitPriceKey]) {
            const price = cleanNumber(String(row[unitPriceKey]));
            rev = price * qty;
        } else if (totalRevKey && row[totalRevKey]) {
            rev = cleanNumber(String(row[totalRevKey]));
        }

        if (unitCostKey && row[unitCostKey]) {
            const unitCost = cleanNumber(String(row[unitCostKey]));
            cost = unitCost * qty;
        } else if (totalCostKey && row[totalCostKey]) {
            cost = cleanNumber(String(row[totalCostKey]));
        } else {
            // Fallback: estimate cost at 60% of revenue
            cost = rev * 0.6;
        }

        if (rev > 0) {
           const profit = rev - cost;

           totalRevenue += rev;
           totalCost += cost;
           totalOrders += qty;

           // Aggregation by Category
           categoryMap[category] = (categoryMap[category] || 0) + rev;

           // Aggregation by Month
           if (date) {
               const parsedDate = new Date(date);
               if (!isNaN(parsedDate.getTime())) {
                   const month = parsedDate.toLocaleString('id-ID', { month: 'short' });
                   revenueByMonth[month] = (revenueByMonth[month] || 0) + rev;
               } else {
                   revenueByMonth["Bulan Ini"] = (revenueByMonth["Bulan Ini"] || 0) + rev;
               }
           } else {
               revenueByMonth["Bulan Ini"] = (revenueByMonth["Bulan Ini"] || 0) + rev;
           }

           // Aggregation by Product
           if (productName) {
               if (!productMap[productName]) {
                   productMap[productName] = { profit: 0, revenue: 0, sales: 0 };
               }
               productMap[productName].profit += profit;
               productMap[productName].revenue += rev;
               productMap[productName].sales += qty;
           }
        }
     });

     const netProfit = totalRevenue - totalCost;
     const overallMargin = totalRevenue > 0 ? (netProfit / totalRevenue) * 100 : 0;

     // Identify winning/losing products based on profit
     const sortedProducts = Object.entries(productMap).sort((a, b) => b[1].profit - a[1].profit);
     const winningCount = sortedProducts.filter(p => p[1].profit > 0).length;
     const losingCount = sortedProducts.filter(p => p[1].profit <= 0).length;

     if (totalRevenue === 0) {
        alert("Peringatan: Kami tidak dapat menemukan kolom harga atau jumlah di data Anda. Pastikan format kolomnya benar.");
        navigate("/dashboard/upload");
        return;
     }

     // Format data for Recharts UI
     const catColors = ["#3b82f6", "#10b981", "#f59e0b", "#6366f1", "#ec4899", "#8b5cf6"];
     let catIndex = 0;
     const categoryData = Object.entries(categoryMap)
        .map(([name, val]) => ({ name, value: Math.round((val / totalRevenue) * 100) || 0, color: catColors[catIndex++ % catColors.length] }))
        .sort((a, b) => b.value - a.value);

     const revData = Object.entries(revenueByMonth).map(([month, revenue]) => ({ month, revenue }));
     if (revData.length === 0) {
         revData.push({ month: "Saat Ini", revenue: totalRevenue });
     }

     const productsData = Object.entries(productMap).map(([name, data]) => {
         const margin = data.revenue > 0 ? (data.profit / data.revenue) * 100 : 0;
         // Analisa Kesehatan yang lebih komprehensif (Margin & Volume)
         let healthScore = 0;
         if (margin >= 40) healthScore = 100;
         else if (margin >= 20) healthScore = 80 + (margin - 20);
         else if (margin >= 0) healthScore = 50 + (margin * 1.5);
         else if (margin >= -20) healthScore = 20 + ((margin + 20) * 1.5);
         else healthScore = Math.max(0, 20 + margin); // Cepat turun ke 0 jika rugi parah
         
         // Faktor penjualan (Sales Volume)
         if (data.sales > 50) healthScore = Math.min(100, healthScore + 10);
         if (data.sales < 5) healthScore = Math.max(0, healthScore - 10);
         
         healthScore = Math.round(healthScore);
         
         let status = "Sehat";
         if (healthScore < 50) status = "Kritis";
         else if (healthScore < 70) status = "Peringatan";
         
         return {
             name,
             profit: data.profit,
             revenue: data.revenue,
             margin,
             sales: data.sales,
             healthScore,
             status
         };
     }).sort((a, b) => b.profit - a.profit); // Sort by profit descending

     const formatRupiah = (num: number) => new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(num);

     const estimatedGrossProfit = netProfit > 0 ? netProfit * 1.15 : 0;
     const estimatedOperationalCost = totalCost * 0.15;
     const estimatedReturnLosses = totalRevenue * 0.02;

     const kpiData = {
       revenue: { value: formatRupiah(totalRevenue), change: "+0%", isPositive: true },
       grossProfit: { value: formatRupiah(estimatedGrossProfit), change: "+0%", isPositive: true },
       operationalCost: { value: formatRupiah(estimatedOperationalCost), change: "+0%", isPositive: false },
       netProfit: { value: formatRupiah(netProfit), change: "+0%", isPositive: netProfit >= 0 },
       margin: { value: `${overallMargin.toFixed(1)}%`, change: "+0%", isPositive: overallMargin >= 0 },
       orders: { value: new Intl.NumberFormat("id-ID").format(totalOrders), change: "+0%", isPositive: true },
       returnLosses: { value: formatRupiah(estimatedReturnLosses), change: "+0%", isPositive: false },
       winningProducts: { value: winningCount.toString(), change: "Produk", isPositive: true },
       losingProducts: { value: losingCount.toString(), change: "Produk", isPositive: losingCount === 0 },
     };

     // Save calculated analysis to Firestore (Clean up old ones so dashboard shows latest)
     try {
         const q = query(collection(db, "business_health"), limit(5));
         const snapshot = await getDocs(q);
         const deletePromises = snapshot.docs.map(doc => deleteDoc(doc.ref));
         await Promise.all(deletePromises);
         
         await addDoc(collection(db, "business_health"), {
             kpiData,
             revenueData: revData,
             categoryData,
             productsData,
             timestamp: serverTimestamp()
         });
         
         setTimeout(() => {
             navigate("/dashboard");
         }, 7500);
         
     } catch (e) {
         console.error("Error saving analysis", e);
         setTimeout(() => {
             navigate("/dashboard");
         }, 7500);
     }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-green-50 dark:from-slate-900 dark:to-slate-800 p-6 transition-colors duration-300">
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-12 max-w-2xl w-full transition-colors duration-300 border border-gray-100 dark:border-slate-700">
        <div className="flex items-center justify-center gap-3 mb-8">
          <Sparkles className="w-12 h-12 text-blue-600 dark:text-blue-400 animate-pulse" />
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">AI sedang menganalisis data Anda</h1>
        </div>

        {/* Progress Bar */}
        <div className="mb-12">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-gray-600 dark:text-gray-400">Kemajuan Analisis</span>
            <span className="text-sm font-bold text-blue-600 dark:text-blue-400">{progress}%</span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-slate-700 rounded-full h-3">
            <div
              className="bg-gradient-to-r from-blue-600 to-green-600 h-3 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Analysis Steps */}
        <div className="space-y-3">
          {analysisSteps.map((step, index) => (
            <div
              key={step}
              className={`flex items-center gap-4 p-4 rounded-lg transition-all duration-300 ${
                index <= currentStep
                  ? "bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800/50"
                  : "bg-gray-50 dark:bg-slate-700/50 border border-gray-200 dark:border-slate-600"
              }`}
            >
              {index < currentStep ? (
                <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-500" />
              ) : index === currentStep ? (
                <div className="w-6 h-6 border-4 border-blue-600 dark:border-blue-500 border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <div className="w-6 h-6 border-2 border-gray-300 dark:border-gray-500 rounded-full"></div>
              )}
              <span
                className={`font-medium ${
                  index <= currentStep ? "text-gray-900 dark:text-white" : "text-gray-500 dark:text-gray-400"
                }`}
              >
                {step}
              </span>
            </div>
          ))}
        </div>

        <p className="text-center text-gray-600 dark:text-gray-400 mt-8">
          Menganalisis ribuan baris data secara profesional. Harap jangan tutup jendela ini.
        </p>
      </div>
    </div>
  );
}
