import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  ShieldCheck,
  Sparkles,
  Target,
  Wallet,
  Users,
  Star,
  Shield,
  Play,
  Menu,
} from "lucide-react";
import { LogoIcon } from "@/components/ui/logo";

const TOP_FEATURES = [
  {
    icon: BarChart3,
    title: "Dashboard Komprehensif",
    desc: "Lihat kondisi finansialmu dalam satu tampilan.",
  },
  {
    icon: ShieldCheck,
    title: "Keamanan Terpercaya",
    desc: "Data kamu aman dengan standar keamanan tinggi.",
  },
  {
    icon: Sparkles,
    title: "AI Copilot",
    desc: "Dapatkan insight dan saran finansial yang relevan.",
  },
  {
    icon: Target,
    title: "Financial Goals",
    desc: "Wujudkan rencana keuanganmu secara bertahap.",
  },
  {
    icon: Wallet,
    title: "Multi-Wallet",
    desc: "Kelola bank, e-wallet, investasi, dan lainnya.",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#F7F9F8] text-zinc-900 flex flex-col selection:bg-[#11382B] selection:text-white overflow-x-hidden">
      {/* Subtle lightweight organic background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden z-0"
      >
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#E3EDE7]/70 blur-3xl" />
        <div className="absolute top-1/3 -left-32 w-80 h-80 rounded-full bg-[#E6EFEA]/60 blur-3xl" />
      </div>

      {/* Navigation Header */}
      <header className="sticky top-0 z-40 bg-[#F7F9F8]/85 backdrop-blur-md border-b border-zinc-200/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="inline-flex items-center gap-2.5 shrink-0">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-zinc-950 text-white shadow-sm">
              <LogoIcon size={16} className="text-white" />
            </div>
            <span className="text-base font-extrabold tracking-tight text-zinc-950">
              Tama<span className="font-semibold text-zinc-700">Wallet</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-600">
            <Link
              href="/"
              className="text-zinc-950 font-semibold border-b-2 border-[#11382B] pb-0.5"
            >
              Beranda
            </Link>
            <a href="#fitur" className="hover:text-zinc-950 transition-colors">
              Fitur
            </a>
            <a
              href="#keamanan"
              className="hover:text-zinc-950 transition-colors"
            >
              Keamanan
            </a>
            <a href="#faq" className="hover:text-zinc-950 transition-colors">
              FAQ
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 h-9 px-4 rounded-xl bg-[#11382B] text-white text-xs sm:text-sm font-semibold hover:bg-[#0B281E] transition-colors shadow-sm"
            >
              <span>Mulai Sekarang</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>

            {/* Lightweight CSS-only Mobile Menu */}
            <details className="relative md:hidden">
              <summary className="list-none cursor-pointer p-2 rounded-xl border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50">
                <Menu className="h-4 w-4" />
                <span className="sr-only">Menu</span>
              </summary>
              <div className="absolute right-0 mt-2 w-48 rounded-2xl bg-white border border-zinc-200 shadow-lg p-2 flex flex-col gap-1 z-50">
                <Link
                  href="/"
                  className="px-3 py-2 rounded-xl text-sm font-semibold text-[#11382B] bg-[#E8F3ED]"
                >
                  Beranda
                </Link>
                <a
                  href="#fitur"
                  className="px-3 py-2 rounded-xl text-sm font-medium text-zinc-600 hover:bg-zinc-50"
                >
                  Fitur
                </a>
                <a
                  href="#keamanan"
                  className="px-3 py-2 rounded-xl text-sm font-medium text-zinc-600 hover:bg-zinc-50"
                >
                  Keamanan
                </a>
                <a
                  href="#faq"
                  className="px-3 py-2 rounded-xl text-sm font-medium text-zinc-600 hover:bg-zinc-50"
                >
                  FAQ
                </a>
              </div>
            </details>
          </div>
        </div>
      </header>

      <main className="relative z-10 flex-1">
        {/* Hero Section */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-14 lg:pt-16 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-5 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E5F2EA] border border-[#CBE5D5] text-[#11382B] text-xs font-semibold">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Gratis selamanya
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight text-zinc-950 leading-[1.12]">
                Keuangan lebih jelas.
                <br />
                Keputusan lebih tenang.
              </h1>

              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed max-w-md mx-auto lg:mx-0">
                Kelola saldo, atur pengeluaran, dan capai tujuan finansial
                dengan satu aplikasi yang simpel dan powerful.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-1">
                <Link
                  href="/login"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-11 px-6 rounded-xl bg-[#11382B] text-white text-sm font-semibold hover:bg-[#0B281E] active:scale-[0.99] transition-all shadow-sm"
                >
                  <span>Mulai Sekarang</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="#fitur"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-white/80 border border-zinc-200/80 text-zinc-800 text-sm font-semibold hover:bg-white transition-colors"
                >
                  <span>Lihat Demo</span>
                  <Play className="h-3.5 w-3.5 fill-zinc-800" />
                </a>
              </div>

              {/* Stats Row */}
              <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-6 sm:gap-8 border-t border-zinc-200/70">
                <div className="flex items-center gap-2.5 text-left">
                  <div className="p-2 rounded-lg bg-white border border-zinc-200/80 text-zinc-700">
                    <Users className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-extrabold text-zinc-950 leading-none">
                      10K+
                    </p>
                    <p className="text-[11px] text-zinc-500 mt-0.5">
                      Pengguna Aktif
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 text-left">
                  <div className="p-2 rounded-lg bg-white border border-zinc-200/80 text-zinc-700">
                    <Star className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-extrabold text-zinc-950 leading-none">
                      4.9/5
                    </p>
                    <p className="text-[11px] text-zinc-500 mt-0.5">
                      Rating Pengguna
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 text-left">
                  <div className="p-2 rounded-lg bg-white border border-zinc-200/80 text-zinc-700">
                    <Shield className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-extrabold text-zinc-950 leading-none">
                      100%
                    </p>
                    <p className="text-[11px] text-zinc-500 mt-0.5">
                      Privasi Terjaga
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Device Mockups (Pure HTML/CSS - Ultra Lightweight) */}
            <div className="lg:col-span-7 relative">
              {/* Desktop Browser Mockup */}
              <div className="rounded-2xl bg-white border border-zinc-200/90 shadow-xl overflow-hidden">
                {/* Browser Top Bar */}
                <div className="h-8 bg-zinc-50 border-b border-zinc-200/70 px-3 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </div>
                  <div className="text-[10px] text-zinc-400 font-medium">
                    app.tamawallet.id
                  </div>
                  <div className="w-8" />
                </div>

                {/* App Content */}
                <div className="grid grid-cols-12 bg-[#FAFBFB] p-3 sm:p-4 gap-3">
                  {/* Mini Sidebar (hidden on very small screens) */}
                  <div className="hidden sm:flex sm:col-span-3 flex-col justify-between bg-white rounded-xl border border-zinc-200/70 p-2.5">
                    <div className="space-y-2">
                      <div className="flex items-center gap-1.5 px-1">
                        <div className="h-5 w-5 rounded-md bg-zinc-950 flex items-center justify-center">
                          <LogoIcon size={10} className="text-white" />
                        </div>
                        <span className="text-[11px] font-bold text-zinc-900">
                          TamaWallet
                        </span>
                      </div>
                      <div className="px-2 py-1.5 rounded-lg bg-[#11382B] text-white text-[10px] font-semibold text-center">
                        + Catat Transaksi
                      </div>
                      <div className="space-y-0.5 pt-1 text-[10px] text-zinc-500">
                        <div className="px-2 py-1 rounded-md bg-zinc-100 text-zinc-900 font-semibold">
                          Dashboard
                        </div>
                        <div className="px-2 py-1">Transaksi</div>
                        <div className="px-2 py-1">Kantong</div>
                        <div className="px-2 py-1">Goals</div>
                        <div className="px-2 py-1">Insight</div>
                      </div>
                    </div>
                  </div>

                  {/* Main Dashboard Area */}
                  <div className="col-span-12 sm:col-span-9 space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-[10px] text-zinc-500">
                          Selamat Sore,
                        </p>
                        <p className="text-xs sm:text-sm font-bold text-zinc-950">
                          Bangsuryapratama ✨
                        </p>
                      </div>
                      <span className="text-[10px] px-2 py-1 rounded-full bg-white border border-zinc-200 text-zinc-600 font-medium">
                        Oct 2026
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
                      {/* Dark Balance Card */}
                      <div className="sm:col-span-7 rounded-xl bg-zinc-950 text-white p-3.5 space-y-2.5">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] text-zinc-400">
                            Total Saldo
                          </span>
                          <span className="text-[9px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-medium">
                            Aman
                          </span>
                        </div>
                        <p className="text-lg sm:text-xl font-extrabold tracking-tight">
                          Rp 9.500.000
                        </p>
                        <div className="grid grid-cols-2 gap-2 pt-1">
                          <div className="rounded-lg bg-white/10 px-2.5 py-1.5">
                            <p className="text-[9px] text-zinc-400">
                              Uang Masuk
                            </p>
                            <p className="text-[11px] font-bold text-emerald-400">
                              +Rp 18.500.000
                            </p>
                          </div>
                          <div className="rounded-lg bg-white/10 px-2.5 py-1.5">
                            <p className="text-[9px] text-zinc-400">
                              Uang Keluar
                            </p>
                            <p className="text-[11px] font-bold text-rose-400">
                              -Rp 324.000
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Kantong Duit Mini List */}
                      <div className="sm:col-span-5 rounded-xl bg-white border border-zinc-200/80 p-3 space-y-2">
                        <p className="text-[10px] font-bold text-zinc-900">
                          Kantong Duit (4)
                        </p>
                        <div className="space-y-1.5 text-[10px]">
                          <div className="flex justify-between items-center">
                            <span className="text-zinc-600 truncate">
                              BCA Tahapan
                            </span>
                            <span className="font-semibold text-zinc-900">
                              Rp 4.150.000
                            </span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-zinc-600 truncate">
                              Jago Dana Darurat
                            </span>
                            <span className="font-semibold text-zinc-900">
                              Rp 15.800.000
                            </span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-zinc-600 truncate">
                              GoPay Jajan
                            </span>
                            <span className="font-semibold text-zinc-900">
                              Rp 450.000
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Bottom Row: Aktivitas & Target */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <div className="rounded-xl bg-white border border-zinc-200/80 p-2.5 space-y-1.5">
                        <p className="text-[10px] font-bold text-zinc-900">
                          Aktivitas Baru
                        </p>
                        <div className="flex justify-between text-[10px]">
                          <span className="text-zinc-600">
                            Kopi Kenangan Mantan
                          </span>
                          <span className="font-semibold text-rose-600">
                            -Rp 35.000
                          </span>
                        </div>
                        <div className="flex justify-between text-[10px]">
                          <span className="text-zinc-600">
                            Makan Siang Ramen
                          </span>
                          <span className="font-semibold text-rose-600">
                            -Rp 65.000
                          </span>
                        </div>
                      </div>

                      <div className="rounded-xl bg-white border border-zinc-200/80 p-2.5 space-y-1.5">
                        <div className="flex justify-between items-center">
                          <p className="text-[10px] font-bold text-zinc-900">
                            Target Nabung
                          </p>
                          <span className="text-[10px] font-bold text-emerald-600">
                            68%
                          </span>
                        </div>
                        <p className="text-[10px] text-zinc-600">
                          Liburan ke Tokyo &amp; Kyoto
                        </p>
                        <div className="h-1.5 w-full rounded-full bg-zinc-100 overflow-hidden">
                          <div className="h-full w-[68%] rounded-full bg-emerald-500" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Mobile Mockup (Desktop/Tablet only so mobile stays clean) */}
              <div className="hidden md:block absolute -bottom-6 -right-3 w-44 rounded-[24px] bg-zinc-950 p-1.5 shadow-2xl border border-zinc-800">
                <div className="rounded-[18px] bg-white p-3 space-y-2.5">
                  <div className="w-10 h-1 bg-zinc-200 rounded-full mx-auto" />
                  <div className="flex items-center gap-1.5">
                    <div className="h-4 w-4 rounded bg-zinc-950 flex items-center justify-center">
                      <LogoIcon size={9} className="text-white" />
                    </div>
                    <span className="text-[10px] font-bold text-zinc-950">
                      TamaWallet
                    </span>
                  </div>
                  <p className="text-[11px] font-extrabold text-zinc-950 leading-tight">
                    Keuangan lebih jelas. Keputusan lebih tenang.
                  </p>
                  <div className="h-6 rounded-lg bg-[#11382B] text-white text-[9px] font-semibold flex items-center justify-center">
                    Mulai Sekarang →
                  </div>
                  <div className="rounded-lg bg-zinc-50 border border-zinc-200/70 p-2 space-y-1">
                    <p className="text-[8px] text-zinc-500">Total Saldo</p>
                    <p className="text-[11px] font-bold text-zinc-950">
                      Rp 12.500.000
                    </p>
                    <div className="h-6 flex items-end gap-1 pt-1">
                      <span className="w-1/5 h-2 bg-emerald-200 rounded-t" />
                      <span className="w-1/5 h-3 bg-emerald-300 rounded-t" />
                      <span className="w-1/5 h-4 bg-emerald-400 rounded-t" />
                      <span className="w-1/5 h-3 bg-emerald-300 rounded-t" />
                      <span className="w-1/5 h-5 bg-emerald-500 rounded-t" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Fitur Unggulan Section */}
        <section
          id="fitur"
          className="max-w-6xl mx-auto px-4 sm:px-6 py-12 lg:py-16"
        >
          <div className="text-center max-w-xl mx-auto space-y-3 mb-10">
            <span className="inline-block px-3 py-1 rounded-full bg-[#E5F2EA] text-[#11382B] text-xs font-semibold">
              Fitur Unggulan
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-950">
              Semua yang kamu butuhkan untuk mengelola keuangan
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {TOP_FEATURES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-5 rounded-2xl bg-white border border-zinc-200/80 shadow-sm hover:shadow-md transition-shadow space-y-2.5"
                >
                  <div className="h-9 w-9 rounded-xl bg-[#F2F6F4] text-[#11382B] flex items-center justify-center">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="text-sm font-bold text-zinc-950">
                    {item.title}
                  </h3>
                  <p className="text-xs text-zinc-500 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* 3 Detailed Feature Showcase Cards */}
        <section
          id="keamanan"
          className="max-w-6xl mx-auto px-4 sm:px-6 pb-14 lg:pb-20"
        >
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Card 1: Transaksi */}
            <div className="rounded-2xl bg-white border border-zinc-200/80 p-6 shadow-sm flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#11382B]">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  Transaksi
                </div>
                <h3 className="text-lg font-extrabold text-zinc-950">
                  Catat transaksi dengan mudah
                </h3>
                <p className="text-xs text-zinc-500 leading-relaxed">
                  Masukkan pemasukan, pengeluaran, atau transfer hanya dalam
                  beberapa klik.
                </p>
                <Link
                  href="/login"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-900 hover:text-[#11382B]"
                >
                  Lihat Detail <ArrowRight className="h-3 w-3" />
                </Link>
              </div>

              <div className="rounded-xl bg-[#FAFBFB] border border-zinc-200/70 p-3.5 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-zinc-900">
                    Riwayat Transaksi
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded-md bg-[#11382B] text-white font-medium">
                    + Catat
                  </span>
                </div>
                <div className="space-y-2 text-[11px]">
                  <div className="flex items-center justify-between bg-white p-2 rounded-lg border border-zinc-100">
                    <span className="text-zinc-700 font-medium">
                      BCA Tahapan Prioritas
                    </span>
                    <span className="font-bold text-emerald-600">
                      +Rp 2.000.000
                    </span>
                  </div>
                  <div className="flex items-center justify-between bg-white p-2 rounded-lg border border-zinc-100">
                    <span className="text-zinc-700 font-medium">GoFood</span>
                    <span className="font-bold text-rose-600">-Rp 85.000</span>
                  </div>
                  <div className="flex items-center justify-between bg-white p-2 rounded-lg border border-zinc-100">
                    <span className="text-zinc-700 font-medium">
                      Top Up DANA
                    </span>
                    <span className="font-bold text-emerald-600">
                      +Rp 100.000
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 2: Kantong */}
            <div className="rounded-2xl bg-white border border-zinc-200/80 p-6 shadow-sm flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#11382B]">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  Kantong
                </div>
                <h3 className="text-lg font-extrabold text-zinc-950">
                  Atur keuangan lebih terstruktur
                </h3>
                <p className="text-xs text-zinc-500 leading-relaxed">
                  Pisahkan dana untuk kebutuhan berbeda dengan kantong yang
                  fleksibel.
                </p>
                <Link
                  href="/login"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-900 hover:text-[#11382B]"
                >
                  Lihat Detail <ArrowRight className="h-3 w-3" />
                </Link>
              </div>

              <div className="rounded-xl bg-zinc-950 text-white p-4 space-y-3 shadow-md">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-zinc-300">
                    Kantong Duit 💰
                  </span>
                </div>
                <p className="text-2xl font-extrabold tracking-tight">
                  Rp 24.500.000
                </p>
                <div className="h-2 w-full rounded-full bg-zinc-800 overflow-hidden">
                  <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-emerald-400 to-amber-400" />
                </div>
                <p className="text-[11px] text-zinc-400">
                  Sisa Pakai:{" "}
                  <span className="text-white font-semibold">Rp 9.500.000</span>
                </p>
              </div>
            </div>

            {/* Card 3: Goals */}
            <div className="rounded-2xl bg-white border border-zinc-200/80 p-6 shadow-sm flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#11382B]">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  Goals
                </div>
                <h3 className="text-lg font-extrabold text-zinc-950">
                  Capai tujuan finansialmu
                </h3>
                <p className="text-xs text-zinc-500 leading-relaxed">
                  Rencanakan dan pantau progress tujuanmu, dari liburan hingga
                  dana darurat.
                </p>
                <Link
                  href="/login"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-900 hover:text-[#11382B]"
                >
                  Lihat Detail <ArrowRight className="h-3 w-3" />
                </Link>
              </div>

              <div className="rounded-xl bg-[#FAFBFB] border border-zinc-200/70 p-3.5 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-zinc-950">
                    Liburan ke Tokyo &amp; Kyoto
                  </span>
                  <span className="text-xs font-extrabold text-emerald-600">
                    68%
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-zinc-200 overflow-hidden">
                  <div className="h-full w-[68%] rounded-full bg-emerald-500" />
                </div>
                <p className="text-[11px] text-zinc-500">
                  Terkumpul:{" "}
                  <span className="font-semibold text-zinc-900">
                    Rp 13.600.000
                  </span>
                </p>
                {/* Lightweight SVG scenic banner */}
                <div className="h-16 rounded-lg bg-gradient-to-r from-[#DCE8EE] via-[#E9F0F2] to-[#F4E6DF] flex items-end justify-center overflow-hidden">
                  <svg
                    viewBox="0 0 200 50"
                    className="w-full h-full"
                    aria-hidden="true"
                  >
                    <path
                      d="M0 50 L60 18 L110 50 Z"
                      fill="#7D98A1"
                      opacity="0.6"
                    />
                    <path d="M45 26 L60 18 L73 26 L65 24 L60 27 L55 24 Z" fill="#FFFFFF" />
                    <path
                      d="M90 50 L145 22 L200 50 Z"
                      fill="#5A7684"
                      opacity="0.5"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Bottom Dark Green CTA Banner */}
        <section id="faq" className="max-w-6xl mx-auto px-4 sm:px-6 pb-14">
          <div className="rounded-2xl bg-[#11382B] text-white p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-lg">
            <div className="flex items-start sm:items-center gap-4">
              <div className="h-10 w-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                <Sparkles className="h-5 w-5 text-emerald-300" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base sm:text-lg font-bold">
                  Mulai kelola keuanganmu sekarang
                </h3>
                <p className="text-xs sm:text-sm text-emerald-100/80">
                  Gratis, aman, dan mudah digunakan di semua perangkat.
                </p>
              </div>
            </div>

            <Link
              href="/login"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-11 px-6 rounded-xl bg-white text-[#11382B] text-sm font-bold hover:bg-emerald-50 transition-colors shrink-0"
            >
              <span>Mulai Sekarang</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-zinc-200/70 bg-white/70 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <div className="flex items-center gap-2.5">
            <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-zinc-950 text-white">
              <LogoIcon size={12} className="text-white" />
            </div>
            <span className="font-bold text-zinc-900">TamaWallet</span>
            <span>&copy; 2026. Hak cipta dilindungi.</span>
          </div>

          <div className="flex items-center gap-6">
            <Link href="/login" className="hover:text-zinc-900 transition-colors">
              Privasi
            </Link>
            <Link href="/login" className="hover:text-zinc-900 transition-colors">
              Syarat &amp; Ketentuan
            </Link>
            <Link href="/login" className="hover:text-zinc-900 transition-colors">
              Bantuan
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
