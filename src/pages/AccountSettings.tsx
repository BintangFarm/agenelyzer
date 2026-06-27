import { useState, useEffect } from "react";
import { User, Mail, Lock, Bell, Store, Trash2, ShieldCheck, Save, CheckCircle } from "lucide-react";
import { auth, db } from "../lib/firebase";
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";

type Tab = "profil" | "keamanan" | "notifikasi" | "toko";

const marketplaces = [
  { id: "shopee", name: "Shopee", connected: true, account: "@tokobaju_murah", color: "bg-orange-500" },
  { id: "tokopedia", name: "Tokopedia", connected: true, account: "Toko Baju Murah", color: "bg-green-600" },
  { id: "tiktok", name: "TikTok Shop", connected: false, account: "", color: "bg-gray-900" },
  { id: "shopify", name: "Shopify", connected: false, account: "", color: "bg-green-500" },
];

export default function AccountSettings() {
  const [activeTab, setActiveTab] = useState<Tab>("profil");
  const [saved, setSaved] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [businessType, setBusinessType] = useState("Penjual Individu");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        try {
          const userDoc = await getDoc(doc(db, "users", currentUser.uid));
          if (userDoc.exists()) {
            const data = userDoc.data();
            setFirstName(data.firstName || "");
            setLastName(data.lastName || "");
            setPhone(data.phone || "");
            setBusinessType(data.businessType || "Penjual Individu");
          } else {
             if (currentUser.displayName) {
                 const parts = currentUser.displayName.split(" ");
                 setFirstName(parts[0] || "");
                 setLastName(parts.slice(1).join(" ") || "");
             }
          }
        } catch(e) {
          console.error(e);
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleSave = async () => {
    if (user) {
        try {
            await setDoc(doc(db, "users", user.uid), {
                firstName,
                lastName,
                phone,
                businessType,
                email: user.email
            }, { merge: true });
        } catch (e) {}
    }
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
    { id: "profil", label: "Profil", icon: <User className="w-4 h-4" /> },
    { id: "keamanan", label: "Keamanan", icon: <Lock className="w-4 h-4" /> },
    { id: "notifikasi", label: "Notifikasi", icon: <Bell className="w-4 h-4" /> },
    { id: "toko", label: "Integrasi Toko", icon: <Store className="w-4 h-4" /> },
  ];

  return (
    <div className="p-8 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Pengaturan Akun</h1>
        <p className="text-gray-600">Kelola profil, keamanan, dan koneksi toko kamu</p>
      </div>

      <div className="flex gap-6">
        {/* Sidebar tabs */}
        <div className="w-48 flex-shrink-0">
          <nav className="space-y-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors text-left ${
                  activeTab === tab.id
                    ? "bg-blue-50 text-blue-700"
                    : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        <div className="flex-1">
          {activeTab === "profil" && (
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-6">Informasi Profil</h2>

              {/* Avatar */}
              <div className="flex items-center gap-4 mb-6 pb-6 border-b border-gray-100">
                <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center text-white text-2xl font-bold uppercase overflow-hidden">
                  {user?.photoURL ? <img src={user.photoURL} alt="Avatar" className="w-full h-full object-cover" /> : (firstName?.[0] || user?.email?.[0] || 'U')}
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Foto Profil</p>
                  <p className="text-sm text-gray-500 mb-2">JPG atau PNG, maks 2MB</p>
                  <button className="text-sm text-blue-600 hover:text-blue-700 font-medium border border-blue-200 px-3 py-1.5 rounded-lg hover:bg-blue-50 transition-colors">
                    Ganti Foto
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Nama Depan</label>
                    <input value={firstName} onChange={(e) => setFirstName(e.target.value)} className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Nama Belakang</label>
                    <input value={lastName} onChange={(e) => setLastName(e.target.value)} className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5 flex items-center justify-between">
                    <span className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5" />Email</span>
                    {user ? (
                      <span className="flex items-center gap-1 text-green-600 text-xs font-semibold px-2 py-0.5 bg-green-50 rounded-full border border-green-200">
                        <CheckCircle className="w-3.5 h-3.5" /> Akun Terverifikasi
                      </span>
                    ) : null}
                  </label>
                  <input value={user?.email || "Belum Login"} disabled type="email" className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-gray-500 bg-gray-50 focus:outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Nomor WhatsApp</label>
                  <input value={phone} onChange={(e) => setPhone(e.target.value)} type="tel" className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Jenis Bisnis</label>
                  <select value={businessType} onChange={(e) => setBusinessType(e.target.value)} className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option>Penjual Individu</option>
                    <option>UMKM</option>
                    <option>Brand</option>
                    <option>Dropshipper / Reseller</option>
                    <option>Agensi</option>
                  </select>
                </div>
                <div className="pt-2">
                  <button
                    onClick={handleSave}
                    disabled={loading}
                    className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium text-sm transition-all ${
                      saved ? "bg-green-600 text-white" : "bg-blue-600 text-white hover:bg-blue-700"
                    }`}
                  >
                    <Save className="w-4 h-4" />
                    {saved ? "Tersimpan!" : "Simpan Perubahan"}
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === "keamanan" && (
            <div className="space-y-4">
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h2 className="text-lg font-bold text-gray-900 mb-5 flex items-center gap-2">
                  <Lock className="w-5 h-5 text-blue-600" />
                  Ganti Password
                </h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Password Saat Ini</label>
                    <input type="password" placeholder="••••••••" className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Password Baru</label>
                    <input type="password" placeholder="••••••••" className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Konfirmasi Password Baru</label>
                    <input type="password" placeholder="••••••••" className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                  </div>
                  <button className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-lg font-medium text-sm hover:bg-blue-700 transition-colors">
                    <ShieldCheck className="w-4 h-4" />
                    Update Password
                  </button>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h2 className="text-lg font-bold text-gray-900 mb-1 flex items-center gap-2">
                      <ShieldCheck className="w-5 h-5 text-blue-600" />
                      Verifikasi 2 Langkah (2FA)
                    </h2>
                    <p className="text-sm text-gray-500 max-w-lg">Tambahkan lapisan keamanan ekstra ke akun Anda. Setelah diaktifkan, Anda akan diminta memasukkan kode unik (OTP) setiap kali login.</p>
                  </div>
                  <div className="mt-1 flex-shrink-0">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-600">Nonaktif</span>
                  </div>
                </div>
                <button className="text-sm font-medium border border-blue-600 text-blue-600 hover:bg-blue-50 px-5 py-2.5 rounded-lg transition-colors">
                  Aktifkan 2FA
                </button>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h2 className="text-lg font-bold text-gray-900 mb-2">Sesi Aktif</h2>
                <p className="text-sm text-gray-500 mb-4">Perangkat yang sedang login ke akun kamu</p>
                {[
                  { device: "Chrome · macOS", location: "Jakarta, Indonesia", time: "Sekarang · Aktif", current: true },
                  { device: "Safari · iPhone 15", location: "Jakarta, Indonesia", time: "2 jam lalu", current: false },
                ].map((s, i) => (
                  <div key={i} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
                    <div>
                      <p className="font-medium text-gray-900 text-sm">{s.device}</p>
                      <p className="text-xs text-gray-400">{s.location} · {s.time}</p>
                    </div>
                    {s.current ? (
                      <span className="text-xs bg-green-100 text-green-700 px-2.5 py-1 rounded-full font-semibold">Perangkat Ini</span>
                    ) : (
                      <button className="text-xs text-red-600 hover:text-red-700 font-medium">Keluarkan</button>
                    )}
                  </div>
                ))}
              </div>

              <div className="bg-red-50 rounded-xl border border-red-200 p-6">
                <h2 className="text-lg font-bold text-red-900 mb-1 flex items-center gap-2">
                  <Trash2 className="w-5 h-5" />
                  Hapus Akun
                </h2>
                <p className="text-sm text-red-700 mb-4">Tindakan ini permanen dan tidak dapat dibatalkan. Semua data akan dihapus.</p>
                <button className="text-sm text-red-600 border border-red-300 px-4 py-2 rounded-lg hover:bg-red-100 transition-colors font-medium">
                  Hapus Akun Saya
                </button>
              </div>
            </div>
          )}

          {activeTab === "notifikasi" && (
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Bell className="w-5 h-5 text-blue-600" />
                Preferensi Notifikasi
              </h2>
              <div className="space-y-1">
                {[
                  { label: "Laporan analisis siap", desc: "Notifikasi saat AI selesai menganalisis data", on: true },
                  { label: "Peringatan produk rugi", desc: "Alert saat ada produk dengan margin negatif", on: true },
                  { label: "Reminder upload data", desc: "Pengingat mingguan untuk update data penjualan", on: false },
                  { label: "Tips & rekomendasi AI", desc: "Insight bisnis mingguan dari AI AGENELYZER", on: true },
                  { label: "Pembaruan fitur baru", desc: "Info saat ada fitur baru yang diluncurkan", on: false },
                  { label: "Tagihan & invoice", desc: "Notifikasi saat tagihan berhasil atau gagal", on: true },
                ].map((item, i) => (
                  <NotifRow key={i} {...item} />
                ))}
              </div>
              <div className="pt-5 mt-5 border-t border-gray-100">
                <button onClick={handleSave} className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium text-sm transition-all ${saved ? "bg-green-600 text-white" : "bg-blue-600 text-white hover:bg-blue-700"}`}>
                  <Save className="w-4 h-4" />
                  {saved ? "Tersimpan!" : "Simpan Preferensi"}
                </button>
              </div>
            </div>
          )}

          {activeTab === "toko" && (
            <div className="space-y-4">
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h2 className="text-lg font-bold text-gray-900 mb-2 flex items-center gap-2">
                  <Store className="w-5 h-5 text-blue-600" />
                  Integrasi Marketplace
                </h2>
                <p className="text-sm text-gray-500 mb-5">Hubungkan marketplace untuk sinkronisasi data otomatis</p>
                <div className="space-y-3">
                  {marketplaces.map((mp) => (
                    <div key={mp.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-xl">
                      <div className="flex items-center gap-3">
                        <div className={`w-9 h-9 rounded-lg ${mp.color} flex items-center justify-center text-white text-xs font-bold`}>
                          {mp.name[0]}
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900 text-sm">{mp.name}</p>
                          <p className="text-xs text-gray-400">
                            {mp.connected ? mp.account : "Belum terhubung"}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        {mp.connected && (
                          <span className="text-xs bg-green-100 text-green-700 px-2.5 py-1 rounded-full font-semibold">Terhubung</span>
                        )}
                        <button className={`text-sm font-medium px-4 py-1.5 rounded-lg transition-colors ${mp.connected ? "border border-gray-300 text-gray-600 hover:bg-gray-50" : "bg-blue-600 text-white hover:bg-blue-700"}`}>
                          {mp.connected ? "Putuskan" : "Hubungkan"}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function NotifRow({ label, desc, on }: { label: string; desc: string; on: boolean }) {
  const [enabled, setEnabled] = useState(on);
  return (
    <div className="flex items-center justify-between py-4 border-b border-gray-100 last:border-0">
      <div>
        <p className="font-medium text-gray-900 text-sm">{label}</p>
        <p className="text-xs text-gray-400 mt-0.5">{desc}</p>
      </div>
      <button
        onClick={() => setEnabled(!enabled)}
        className={`relative w-11 h-6 rounded-full transition-colors flex-shrink-0 ${enabled ? "bg-blue-600" : "bg-gray-200"}`}
      >
        <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${enabled ? "translate-x-5" : ""}`} />
      </button>
    </div>
  );
}
