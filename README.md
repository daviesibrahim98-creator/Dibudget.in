<!DOCTYPE html>
<html lang="id" class="light">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dibudget.in - Atur Uang, Raih Tujuan</title>
    
    <!-- Tailwind CSS -->
    <script src="https://cdn.tailwindcss.com"></script>
    <script>
        tailwind.config = {
            darkMode: 'class',
            theme: {
                extend: {
                    colors: {
                        emerald: {
                            50: '#ecfdf5',
                            100: '#d1fae5',
                            500: '#10b981',
                            600: '#059669',
                            700: '#047857',
                        },
                        brand: {
                            dark: '#0f172a',
                            light: '#f8fafc',
                            accent: '#10b981',
                        }
                    },
                    fontFamily: {
                        sans: ['Inter', 'sans-serif'],
                    }
                }
            }
        }
    </script>
    
    <!-- Font Awesome Icons -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <!-- Google Fonts Inter -->
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
    <!-- Chart.js CDN -->
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>

    <style>
        body { font-family: 'Inter', sans-serif; }
        .custom-scrollbar::-webkit-scrollbar { width: 6px; height: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 9999px; }
        .dark .custom-scrollbar::-webkit-scrollbar-thumb { background: #334155; }
        .nav-btn-active { background-color: rgba(16, 185, 129, 0.15); color: #10b981; font-weight: 600; }
        .dark .nav-btn-active { background-color: rgba(16, 185, 129, 0.25); color: #34d399; }
        .mobile-nav-active { color: #10b981; font-weight: 700; }
    </style>
</head>
<body class="bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 min-h-screen transition-colors duration-200">

    <div id="app" class="flex flex-col md:flex-row min-h-screen">

        <!-- DESKTOP SIDEBAR -->
        <aside class="hidden md:flex flex-col w-64 bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700/60 p-5 sticky top-0 h-screen z-30 justify-between shrink-0">
            <div>
                <!-- Dibudget.in Logo -->
                <div class="flex items-center gap-3 px-1 mb-8">
                    <div class="w-10 h-10 rounded-xl bg-slate-900 dark:bg-slate-950 flex items-center justify-center p-1.5 shadow-md border border-slate-200 dark:border-slate-700">
                        <svg viewBox="0 0 100 100" class="w-full h-full">
                            <defs>
                                <linearGradient id="dGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                    <stop offset="0%" stop-color="#10b981"/>
                                    <stop offset="100%" stop-color="#0284c7"/>
                                </linearGradient>
                            </defs>
                            <path d="M 20 10 L 55 10 C 75 10, 90 25, 90 50 C 90 75, 75 90, 55 90 L 20 90 Z" fill="none" stroke="url(#dGrad)" stroke-width="12" stroke-linejoin="round"/>
                            <path d="M 32 68 L 45 54 L 58 59 L 75 35" fill="none" stroke="#10b981" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
                            <polygon points="75,28 83,38 70,38" fill="#10b981"/>
                            <rect x="36" y="65" width="6" height="10" rx="2" fill="#10b981"/>
                            <rect x="49" y="58" width="6" height="17" rx="2" fill="#10b981"/>
                            <rect x="62" y="48" width="6" height="27" rx="2" fill="#10b981"/>
                        </svg>
                    </div>
                    <div>
                        <h1 class="font-extrabold text-xl tracking-tight text-slate-900 dark:text-white flex items-center">
                            Dibudget<span class="text-emerald-500">.in</span>
                        </h1>
                        <p class="text-[9px] tracking-wider uppercase text-emerald-600 dark:text-emerald-400 font-bold">Atur Uang, Raih Tujuan</p>
                    </div>
                </div>

                <nav class="space-y-1.5">
                    <button onclick="switchTab('dashboard')" id="nav-dashboard" class="nav-btn w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700/50">
                        <i class="fa-solid fa-chart-pie w-5 text-center"></i>
                        <span>Dashboard</span>
                    </button>
                    <button onclick="switchTab('transactions')" id="nav-transactions" class="nav-btn w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-all">
                        <i class="fa-solid fa-receipt w-5 text-center"></i>
                        <span>Transaksi</span>
                    </button>
                    <button onclick="switchTab('budget')" id="nav-budget" class="nav-btn w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-all">
                        <i class="fa-solid fa-sliders w-5 text-center"></i>
                        <span>Budget Bulanan</span>
                    </button>
                    <button onclick="switchTab('savings')" id="nav-savings" class="nav-btn w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-all">
                        <i class="fa-solid fa-bullseye w-5 text-center"></i>
                        <span>Target Tabungan</span>
                    </button>
                    <button onclick="switchTab('calendar')" id="nav-calendar" class="nav-btn w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-all">
                        <i class="fa-solid fa-calendar-days w-5 text-center"></i>
                        <span>Kalender & Laporan</span>
                    </button>
                    <button onclick="switchTab('education')" id="nav-education" class="nav-btn w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-all">
                        <i class="fa-solid fa-lightbulb w-5 text-center"></i>
                        <span>Tips & Edukasi</span>
                    </button>
                    <button onclick="switchTab('tax')" id="nav-tax" class="nav-btn w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-all">
                        <i class="fa-solid fa-file-invoice-dollar w-5 text-center"></i>
                        <span>Kalkulator & Pajak</span>
                    </button>
                </nav>
            </div>

            <!-- Sidebar Bottom Info & Theme Toggle -->
            <div class="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-700">
                <button onclick="toggleDarkMode()" class="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium bg-slate-100 dark:bg-slate-700/60 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition">
                    <span class="flex items-center gap-2">
                        <i id="theme-icon" class="fa-solid fa-moon text-emerald-500"></i>
                        <span id="theme-text">Mode Gelap</span>
                    </span>
                    <i class="fa-solid fa-circle-half-stroke text-xs opacity-70"></i>
                </button>

                <!-- Daily Streak Badge -->
                <div class="p-3 bg-emerald-50/80 dark:bg-emerald-950/30 rounded-xl border border-emerald-200/60 dark:border-emerald-800/40 flex items-center justify-between">
                    <div class="flex items-center gap-2">
                        <div class="w-8 h-8 rounded-lg bg-emerald-500 text-white flex items-center justify-center text-sm">
                            <i class="fa-solid fa-fire"></i>
                        </div>
                        <div>
                            <p class="text-xs font-semibold text-emerald-800 dark:text-emerald-300">Streak Catat</p>
                            <p class="text-xs text-slate-500 dark:text-slate-400"><span id="streak-count" class="font-bold text-emerald-600 dark:text-emerald-400">7</span> Hari Beruntun</p>
                        </div>
                    </div>
                </div>
            </div>
        </aside>

        <!-- MOBILE HEADER -->
        <div class="md:hidden sticky top-0 z-30 bg-white/90 dark:bg-slate-800/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-700 px-4 py-3 flex items-center justify-between">
            <div class="flex items-center gap-2.5">
                <div class="w-8 h-8 rounded-lg bg-slate-900 dark:bg-slate-950 flex items-center justify-center p-1 border border-slate-700">
                    <svg viewBox="0 0 100 100" class="w-full h-full">
                        <path d="M 20 10 L 55 10 C 75 10, 90 25, 90 50 C 90 75, 75 90, 55 90 L 20 90 Z" fill="none" stroke="#10b981" stroke-width="12" stroke-linejoin="round"/>
                        <path d="M 32 68 L 45 54 L 58 59 L 75 35" fill="none" stroke="#10b981" stroke-width="8" stroke-linecap="round"/>
                    </svg>
                </div>
                <div>
                    <span class="font-extrabold text-lg tracking-tight text-slate-900 dark:text-white">
                        Dibudget<span class="text-emerald-500">.in</span>
                    </span>
                </div>
            </div>
            
            <div class="flex items-center gap-2">
                <button onclick="toggleDarkMode()" class="p-2 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                    <i id="theme-icon-mobile" class="fa-solid fa-moon text-emerald-500"></i>
                </button>
                <button onclick="openModal('add-modal')" class="bg-emerald-500 text-white px-3 py-1.5 rounded-lg font-semibold text-xs flex items-center gap-1 shadow-md">
                    <i class="fa-solid fa-plus"></i> Catat
                </button>
            </div>
        </div>

        <!-- MAIN CONTENT AREA -->
        <main class="flex-1 p-4 md:p-8 max-w-7xl mx-auto w-full pb-24 md:pb-8 overflow-y-auto">
            
            <!-- HEADER BAR WITH QUICK ADD BUTTON -->
            <div class="hidden md:flex items-center justify-between mb-8">
                <div>
                    <h2 id="page-title" class="text-2xl font-bold text-slate-900 dark:text-white">Dashboard Finansial</h2>
                    <p id="page-subtitle" class="text-xs md:text-sm text-slate-500 dark:text-slate-400">Pantau arus kas, batas anggaran, dan perkembangan tabungan Anda.</p>
                </div>
                <div class="flex items-center gap-3">
                    <button onclick="openModal('add-modal')" class="bg-emerald-500 hover:bg-emerald-600 text-white font-semibold px-4 py-2.5 rounded-xl text-sm flex items-center gap-2 shadow-lg shadow-emerald-500/20 transition hover:scale-105 active:scale-95">
                        <i class="fa-solid fa-plus-circle text-base"></i>
                        <span>Tambah Transaksi</span>
                    </button>
                </div>
            </div>

            <!-- VIEW 1: DASHBOARD -->
            <div id="view-dashboard" class="tab-view space-y-6">
                <!-- Summary Stats Cards -->
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6">
                    <!-- Balance Card -->
                    <div class="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 dark:from-slate-800 dark:via-slate-850 dark:to-slate-900 text-white p-5 rounded-2xl shadow-xl border border-slate-700/50 relative overflow-hidden">
                        <div class="absolute -right-4 -bottom-4 w-24 h-24 bg-emerald-500/10 rounded-full blur-xl pointer-events-none"></div>
                        <div class="flex items-center justify-between mb-2">
                            <span class="text-xs font-medium text-slate-300 uppercase tracking-wider">Total Saldo Arus Kas</span>
                            <span class="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-xs">
                                <i class="fa-solid fa-wallet"></i>
                            </span>
                        </div>
                        <h3 id="stat-balance" class="text-2xl md:text-3xl font-extrabold tracking-tight text-emerald-400">Rp 0</h3>
                        <p class="text-xs text-slate-400 mt-2 flex items-center gap-1">
                            <i class="fa-solid fa-shield-halved text-emerald-400"></i> Kondisi Keuangan Seimbang
                        </p>
                    </div>

                    <!-- Income Card -->
                    <div class="bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700/60">
                        <div class="flex items-center justify-between mb-2">
                            <span class="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Total Pemasukan</span>
                            <span class="w-8 h-8 rounded-lg bg-teal-100 dark:bg-teal-900/40 text-teal-600 dark:text-teal-400 flex items-center justify-center text-xs">
                                <i class="fa-solid fa-arrow-down-left"></i>
                            </span>
                        </div>
                        <h3 id="stat-income" class="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">Rp 0</h3>
                        <p class="text-xs text-teal-600 dark:text-teal-400 mt-2 flex items-center gap-1 font-medium">
                            <i class="fa-solid fa-circle-check"></i> Tercatat Bulan Ini
                        </p>
                    </div>

                    <!-- Expense Card -->
                    <div class="bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700/60">
                        <div class="flex items-center justify-between mb-2">
                            <span class="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Total Pengeluaran</span>
                            <span class="w-8 h-8 rounded-lg bg-rose-100 dark:bg-rose-900/40 text-rose-600 dark:text-rose-400 flex items-center justify-center text-xs">
                                <i class="fa-solid fa-arrow-up-right"></i>
                            </span>
                        </div>
                        <h3 id="stat-expense" class="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">Rp 0</h3>
                        <p id="stat-expense-status" class="text-xs text-slate-500 dark:text-slate-400 mt-2 flex items-center gap-1">
                            <i class="fa-solid fa-chart-line"></i> Terkendali
                        </p>
                    </div>
                </div>

                <!-- Daily Tips Banner -->
                <div class="bg-gradient-to-r from-emerald-500 to-teal-600 text-white p-4 md:p-5 rounded-2xl shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <div class="flex items-start gap-3.5">
                        <div class="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center shrink-0 text-xl text-yellow-300">
                            <i class="fa-solid fa-lightbulb"></i>
                        </div>
                        <div>
                            <span class="text-[10px] uppercase font-bold tracking-widest bg-white/20 px-2 py-0.5 rounded-full">Tips Hari Ini</span>
                            <p id="daily-tip-text" class="text-sm font-semibold mt-1">Gunakan aturan alokasi 50/30/20: 50% Kebutuhan, 30% Keinginan, dan 20% Tabungan atau Investasi.</p>
                        </div>
                    </div>
                    <button onclick="switchTab('education')" class="text-xs font-bold bg-white text-emerald-700 hover:bg-emerald-50 px-3.5 py-2 rounded-xl shrink-0 transition shadow-sm">
                        Pelajari Selengkapnya
                    </button>
                </div>

                <!-- Charts Section -->
                <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <!-- Cashflow Trend Line Chart -->
                    <div class="lg:col-span-2 bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700/60">
                        <div class="flex items-center justify-between mb-4">
                            <div>
                                <h4 class="font-bold text-slate-900 dark:text-white">Arus Kas (Cash Flow)</h4>
                                <p class="text-xs text-slate-500 dark:text-slate-400">Perbandingan Pemasukan vs Pengeluaran</p>
                            </div>
                            <span class="text-xs px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 font-medium">Bulan Ini</span>
                        </div>
                        <div class="h-64 relative">
                            <canvas id="cashflowChart"></canvas>
                        </div>
                    </div>

                    <!-- Category Spending Pie Chart -->
                    <div class="bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700/60 flex flex-col justify-between">
                        <div class="flex items-center justify-between mb-2">
                            <div>
                                <h4 class="font-bold text-slate-900 dark:text-white">Proporsi Pengeluaran</h4>
                                <p class="text-xs text-slate-500 dark:text-slate-400">Berdasarkan Kategori</p>
                            </div>
                        </div>
                        <div class="h-56 relative my-auto">
                            <canvas id="categoryChart"></canvas>
                        </div>
                    </div>
                </div>

                <!-- Recent Transactions & Budget Alerts -->
                <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <!-- Recent Transactions list -->
                    <div class="lg:col-span-2 bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700/60">
                        <div class="flex items-center justify-between mb-4">
                            <h4 class="font-bold text-slate-900 dark:text-white">Transaksi Terakhir</h4>
                            <button onclick="switchTab('transactions')" class="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline">Lihat Semua</button>
                        </div>
                        <div id="recent-transactions-list" class="space-y-3">
                            <!-- JS Populated -->
                        </div>
                    </div>

                    <!-- Active Savings Progress Widget -->
                    <div class="bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700/60 flex flex-col justify-between">
                        <div>
                            <div class="flex items-center justify-between mb-4">
                                <h4 class="font-bold text-slate-900 dark:text-white">Target Tabungan Utamamu</h4>
                                <button onclick="switchTab('savings')" class="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline">Kelola</button>
                            </div>
                            <div id="dashboard-savings-widget" class="space-y-4">
                                <!-- JS Populated -->
                            </div>
                        </div>
                        
                        <!-- Gamification Badge Preview -->
                        <div class="mt-6 pt-4 border-t border-slate-100 dark:border-slate-700/60">
                            <p class="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">Pencapaian Keuangan (Badges)</p>
                            <div id="badges-container" class="flex items-center gap-2">
                                <div title="Pencatat Rajin" class="w-8 h-8 rounded-full bg-amber-100 dark:bg-amber-900/40 text-amber-600 dark:text-amber-400 flex items-center justify-center text-xs">
                                    <i class="fa-solid fa-award"></i>
                                </div>
                                <div title="Disiplin Budget" class="w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center text-xs">
                                    <i class="fa-solid fa-shield-cat"></i>
                                </div>
                                <div title="Penyimpan Handal" class="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 flex items-center justify-center text-xs">
                                    <i class="fa-solid fa-piggy-bank"></i>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- VIEW 2: TRANSACTIONS RECORDING -->
            <div id="view-transactions" class="tab-view hidden space-y-6">
                <!-- Filter Bar -->
                <div class="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700/60 flex flex-col md:flex-row gap-3 items-center justify-between">
                    <div class="relative w-full md:w-72">
                        <i class="fa-solid fa-magnifying-glass absolute left-3.5 top-3 text-slate-400 text-xs"></i>
                        <input type="text" id="tx-search" oninput="renderTransactions()" placeholder="Cari catatan transaksi..." class="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-white">
                    </div>
                    <div class="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
                        <select id="tx-filter-type" onchange="renderTransactions()" class="bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 text-xs rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-white">
                            <option value="all">Semua Jenis</option>
                            <option value="income">Pemasukan</option>
                            <option value="expense">Pengeluaran</option>
                        </select>
                        <select id="tx-filter-category" onchange="renderTransactions()" class="bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 text-xs rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-white">
                            <option value="all">Semua Kategori</option>
                        </select>
                        <button onclick="openModal('add-modal')" class="bg-emerald-500 hover:bg-emerald-600 text-white font-semibold text-xs px-3.5 py-2 rounded-xl shrink-0 flex items-center gap-1.5">
                            <i class="fa-solid fa-plus"></i> Tambah
                        </button>
                    </div>
                </div>

                <!-- Transaction Table/List -->
                <div class="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700/60 overflow-hidden">
                    <div id="full-transactions-list" class="divide-y divide-slate-100 dark:divide-slate-700/50">
                        <!-- JS Populated -->
                    </div>
                </div>
            </div>

            <!-- VIEW 3: MONTHLY BUDGET & MONITORING -->
            <div id="view-budget" class="tab-view hidden space-y-6">
                <!-- Budget Header Summary -->
                <div class="bg-gradient-to-r from-slate-900 to-slate-800 text-white p-6 rounded-2xl shadow-lg border border-slate-700 flex flex-col md:flex-row items-center justify-between gap-4">
                    <div>
                        <span class="text-xs font-semibold uppercase text-emerald-400 tracking-wider">Status Anggaran Bulanan</span>
                        <h3 id="budget-summary-title" class="text-2xl font-bold mt-1">Total Terpakai: Rp 0</h3>
                        <p id="budget-summary-subtitle" class="text-xs text-slate-300 mt-1">Dari total batas anggaran yang ditetapkan.</p>
                    </div>
                    <button onclick="openModal('budget-modal')" class="bg-emerald-500 hover:bg-emerald-600 text-white font-semibold px-4 py-2.5 rounded-xl text-xs flex items-center gap-2 shadow-md transition hover:scale-105">
                        <i class="fa-solid fa-pen-to-square"></i> Atur Batas Budget
                    </button>
                </div>

                <!-- Dynamic Status Legend -->
                <div class="flex items-center gap-4 text-xs font-medium px-1 text-slate-600 dark:text-slate-400">
                    <div class="flex items-center gap-1.5"><span class="w-3 h-3 rounded-full bg-emerald-500"></span> Aman (&lt;80%)</div>
                    <div class="flex items-center gap-1.5"><span class="w-3 h-3 rounded-full bg-amber-500"></span> Mendekati (80%-100%)</div>
                    <div class="flex items-center gap-1.5"><span class="w-3 h-3 rounded-full bg-rose-500"></span> Overbudget (&gt;100%)</div>
                </div>

                <!-- Category Budget Cards Grid -->
                <div id="budget-cards-grid" class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <!-- JS Populated -->
                </div>
            </div>

            <!-- VIEW 4: SAVINGS GOALS (TARGET TABUNGAN) -->
            <div id="view-savings" class="tab-view hidden space-y-6">
                <div class="flex items-center justify-between">
                    <div>
                        <h3 class="text-lg font-bold text-slate-900 dark:text-white">Target Tabungan Aktif</h3>
                        <p class="text-xs text-slate-500 dark:text-slate-400">Tetapkan impian finansialmu dan pantau perkembangannya.</p>
                    </div>
                    <button onclick="openModal('savings-modal')" class="bg-emerald-500 hover:bg-emerald-600 text-white font-semibold px-3.5 py-2 rounded-xl text-xs flex items-center gap-1.5">
                        <i class="fa-solid fa-plus"></i> Target Baru
                    </button>
                </div>

                <!-- Savings Goals Cards -->
                <div id="savings-cards-grid" class="grid grid-cols-1 md:grid-cols-3 gap-5">
                    <!-- JS Populated -->
                </div>
            </div>

            <!-- VIEW 5: CALENDAR & REPORTS -->
            <div id="view-calendar" class="tab-view hidden space-y-6">
                <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <!-- Calendar View -->
                    <div class="lg:col-span-2 bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700/60">
                        <div class="flex items-center justify-between mb-4">
                            <h4 id="calendar-month-year" class="font-bold text-slate-900 dark:text-white">Agustus 2026</h4>
                            <div class="flex items-center gap-1">
                                <button onclick="changeCalendarMonth(-1)" class="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-xs">
                                    <i class="fa-solid fa-chevron-left"></i>
                                </button>
                                <button onclick="changeCalendarMonth(1)" class="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-xs">
                                    <i class="fa-solid fa-chevron-right"></i>
                                </button>
                            </div>
                        </div>

                        <!-- Calendar Grid -->
                        <div class="grid grid-cols-7 gap-1 text-center mb-2">
                            <span class="text-xs font-bold text-slate-400 py-1">Ming</span>
                            <span class="text-xs font-bold text-slate-400 py-1">Sen</span>
                            <span class="text-xs font-bold text-slate-400 py-1">Sel</span>
                            <span class="text-xs font-bold text-slate-400 py-1">Rab</span>
                            <span class="text-xs font-bold text-slate-400 py-1">Kam</span>
                            <span class="text-xs font-bold text-slate-400 py-1">Jum</span>
                            <span class="text-xs font-bold text-slate-400 py-1">Sab</span>
                        </div>
                        <div id="calendar-days-grid" class="grid grid-cols-7 gap-1.5">
                            <!-- JS Populated Calendar Days -->
                        </div>
                    </div>

                    <!-- Financial Health Report Summary -->
                    <div class="bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700/60 flex flex-col justify-between">
                        <div>
                            <h4 class="font-bold text-slate-900 dark:text-white mb-3">Analisis Bulanan</h4>
                            <div class="space-y-3">
                                <div class="p-3 bg-slate-50 dark:bg-slate-700/40 rounded-xl">
                                    <p class="text-xs text-slate-500 dark:text-slate-400">Pengeluaran Kategori Terbesar</p>
                                    <p id="report-top-category" class="font-bold text-slate-900 dark:text-white text-base mt-0.5">-</p>
                                </div>
                                <div class="p-3 bg-slate-50 dark:bg-slate-700/40 rounded-xl">
                                    <p class="text-xs text-slate-500 dark:text-slate-400">Rata-rata Pengeluaran Harian</p>
                                    <p id="report-daily-avg" class="font-bold text-emerald-600 dark:text-emerald-400 text-base mt-0.5">Rp 0</p>
                                </div>
                                <div class="p-3 bg-slate-50 dark:bg-slate-700/40 rounded-xl">
                                    <p class="text-xs text-slate-500 dark:text-slate-400">Skor Kesehatan Finansial</p>
                                    <div class="flex items-center gap-2 mt-1">
                                        <div class="flex-1 bg-slate-200 dark:bg-slate-600 h-2.5 rounded-full overflow-hidden">
                                            <div id="health-score-bar" class="bg-emerald-500 h-full w-0 transition-all duration-500"></div>
                                        </div>
                                        <span id="health-score-text" class="text-xs font-bold text-emerald-600 dark:text-emerald-400">0/100</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="mt-4 pt-3 border-t border-slate-100 dark:border-slate-700/50">
                            <p class="text-xs text-slate-500 dark:text-slate-400 italic" id="health-score-desc">Kalkulasi berdasarkan rasio tabungan dan batas budget.</p>
                        </div>
                    </div>
                </div>
            </div>

            <!-- VIEW 6: TIPS & EDUCATION -->
            <div id="view-education" class="tab-view hidden space-y-6">
                <!-- 50/30/20 Rule Guide -->
                <div class="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700/60">
                    <h3 class="text-lg font-bold text-slate-900 dark:text-white mb-2">Metode Alokasi Gaji 50/30/20</h3>
                    <p class="text-xs text-slate-500 dark:text-slate-400 mb-6">Panduan sederhana mengelola gaji bulanan agar tidak habis di tengah jalan.</p>

                    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div class="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-800/40">
                            <span class="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">50%</span>
                            <h4 class="font-bold text-sm text-slate-900 dark:text-white mt-1">Kebutuhan Pokok (Needs)</h4>
                            <p class="text-xs text-slate-600 dark:text-slate-400 mt-2">Sewa rumah, cicilan, belanja dapur, listrik, air, katering, transportasi wajib.</p>
                        </div>
                        <div class="p-4 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-800/40">
                            <span class="text-2xl font-extrabold text-blue-600 dark:text-blue-400">30%</span>
                            <h4 class="font-bold text-sm text-slate-900 dark:text-white mt-1">Keinginan (Wants)</h4>
                            <p class="text-xs text-slate-600 dark:text-slate-400 mt-2">Nongkrong, hiburan streaming, liburan, hobi, belanja pakaian impian.</p>
                        </div>
                        <div class="p-4 rounded-xl bg-purple-50 dark:bg-purple-950/40 border border-purple-100 dark:border-purple-800/40">
                            <span class="text-2xl font-extrabold text-purple-600 dark:text-purple-400">20%</span>
                            <h4 class="font-bold text-sm text-slate-900 dark:text-white mt-1">Tabungan & Investasi</h4>
                            <p class="text-xs text-slate-600 dark:text-slate-400 mt-2">Dana darurat, reksa dana, saham, pelunasan utang ekstra, tabungan impian.</p>
                        </div>
                    </div>
                </div>

                <!-- Financial Literacy Quiz Accordion -->
                <div class="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700/60">
                    <h3 class="text-lg font-bold text-slate-900 dark:text-white mb-4"><i class="fa-solid fa-circle-question text-emerald-500 mr-2"></i>Kuis Cepat: Berapa Idealnya Dana Daruratmu?</h3>
                    <div class="space-y-4">
                        <div>
                            <label class="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">Status Pernikahan & Tanggungan:</label>
                            <select id="quiz-status" class="w-full bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-xl p-2.5 text-xs text-slate-800 dark:text-white">
                                <option value="single">Lajang (Tanpa Tanggungan) - Ideal 3-6x Pengeluaran Bulanan</option>
                                <option value="married">Menikah (Tanpa Anak) - Ideal 6-9x Pengeluaran Bulanan</option>
                                <option value="family">Menikah + Anak / Freelancer - Ideal 9-12x Pengeluaran Bulanan</option>
                            </select>
                        </div>
                        <div>
                            <label class="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">Rata-rata Pengeluaran Bulanan (Rp):</label>
                            <input type="number" id="quiz-expense" placeholder="Contoh: 4000000" class="w-full bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-xl p-2.5 text-xs text-slate-800 dark:text-white">
                        </div>
                        <button onclick="calculateEmergencyFund()" class="bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition">
                            Hitung Target Dana Darurat
                        </button>
                        <div id="quiz-result" class="hidden p-4 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-xl text-xs text-emerald-900 dark:text-emerald-200">
                            <!-- Populated -->
                        </div>
                    </div>
                </div>
            </div>

            <!-- VIEW 7: TAX CALCULATOR & SALARY BREAKDOWN -->
            <div id="view-tax" class="tab-view hidden space-y-6">
                <!-- Tax Module Header & Sub Tabs -->
                <div class="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700/60 space-y-4">
                    <div class="flex items-center gap-3">
                        <div class="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center text-lg font-bold">
                            <i class="fa-solid fa-file-invoice-dollar"></i>
                        </div>
                        <div>
                            <h3 class="text-lg font-bold text-slate-900 dark:text-white">Pusat Kalkulator Pajak Indonesia</h3>
                            <p class="text-xs text-slate-500 dark:text-slate-400">Hitung estimasi kewajiban perpajakan Anda (PPh, PPN, dan PBB Sektor Perkebunan, Perhutanan, Pertambangan, & P2).</p>
                        </div>
                    </div>

                    <!-- Tax Sub Navigation Tabs -->
                    <div class="flex flex-wrap gap-2 pt-2 border-t border-slate-100 dark:border-slate-700">
                        <button onclick="switchTaxTab('pph')" id="tax-tab-pph" class="tax-subtab-btn px-4 py-2 rounded-xl text-xs font-bold transition bg-emerald-500 text-white shadow-sm">
                            <i class="fa-solid fa-user-tie mr-1.5"></i> Pajak Penghasilan (PPh)
                        </button>
                        <button onclick="switchTaxTab('ppn')" id="tax-tab-ppn" class="tax-subtab-btn px-4 py-2 rounded-xl text-xs font-bold transition bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200">
                            <i class="fa-solid fa-receipt mr-1.5"></i> Pajak Pertambahan Nilai (PPN)
                        </button>
                        <button onclick="switchTaxTab('pbb')" id="tax-tab-pbb" class="tax-subtab-btn px-4 py-2 rounded-xl text-xs font-bold transition bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200">
                            <i class="fa-solid fa-tree-city mr-1.5"></i> PBB Sektor Tertentu (P3 & P2)
                        </button>
                    </div>
                </div>

                <!-- SUB PANEL 1: PPh (Pajak Penghasilan) -->
                <div id="tax-panel-pph" class="tax-panel space-y-6">
                    <!-- PPh 21 Karyawan -->
                    <div class="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700/60">
                        <h4 class="font-bold text-base text-slate-900 dark:text-white mb-1"><i class="fa-solid fa-calculator text-emerald-500 mr-2"></i>1. PPh 21 & Gaji Bersih (Take Home Pay)</h4>
                        <p class="text-xs text-slate-500 dark:text-slate-400 mb-6">Hitung estimasi potongan PPh 21 dari gaji kotor bulanan berdasarkan tarif efektif/PTKP terbaru.</p>

                        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div class="space-y-4">
                                <div>
                                    <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Gaji Kotor Bulanan (Gross Salary)</label>
                                    <div class="relative">
                                        <span class="absolute left-3 top-2.5 text-xs font-bold text-slate-400">Rp</span>
                                        <input type="number" id="tax-gross-salary" value="10000000" class="w-full pl-9 pr-4 py-2.5 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-xl text-xs font-medium focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-white">
                                    </div>
                                </div>

                                <div>
                                    <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Status PTKP (Penghasilan Tidak Kena Pajak)</label>
                                    <select id="tax-ptkp-status" class="w-full p-2.5 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-white">
                                        <option value="TK/0">TK/0 - Tidak Kawin (Rp 54.000.000/thn)</option>
                                        <option value="TK/1">TK/1 - Tidak Kawin, 1 Tanggungan (Rp 58.500.000/thn)</option>
                                        <option value="K/0">K/0 - Kawin, 0 Tanggungan (Rp 58.500.000/thn)</option>
                                        <option value="K/1">K/1 - Kawin, 1 Tanggungan (Rp 63.000.000/thn)</option>
                                        <option value="K/2">K/2 - Kawin, 2 Tanggungan (Rp 67.500.000/thn)</option>
                                        <option value="K/3">K/3 - Kawin, 3 Tanggungan (Rp 72.000.000/thn)</option>
                                    </select>
                                </div>

                                <button onclick="calculateTax()" class="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-2.5 rounded-xl text-xs transition shadow-md">
                                    Hitung Estimasi Gaji Bersih
                                </button>
                            </div>

                            <!-- Result Display Card -->
                            <div id="tax-result-card" class="bg-slate-50 dark:bg-slate-700/30 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-3">
                                <h4 class="font-bold text-sm text-slate-900 dark:text-white pb-2 border-b border-slate-200 dark:border-slate-600">Rincian Estimasi Per Bulan</h4>
                                
                                <div class="flex items-center justify-between text-xs">
                                    <span class="text-slate-500 dark:text-slate-400">Gaji Kotor:</span>
                                    <span id="res-gross" class="font-bold text-slate-800 dark:text-slate-200">Rp 10.000.000</span>
                                </div>
                                <div class="flex items-center justify-between text-xs">
                                    <span class="text-slate-500 dark:text-slate-400">Potongan Pajak PPh 21:</span>
                                    <span id="res-tax" class="font-bold text-rose-500">- Rp 162.500</span>
                                </div>
                                <div class="flex items-center justify-between text-xs pt-2 border-t border-slate-200 dark:border-slate-600">
                                    <span class="font-semibold text-slate-700 dark:text-slate-300">Take-Home Pay (Gaji Bersih):</span>
                                    <span id="res-net" class="font-extrabold text-emerald-600 dark:text-emerald-400 text-base">Rp 9.837.500</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- PPh Final UMKM -->
                    <div class="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700/60">
                        <h4 class="font-bold text-base text-slate-900 dark:text-white mb-1"><i class="fa-solid fa-store text-emerald-500 mr-2"></i>2. PPh Final UMKM (0,5% dari Omzet)</h4>
                        <p class="text-xs text-slate-500 dark:text-slate-400 mb-4">Pajak final berdasarkan PP No. 55 Tahun 2022 untuk pelaku usaha UMKM.</p>
                        
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div class="space-y-3">
                                <div>
                                    <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Omzet/Peredaran Bruto Bulanan (Rp)</label>
                                    <input type="number" id="pph-umkm-omzet" value="25000000" class="w-full p-2.5 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-xl text-xs font-medium focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-white">
                                </div>
                                <button onclick="calculateUMKM()" class="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-2.5 rounded-xl text-xs transition shadow-md">
                                    Hitung PPh Final UMKM
                                </button>
                            </div>
                            <div class="bg-slate-50 dark:bg-slate-700/30 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-2.5">
                                <span class="text-xs font-semibold text-slate-500 dark:text-slate-400">Estimasi PPh Final Terutang (0,5%):</span>
                                <h4 id="res-umkm-tax" class="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">Rp 125.000</h4>
                                <p class="text-[11px] text-slate-500 dark:text-slate-400 italic">Berdasarkan regulasi, WP OP UMKM mendapat pembebasan pajak untuk omzet hingga Rp 500 juta pertama per tahun pajak.</p>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- SUB PANEL 2: PPN (Pajak Pertambahan Nilai) -->
                <div id="tax-panel-ppn" class="tax-panel hidden bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700/60 space-y-6">
                    <div>
                        <h4 class="font-bold text-base text-slate-900 dark:text-white mb-1"><i class="fa-solid fa-receipt text-emerald-500 mr-2"></i>Kalkulator Pajak Pertambahan Nilai (PPN 11%)</h4>
                        <p class="text-xs text-slate-500 dark:text-slate-400">Pajak atas konsumsi Barang Kena Pajak (BKP) atau Jasa Kena Pajak (JKP) di dalam daerah pabean.</p>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div class="space-y-4">
                            <div>
                                <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Nominal Transaksi (Rp)</label>
                                <input type="number" id="ppn-amount" value="1000000" class="w-full p-2.5 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-xl text-xs font-medium focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-white">
                            </div>

                            <div>
                                <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Jenis Perhitungan Harga</label>
                                <select id="ppn-type" class="w-full p-2.5 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-white">
                                    <option value="exclusive">Harga Belum Termasuk PPN (Eksklusif)</option>
                                    <option value="inclusive">Harga Sudah Termasuk PPN (Inklusif)</option>
                                </select>
                            </div>

                            <div>
                                <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Tarif PPN (%)</label>
                                <input type="number" id="ppn-rate" value="11" step="0.1" class="w-full p-2.5 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-xl text-xs font-medium text-slate-800 dark:text-white">
                            </div>

                            <button onclick="calculatePPN()" class="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-2.5 rounded-xl text-xs transition shadow-md">
                                Hitung PPN
                            </button>
                        </div>

                        <!-- Result Card -->
                        <div class="bg-slate-50 dark:bg-slate-700/30 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-3">
                            <h5 class="font-bold text-sm text-slate-900 dark:text-white pb-2 border-b border-slate-200 dark:border-slate-600">Rincian Hasil PPN</h5>
                            <div class="flex items-center justify-between text-xs">
                                <span class="text-slate-500 dark:text-slate-400">Dasar Pengenaan Pajak (DPP):</span>
                                <span id="res-ppn-dpp" class="font-bold text-slate-800 dark:text-slate-200">Rp 1.000.000</span>
                            </div>
                            <div class="flex items-center justify-between text-xs">
                                <span class="text-slate-500 dark:text-slate-400">Nominal PPN (11%):</span>
                                <span id="res-ppn-tax" class="font-bold text-amber-600 dark:text-amber-400">+ Rp 110.000</span>
                            </div>
                            <div class="flex items-center justify-between text-xs pt-2 border-t border-slate-200 dark:border-slate-600">
                                <span class="font-semibold text-slate-700 dark:text-slate-300">Total Harga Akhir:</span>
                                <span id="res-ppn-total" class="font-extrabold text-emerald-600 dark:text-emerald-400 text-base">Rp 1.110.000</span>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- SUB PANEL 3: PBB (Pajak Bumi dan Bangunan Sektor P3 & P2) -->
                <div id="tax-panel-pbb" class="tax-panel hidden bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700/60 space-y-6">
                    <div>
                        <h4 class="font-bold text-base text-slate-900 dark:text-white mb-1"><i class="fa-solid fa-tree-city text-emerald-500 mr-2"></i>Kalkulator PBB Sektor Tertentu (P3) & P2</h4>
                        <p class="text-xs text-slate-500 dark:text-slate-400">Pajak Bumi dan Bangunan untuk Sektor P3 (Perkebunan, Perhutanan, dan Pertambangan - PBB Pusat) serta Sektor P2 (Pedesaan/Perkotaan).</p>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div class="space-y-4">
                            <div>
                                <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Sektor PBB</label>
                                <select id="pbb-sector" onchange="togglePBBSectorDesc()" class="w-full p-2.5 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-white">
                                    <option value="p3-plantation">P3: Perkebunan (NJKP 40% • Tarif 0,5%)</option>
                                    <option value="p3-forestry">P3: Perhutanan (NJKP 40% • Tarif 0,5%)</option>
                                    <option value="p3-mining">P3: Pertambangan (NJKP 40% • Tarif 0,5%)</option>
                                    <option value="p2">P2: Pedesaan & Perkotaan (Pemda • NJKP 20%-40%)</option>
                                </select>
                            </div>

                            <div>
                                <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">NJOP Bumi / Tanah (Rp)</label>
                                <input type="number" id="pbb-njop-bumi" value="500000000" class="w-full p-2.5 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-xl text-xs font-medium focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-white">
                            </div>

                            <div>
                                <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">NJOP Bangunan / Konstruksi (Rp)</label>
                                <input type="number" id="pbb-njop-bangunan" value="200000000" class="w-full p-2.5 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-xl text-xs font-medium focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-white">
                            </div>

                            <div>
                                <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">NJOPTKP (NJOP Tidak Kena Pajak)</label>
                                <input type="number" id="pbb-njoptkp" value="12000000" class="w-full p-2.5 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-xl text-xs font-medium focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-white">
                            </div>

                            <button onclick="calculatePBB()" class="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-2.5 rounded-xl text-xs transition shadow-md">
                                Hitung PBB Terutang
                            </button>
                        </div>

                        <!-- Result Display -->
                        <div class="bg-slate-50 dark:bg-slate-700/30 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-3">
                            <h5 class="font-bold text-sm text-slate-900 dark:text-white pb-2 border-b border-slate-200 dark:border-slate-600">Rincian Estimasi PBB</h5>
                            
                            <div class="flex items-center justify-between text-xs">
                                <span class="text-slate-500 dark:text-slate-400">Total NJOP (Bumi + Bangunan):</span>
                                <span id="res-pbb-njop" class="font-bold text-slate-800 dark:text-slate-200">Rp 700.000.000</span>
                            </div>
                            <div class="flex items-center justify-between text-xs">
                                <span class="text-slate-500 dark:text-slate-400">NJOP Kena Pajak (setelah NJOPTKP):</span>
                                <span id="res-pbb-njop-kp" class="font-bold text-slate-800 dark:text-slate-200">Rp 688.000.000</span>
                            </div>
                            <div class="flex items-center justify-between text-xs">
                                <span class="text-slate-500 dark:text-slate-400">Nilai Jual Kena Pajak (NJKP 40%):</span>
                                <span id="res-pbb-njkp" class="font-bold text-slate-800 dark:text-slate-200">Rp 275.200.000</span>
                            </div>
                            <div class="flex items-center justify-between text-xs pt-2 border-t border-slate-200 dark:border-slate-600">
                                <span class="font-semibold text-slate-700 dark:text-slate-300">Estimasi PBB Terutang:</span>
                                <span id="res-pbb-tax" class="font-extrabold text-emerald-600 dark:text-emerald-400 text-base">Rp 1.376.000</span>
                            </div>
                            <p id="pbb-sector-note" class="text-[11px] text-slate-500 dark:text-slate-400 italic pt-2 border-t border-slate-200 dark:border-slate-600">
                                Sektor P3 mengacu pada PBB Pusat (DJ Pajak) dengan Rumus: 0,5% × NJKP (40% × NJOP Kena Pajak).
                            </p>
                        </div>
                    </div>
                </div>
            </div>

        </main>

        <!-- MOBILE BOTTOM NAVIGATION -->
        <div class="md:hidden fixed bottom-0 left-0 right-0 bg-white/95 dark:bg-slate-800/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-700 px-2 py-2 flex items-center justify-around z-40">
            <button onclick="switchTab('dashboard')" id="mob-dashboard" class="mobile-nav-btn flex flex-col items-center gap-1 p-1 text-slate-500 dark:text-slate-400">
                <i class="fa-solid fa-chart-pie text-base"></i>
                <span class="text-[10px]">Home</span>
            </button>
            <button onclick="switchTab('transactions')" id="mob-transactions" class="mobile-nav-btn flex flex-col items-center gap-1 p-1 text-slate-500 dark:text-slate-400">
                <i class="fa-solid fa-receipt text-base"></i>
                <span class="text-[10px]">Transaksi</span>
            </button>
            <button onclick="switchTab('budget')" id="mob-budget" class="mobile-nav-btn flex flex-col items-center gap-1 p-1 text-slate-500 dark:text-slate-400">
                <i class="fa-solid fa-sliders text-base"></i>
                <span class="text-[10px]">Budget</span>
            </button>
            <button onclick="switchTab('savings')" id="mob-savings" class="mobile-nav-btn flex flex-col items-center gap-1 p-1 text-slate-500 dark:text-slate-400">
                <i class="fa-solid fa-bullseye text-base"></i>
                <span class="text-[10px]">Tabungan</span>
            </button>
            <button onclick="switchTab('calendar')" id="mob-calendar" class="mobile-nav-btn flex flex-col items-center gap-1 p-1 text-slate-500 dark:text-slate-400">
                <i class="fa-solid fa-calendar-days text-base"></i>
                <span class="text-[10px]">Laporan</span>
            </button>
        </div>
    </div>

    <!-- MODAL 1: ADD TRANSACTION -->
    <div id="add-modal" class="hidden fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div class="bg-white dark:bg-slate-800 w-full max-w-md rounded-2xl p-6 shadow-2xl border border-slate-200 dark:border-slate-700 space-y-4">
            <div class="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-700">
                <h3 class="font-bold text-lg text-slate-900 dark:text-white">Tambah Catatan Transaksi</h3>
                <button onclick="closeModal('add-modal')" class="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 text-lg">
                    <i class="fa-solid fa-xmark"></i>
                </button>
            </div>
            
            <form onsubmit="handleAddTransaction(event)" class="space-y-4">
                <div>
                    <label class="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">Jenis Transaksi</label>
                    <div class="grid grid-cols-2 gap-2">
                        <button type="button" id="type-btn-expense" onclick="setTxType('expense')" class="py-2 text-xs font-bold rounded-xl border border-emerald-500 bg-emerald-500 text-white">
                            <i class="fa-solid fa-arrow-up-right mr-1"></i> Pengeluaran
                        </button>
                        <button type="button" id="type-btn-income" onclick="setTxType('income')" class="py-2 text-xs font-bold rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                            <i class="fa-solid fa-arrow-down-left mr-1"></i> Pemasukan
                        </button>
                    </div>
                </div>

                <div>
                    <label class="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">Jumlah Nominal (Rp)</label>
                    <input type="number" id="tx-amount" required placeholder="Contoh: 50000" class="w-full p-2.5 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-xl text-xs font-semibold text-slate-800 dark:text-white focus:ring-2 focus:ring-emerald-500">
                </div>

                <div>
                    <label class="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">Kategori</label>
                    <select id="tx-category" required class="w-full p-2.5 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-xl text-xs text-slate-800 dark:text-white focus:ring-2 focus:ring-emerald-500">
                        <!-- Populated JS -->
                    </select>
                </div>

                <div>
                    <label class="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">Tanggal</label>
                    <input type="date" id="tx-date" required class="w-full p-2.5 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-xl text-xs text-slate-800 dark:text-white focus:ring-2 focus:ring-emerald-500">
                </div>

                <div>
                    <label class="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">Catatan / Deskripsi</label>
                    <input type="text" id="tx-desc" required placeholder="Makan siang, Gaji, Kopi, dll." class="w-full p-2.5 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-xl text-xs text-slate-800 dark:text-white focus:ring-2 focus:ring-emerald-500">
                </div>

                <div class="pt-2 flex justify-end gap-2">
                    <button type="button" onclick="closeModal('add-modal')" class="px-4 py-2 rounded-xl text-xs font-bold text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700">Batal</button>
                    <button type="submit" class="px-5 py-2 rounded-xl text-xs font-bold bg-emerald-500 hover:bg-emerald-600 text-white shadow-md">Simpan Catatan</button>
                </div>
            </form>
        </div>
    </div>

    <!-- MODAL 2: EDIT BUDGET -->
    <div id="budget-modal" class="hidden fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div class="bg-white dark:bg-slate-800 w-full max-w-md rounded-2xl p-6 shadow-2xl border border-slate-200 dark:border-slate-700 space-y-4">
            <div class="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-700">
                <h3 class="font-bold text-lg text-slate-900 dark:text-white">Atur Batas Budget Kategori</h3>
                <button onclick="closeModal('budget-modal')" class="text-slate-400 text-lg"><i class="fa-solid fa-xmark"></i></button>
            </div>
            <form onsubmit="handleSaveBudgets(event)" class="space-y-3">
                <div id="budget-inputs-container" class="space-y-3 max-h-60 overflow-y-auto pr-1">
                    <!-- Populated JS -->
                </div>
                <div class="pt-2 flex justify-end gap-2">
                    <button type="button" onclick="closeModal('budget-modal')" class="px-4 py-2 rounded-xl text-xs font-bold text-slate-500">Batal</button>
                    <button type="submit" class="px-5 py-2 rounded-xl text-xs font-bold bg-emerald-500 text-white shadow-md">Simpan Budget</button>
                </div>
            </form>
        </div>
    </div>

    <!-- MODAL 3: ADD SAVINGS GOAL -->
    <div id="savings-modal" class="hidden fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div class="bg-white dark:bg-slate-800 w-full max-w-md rounded-2xl p-6 shadow-2xl border border-slate-200 dark:border-slate-700 space-y-4">
            <div class="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-700">
                <h3 class="font-bold text-lg text-slate-900 dark:text-white">Tambah Target Tabungan Baru</h3>
                <button onclick="closeModal('savings-modal')" class="text-slate-400 text-lg"><i class="fa-solid fa-xmark"></i></button>
            </div>
            <form onsubmit="handleAddSavingsGoal(event)" class="space-y-3">
                <div>
                    <label class="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">Nama Target Impian</label>
                    <input type="text" id="goal-name" required placeholder="Contoh: Laptop Baru, Liburan Bali" class="w-full p-2.5 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-xl text-xs text-slate-800 dark:text-white">
                </div>
                <div>
                    <label class="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">Target Total Dana (Rp)</label>
                    <input type="number" id="goal-target" required placeholder="Contoh: 15000000" class="w-full p-2.5 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-xl text-xs text-slate-800 dark:text-white">
                </div>
                <div>
                    <label class="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">Saldo Awal Terkumpul (Rp)</label>
                    <input type="number" id="goal-current" value="0" class="w-full p-2.5 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-xl text-xs text-slate-800 dark:text-white">
                </div>
                <div class="pt-2 flex justify-end gap-2">
                    <button type="button" onclick="closeModal('savings-modal')" class="px-4 py-2 rounded-xl text-xs font-bold text-slate-500">Batal</button>
                    <button type="submit" class="px-5 py-2 rounded-xl text-xs font-bold bg-emerald-500 text-white shadow-md">Simpan Target</button>
                </div>
            </form>
        </div>
    </div>

    <!-- MODAL 4: DEPOSIT TO SAVINGS -->
    <div id="deposit-modal" class="hidden fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div class="bg-white dark:bg-slate-800 w-full max-w-sm rounded-2xl p-6 shadow-2xl border border-slate-200 dark:border-slate-700 space-y-4">
            <div class="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-700">
                <h3 id="deposit-modal-title" class="font-bold text-base text-slate-900 dark:text-white">Setor Dana Tabungan</h3>
                <button onclick="closeModal('deposit-modal')" class="text-slate-400 text-lg"><i class="fa-solid fa-xmark"></i></button>
            </div>
            <form onsubmit="handleDepositSavings(event)" class="space-y-3">
                <input type="hidden" id="deposit-goal-id">
                <div>
                    <label class="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">Nominal Setoran (Rp)</label>
                    <input type="number" id="deposit-amount" required placeholder="Contoh: 250000" class="w-full p-2.5 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-xl text-xs text-slate-800 dark:text-white">
                </div>
                <div class="pt-2 flex justify-end gap-2">
                    <button type="button" onclick="closeModal('deposit-modal')" class="px-4 py-2 rounded-xl text-xs font-bold text-slate-500">Batal</button>
                    <button type="submit" class="px-5 py-2 rounded-xl text-xs font-bold bg-emerald-500 text-white shadow-md">Setor Dana</button>
                </div>
            </form>
        </div>
    </div>

    <script>
        const DEFAULT_CATEGORIES = {
            income: ['Gaji & Bonus', 'Investasi & Bunga', 'Usaha sampingan', 'Lainnya'],
            expense: ['Makanan & Minuman', 'Transportasi', 'Tagihan & Listrik', 'Belanja & Hiburan', 'Kesehatan', 'Pendidikan']
        };

        const CATEGORY_ICONS = {
            'Gaji & Bonus': 'fa-money-bill-wave text-emerald-500',
            'Investasi & Bunga': 'fa-chart-line text-blue-500',
            'Usaha sampingan': 'fa-store text-amber-500',
            'Lainnya': 'fa-ellipsis text-slate-500',
            'Makanan & Minuman': 'fa-utensils text-rose-500',
            'Transportasi': 'fa-car text-cyan-500',
            'Tagihan & Listrik': 'fa-bolt text-amber-500',
            'Belanja & Hiburan': 'fa-bag-shopping text-purple-500',
            'Kesehatan': 'fa-heart-pulse text-red-500',
            'Pendidikan': 'fa-graduation-cap text-indigo-500'
        };

        // Application State
        let state = {
            activeTab: 'dashboard',
            txType: 'expense', // 'expense' or 'income'
            calendarDate: new Date(),
            transactions: JSON.parse(localStorage.getItem('dibudget_txs')) || [
                { id: 1, type: 'income', amount: 8500000, category: 'Gaji & Bonus', date: '2026-08-01', desc: 'Gaji Bulanan Utama' },
                { id: 2, type: 'expense', amount: 450000, category: 'Makanan & Minuman', date: '2026-08-02', desc: 'Belanja Mingguan Supermarket' },
                { id: 3, type: 'expense', amount: 350000, category: 'Tagihan & Listrik', date: '2026-08-03', desc: 'Listrik & WiFi Rumah' },
                { id: 4, type: 'expense', amount: 150000, category: 'Transportasi', date: '2026-08-04', desc: 'Bensin & E-Toll' },
                { id: 5, type: 'expense', amount: 200000, category: 'Belanja & Hiburan', date: '2026-08-05', desc: 'Nonton Bioskop & Kopi' }
            ],
            budgets: JSON.parse(localStorage.getItem('dibudget_budgets')) || {
                'Makanan & Minuman': 1500000,
                'Transportasi': 800000,
                'Tagihan & Listrik': 1000000,
                'Belanja & Hiburan': 1000000,
                'Kesehatan': 500000,
                'Pendidikan': 500000
            },
            savings: JSON.parse(localStorage.getItem('dibudget_savings')) || [
                { id: 101, name: 'Dana Darurat 6 Bulan', target: 20000000, current: 8500000, icon: 'fa-shield-halved' },
                { id: 102, name: 'Liburan Akhir Tahun', target: 5000000, current: 3200000, icon: 'fa-plane' },
                { id: 103, name: 'Upgrade Laptop Kerja', target: 12000000, current: 4000000, icon: 'fa-laptop' }
            ]
        };

        let cashflowChartInstance = null;
        let categoryChartInstance = null;

        function formatIDR(num) {
            return 'Rp ' + Math.abs(num).toLocaleString('id-ID');
        }

        function saveData() {
            localStorage.setItem('dibudget_txs', JSON.stringify(state.transactions));
            localStorage.setItem('dibudget_budgets', JSON.stringify(state.budgets));
            localStorage.setItem('dibudget_savings', JSON.stringify(state.savings));
        }

        function toggleDarkMode() {
            const html = document.documentElement;
            const isDark = html.classList.toggle('dark');
            const themeText = document.getElementById('theme-text');
            const themeIcon = document.getElementById('theme-icon');
            const themeIconMob = document.getElementById('theme-icon-mobile');

            if (isDark) {
                if (themeText) themeText.textContent = 'Mode Terang';
                if (themeIcon) themeIcon.className = 'fa-solid fa-sun text-amber-400';
                if (themeIconMob) themeIconMob.className = 'fa-solid fa-sun text-amber-400';
            } else {
                if (themeText) themeText.textContent = 'Mode Gelap';
                if (themeIcon) themeIcon.className = 'fa-solid fa-moon text-emerald-500';
                if (themeIconMob) themeIconMob.className = 'fa-solid fa-moon text-emerald-500';
            }
            
            // Re-render charts with correct theme colors
            renderCharts();
        }

        function switchTab(tabId) {
            state.activeTab = tabId;

            // Hide all tab views
            document.querySelectorAll('.tab-view').forEach(el => el.classList.add('hidden'));
            const activeView = document.getElementById(`view-${tabId}`);
            if (activeView) activeView.classList.remove('hidden');

            // Desktop Nav highlight
            document.querySelectorAll('.nav-btn').forEach(btn => {
                btn.classList.remove('nav-btn-active');
            });
            const activeDesktopBtn = document.getElementById(`nav-${tabId}`);
            if (activeDesktopBtn) activeDesktopBtn.classList.add('nav-btn-active');

            // Mobile Nav highlight
            document.querySelectorAll('.mobile-nav-btn').forEach(btn => {
                btn.classList.remove('mobile-nav-active');
            });
            const activeMobileBtn = document.getElementById(`mob-${tabId}`);
            if (activeMobileBtn) activeMobileBtn.classList.add('mobile-nav-active');

            // Update Page Titles
            const titleMap = {
                'dashboard': 'Dashboard Finansial',
                'transactions': 'Catatan Transaksi',
                'budget': 'Batas Budget Bulanan',
                'savings': 'Target Tabungan Impian',
                'calendar': 'Kalender & Laporan Keuangan',
                'education': 'Edukasi & Tips Keuangan',
                'tax': 'Kalkulator Gaji & Pajak PPh 21'
            };
            const pageTitle = document.getElementById('page-title');
            if (pageTitle) pageTitle.textContent = titleMap[tabId] || 'Dashboard Finansial';

            // Refresh view components
            if (tabId === 'dashboard') {
                renderDashboard();
            } else if (tabId === 'transactions') {
                renderTransactions();
            } else if (tabId === 'budget') {
                renderBudgetsView();
            } else if (tabId === 'savings') {
                renderSavingsView();
            } else if (tabId === 'calendar') {
                renderCalendarView();
            }
        }

        function renderDashboard() {
            // Calculate totals
            let totalIncome = 0;
            let totalExpense = 0;

            state.transactions.forEach(tx => {
                if (tx.type === 'income') totalIncome += Number(tx.amount);
                else if (tx.type === 'expense') totalExpense += Number(tx.amount);
            });

            const balance = totalIncome - totalExpense;

            // Update DOM Elements
            document.getElementById('stat-balance').textContent = formatIDR(balance);
            document.getElementById('stat-income').textContent = formatIDR(totalIncome);
            document.getElementById('stat-expense').textContent = formatIDR(totalExpense);

            renderCharts();
            renderRecentTransactions();
            renderSavingsWidget();
        }

        function renderRecentTransactions() {
            const container = document.getElementById('recent-transactions-list');
            if (!container) return;

            const recent = [...state.transactions].reverse().slice(0, 5);
            if (recent.length === 0) {
                container.innerHTML = `<p class="text-xs text-slate-400 text-center py-4">Belum ada catatan transaksi.</p>`;
                return;
            }

            container.innerHTML = recent.map(tx => {
                const isIncome = tx.type === 'income';
                const iconClass = CATEGORY_ICONS[tx.category] || 'fa-tag text-slate-400';
                return `
                    <div class="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-700/40 hover:bg-slate-100 dark:hover:bg-slate-700/70 transition">
                        <div class="flex items-center gap-3">
                            <div class="w-9 h-9 rounded-xl bg-white dark:bg-slate-800 flex items-center justify-center text-sm shadow-sm">
                                <i class="fa-solid ${iconClass}"></i>
                            </div>
                            <div>
                                <h5 class="font-semibold text-xs text-slate-900 dark:text-white">${tx.desc}</h5>
                                <p class="text-[10px] text-slate-500 dark:text-slate-400">${tx.category} • ${tx.date}</p>
                            </div>
                        </div>
                        <span class="text-xs font-bold ${isIncome ? 'text-teal-600 dark:text-teal-400' : 'text-rose-500'}">
                            ${isIncome ? '+' : '-'} ${formatIDR(tx.amount)}
                        </span>
                    </div>
                `;
            }).join('');
        }

        function renderSavingsWidget() {
            const container = document.getElementById('dashboard-savings-widget');
            if (!container) return;

            if (state.savings.length === 0) {
                container.innerHTML = `<p class="text-xs text-slate-400 text-center py-2">Belum ada target tabungan.</p>`;
                return;
            }

            const mainGoal = state.savings[0];
            const pct = Math.min(100, Math.round((mainGoal.current / mainGoal.target) * 100));

            container.innerHTML = `
                <div class="p-3 bg-slate-50 dark:bg-slate-700/40 rounded-xl space-y-2">
                    <div class="flex items-center justify-between">
                        <span class="font-bold text-xs text-slate-900 dark:text-white">${mainGoal.name}</span>
                        <span class="text-xs font-bold text-emerald-500">${pct}%</span>
                    </div>
                    <div class="w-full bg-slate-200 dark:bg-slate-600 h-2 rounded-full overflow-hidden">
                        <div class="bg-emerald-500 h-full rounded-full" style="width: ${pct}%"></div>
                    </div>
                    <div class="flex justify-between text-[11px] text-slate-500 dark:text-slate-400">
                        <span>${formatIDR(mainGoal.current)}</span>
                        <span>Target: ${formatIDR(mainGoal.target)}</span>
                    </div>
                </div>
            `;
        }

        function renderCharts() {
            const isDark = document.documentElement.classList.contains('dark');
            const textColor = isDark ? '#94a3b8' : '#64748b';

            // Cashflow Chart
            const cashflowCtx = document.getElementById('cashflowChart');
            if (cashflowCtx) {
                if (cashflowChartInstance) cashflowChartInstance.destroy();

                const dates = ['1 Aug', '2 Aug', '3 Aug', '4 Aug', '5 Aug'];
                const incomes = [8500000, 0, 0, 0, 0];
                const expenses = [0, 450000, 350000, 150000, 200000];

                cashflowChartInstance = new Chart(cashflowCtx, {
                    type: 'bar',
                    data: {
                        labels: dates,
                        datasets: [
                            {
                                label: 'Pemasukan',
                                data: incomes,
                                backgroundColor: '#10b981',
                                borderRadius: 6
                            },
                            {
                                label: 'Pengeluaran',
                                data: expenses,
                                backgroundColor: '#f43f5e',
                                borderRadius: 6
                            }
                        ]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: {
                            legend: { labels: { color: textColor, font: { family: 'Inter', size: 11 } } }
                        },
                        scales: {
                            x: { ticks: { color: textColor } },
                            y: { ticks: { color: textColor } }
                        }
                    }
                });
            }

            // Category Pie Chart
            const categoryCtx = document.getElementById('categoryChart');
            if (categoryCtx) {
                if (categoryChartInstance) categoryChartInstance.destroy();

                const categoryTotals = {};
                state.transactions.filter(t => t.type === 'expense').forEach(t => {
                    categoryTotals[t.category] = (categoryTotals[t.category] || 0) + Number(t.amount);
                });

                const labels = Object.keys(categoryTotals);
                const data = Object.values(categoryTotals);

                categoryChartInstance = new Chart(categoryCtx, {
                    type: 'doughnut',
                    data: {
                        labels: labels.length ? labels : ['Belum Ada'],
                        datasets: [{
                            data: data.length ? data : [1],
                            backgroundColor: ['#f43f5e', '#3b82f6', '#f59e0b', '#8b5cf6', '#06b6d4', '#10b981']
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: {
                            legend: { position: 'bottom', labels: { color: textColor, font: { family: 'Inter', size: 10 } } }
                        }
                    }
                });
            }
        }

        function renderTransactions() {
            const container = document.getElementById('full-transactions-list');
            const searchVal = (document.getElementById('tx-search')?.value || '').toLowerCase();
            const typeVal = document.getElementById('tx-filter-type')?.value || 'all';
            const catVal = document.getElementById('tx-filter-category')?.value || 'all';

            if (!container) return;

            // Populate category filter options dynamically
            const catSelect = document.getElementById('tx-filter-category');
            if (catSelect && catSelect.children.length <= 1) {
                const allCats = [...DEFAULT_CATEGORIES.income, ...DEFAULT_CATEGORIES.expense];
                catSelect.innerHTML = `<option value="all">Semua Kategori</option>` +
                    allCats.map(c => `<option value="${c}">${c}</option>`).join('');
            }

            let filtered = state.transactions.filter(tx => {
                const matchSearch = tx.desc.toLowerCase().includes(searchVal) || tx.category.toLowerCase().includes(searchVal);
                const matchType = typeVal === 'all' || tx.type === typeVal;
                const matchCat = catVal === 'all' || tx.category === catVal;
                return matchSearch && matchType && matchCat;
            });

            if (filtered.length === 0) {
                container.innerHTML = `<div class="p-8 text-center text-slate-400 text-xs">Tidak ada catatan transaksi yang sesuai.</div>`;
                return;
            }

            container.innerHTML = filtered.reverse().map(tx => {
                const isIncome = tx.type === 'income';
                const iconClass = CATEGORY_ICONS[tx.category] || 'fa-tag text-slate-400';
                return `
                    <div class="p-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-700/40 transition">
                        <div class="flex items-center gap-3.5">
                            <div class="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-base">
                                <i class="fa-solid ${iconClass}"></i>
                            </div>
                            <div>
                                <h5 class="font-bold text-xs md:text-sm text-slate-900 dark:text-white">${tx.desc}</h5>
                                <div class="flex items-center gap-2 mt-0.5">
                                    <span class="text-[10px] px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-300 font-medium">${tx.category}</span>
                                    <span class="text-[10px] text-slate-400">${tx.date}</span>
                                </div>
                            </div>
                        </div>
                        <div class="flex items-center gap-3">
                            <span class="text-xs md:text-sm font-extrabold ${isIncome ? 'text-teal-600 dark:text-teal-400' : 'text-rose-500'}">
                                ${isIncome ? '+' : '-'} ${formatIDR(tx.amount)}
                            </span>
                            <button onclick="deleteTransaction(${tx.id})" class="text-slate-400 hover:text-rose-500 text-xs p-1" title="Hapus">
                                <i class="fa-solid fa-trash"></i>
                            </button>
                        </div>
                    </div>
                `;
            }).join('');
        }

        function renderBudgetsView() {
            const grid = document.getElementById('budget-cards-grid');
            if (!grid) return;

            // Calculate spending per category
            const categorySpent = {};
            state.transactions.filter(t => t.type === 'expense').forEach(t => {
                categorySpent[t.category] = (categorySpent[t.category] || 0) + Number(t.amount);
            });

            let totalBudgetLimit = 0;
            let totalSpentBudgeted = 0;

            const cardsHtml = Object.keys(state.budgets).map(cat => {
                const limit = state.budgets[cat];
                const spent = categorySpent[cat] || 0;
                const pct = limit > 0 ? Math.round((spent / limit) * 100) : 0;

                totalBudgetLimit += limit;
                totalSpentBudgeted += spent;

                let badgeColor = 'bg-emerald-500';
                let textColor = 'text-emerald-600 dark:text-emerald-400';
                if (pct >= 100) {
                    badgeColor = 'bg-rose-500';
                    textColor = 'text-rose-500';
                } else if (pct >= 80) {
                    badgeColor = 'bg-amber-500';
                    textColor = 'text-amber-500';
                }

                return `
                    <div class="bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700/60 space-y-3">
                        <div class="flex items-center justify-between">
                            <div class="flex items-center gap-2.5">
                                <i class="fa-solid ${CATEGORY_ICONS[cat] || 'fa-sliders'} text-base"></i>
                                <h5 class="font-bold text-xs md:text-sm text-slate-900 dark:text-white">${cat}</h5>
                            </div>
                            <span class="text-xs font-bold ${textColor}">${pct}%</span>
                        </div>
                        
                        <div class="w-full bg-slate-100 dark:bg-slate-700 h-2.5 rounded-full overflow-hidden">
                            <div class="${badgeColor} h-full rounded-full transition-all duration-300" style="width: ${Math.min(100, pct)}%"></div>
                        </div>

                        <div class="flex justify-between text-xs text-slate-500 dark:text-slate-400">
                            <span>Terpakai: <strong class="text-slate-800 dark:text-slate-200">${formatIDR(spent)}</strong></span>
                            <span>Batas: <strong class="text-slate-800 dark:text-slate-200">${formatIDR(limit)}</strong></span>
                        </div>
                    </div>
                `;
            }).join('');

            grid.innerHTML = cardsHtml;

            // Update Summary Card
            const titleEl = document.getElementById('budget-summary-title');
            const subTitleEl = document.getElementById('budget-summary-subtitle');
            if (titleEl) titleEl.textContent = `Total Terpakai: ${formatIDR(totalSpentBudgeted)}`;
            if (subTitleEl) subTitleEl.textContent = `Dari total batas anggaran ${formatIDR(totalBudgetLimit)} bulan ini.`;
        }

        function renderSavingsView() {
            const grid = document.getElementById('savings-cards-grid');
            if (!grid) return;

            if (state.savings.length === 0) {
                grid.innerHTML = `<div class="col-span-3 p-8 text-center text-slate-400 text-xs">Belum ada target tabungan. Klik "Target Baru" untuk membuat.</div>`;
                return;
            }

            grid.innerHTML = state.savings.map(goal => {
                const pct = Math.min(100, Math.round((goal.current / goal.target) * 100));
                return `
                    <div class="bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700/60 flex flex-col justify-between space-y-4">
                        <div>
                            <div class="flex items-center justify-between mb-3">
                                <div class="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-500 flex items-center justify-center text-lg">
                                    <i class="fa-solid ${goal.icon || 'fa-bullseye'}"></i>
                                </div>
                                <button onclick="deleteSavingsGoal(${goal.id})" class="text-slate-400 hover:text-rose-500 text-xs"><i class="fa-solid fa-trash"></i></button>
                            </div>
                            <h4 class="font-bold text-sm text-slate-900 dark:text-white">${goal.name}</h4>
                            <p class="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Terkumpul ${formatIDR(goal.current)} dari ${formatIDR(goal.target)}</p>
                        </div>

                        <div class="space-y-2">
                            <div class="flex justify-between text-xs font-semibold">
                                <span class="text-slate-500 dark:text-slate-400">Progres</span>
                                <span class="text-emerald-500">${pct}%</span>
                            </div>
                            <div class="w-full bg-slate-100 dark:bg-slate-700 h-2.5 rounded-full overflow-hidden">
                                <div class="bg-emerald-500 h-full rounded-full" style="width: ${pct}%"></div>
                            </div>
                            <button onclick="openDepositModal(${goal.id})" class="w-full mt-2 bg-emerald-50 dark:bg-emerald-950/40 hover:bg-emerald-100 text-emerald-600 dark:text-emerald-400 font-bold py-2 rounded-xl text-xs transition border border-emerald-200 dark:border-emerald-800/50">
                                + Setor Dana
                            </button>
                        </div>
                    </div>
                `;
            }).join('');
        }

        function renderCalendarView() {
            const grid = document.getElementById('calendar-days-grid');
            const monthYearEl = document.getElementById('calendar-month-year');
            if (!grid) return;

            const currDate = state.calendarDate;
            const year = currDate.getFullYear();
            const month = currDate.getMonth();

            const monthNames = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
            if (monthYearEl) monthYearEl.textContent = `${monthNames[month]} ${year}`;

            const firstDay = new Date(year, month, 1).getDay();
            const daysInMonth = new Date(year, month + 1, 0).getDate();

            let cells = '';

            // Empty padding slots
            for (let i = 0; i < firstDay; i++) {
                cells += `<div class="h-16 rounded-xl bg-slate-50/50 dark:bg-slate-800/30"></div>`;
            }

            // Days calculation
            for (let day = 1; day <= daysInMonth; day++) {
                const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                const dayTxs = state.transactions.filter(t => t.date === dateStr);

                let dayIncome = 0;
                let dayExpense = 0;
                dayTxs.forEach(t => {
                    if (t.type === 'income') dayIncome += Number(t.amount);
                    else dayExpense += Number(t.amount);
                });

                cells += `
                    <div class="h-16 p-1 rounded-xl bg-slate-50 dark:bg-slate-700/30 border border-slate-100 dark:border-slate-700 flex flex-col justify-between">
                        <span class="text-[10px] font-bold text-slate-500 dark:text-slate-400">${day}</span>
                        <div class="space-y-0.5">
                            ${dayIncome > 0 ? `<p class="text-[8px] font-bold text-teal-600 truncate">+${formatIDR(dayIncome)}</p>` : ''}
                            ${dayExpense > 0 ? `<p class="text-[8px] font-bold text-rose-500 truncate">-${formatIDR(dayExpense)}</p>` : ''}
                        </div>
                    </div>
                `;
            }

            grid.innerHTML = cells;

            // Financial Health Score calculation
            let totalIncome = 0;
            let totalExpense = 0;
            const categoryTotals = {};

            state.transactions.forEach(t => {
                if (t.type === 'income') totalIncome += Number(t.amount);
                else {
                    totalExpense += Number(t.amount);
                    categoryTotals[t.category] = (categoryTotals[t.category] || 0) + Number(t.amount);
                }
            });

            let topCategory = '-';
            let maxExpense = 0;
            Object.keys(categoryTotals).forEach(c => {
                if (categoryTotals[c] > maxExpense) {
                    maxExpense = categoryTotals[c];
                    topCategory = c;
                }
            });

            document.getElementById('report-top-category').textContent = topCategory;
            document.getElementById('report-daily-avg').textContent = formatIDR(Math.round(totalExpense / (daysInMonth || 30)));

            // Score logic (simple heuristics)
            let score = 70;
            if (totalIncome > 0) {
                const savingsRate = (totalIncome - totalExpense) / totalIncome;
                if (savingsRate >= 0.2) score += 20;
                else if (savingsRate < 0) score -= 30;
            }

            score = Math.max(0, Math.min(100, score));
            document.getElementById('health-score-bar').style.width = `${score}%`;
            document.getElementById('health-score-text').textContent = `${score}/100`;
        }

        function changeCalendarMonth(delta) {
            state.calendarDate.setMonth(state.calendarDate.getMonth() + delta);
            renderCalendarView();
        }

        function openModal(modalId) {
            if (modalId === 'add-modal') {
                document.getElementById('tx-date').value = new Date().toISOString().split('T')[0];
                populateCategoryDropdown();
            } else if (modalId === 'budget-modal') {
                populateBudgetInputs();
            }
            document.getElementById(modalId)?.classList.remove('hidden');
        }

        function closeModal(modalId) {
            document.getElementById(modalId)?.classList.add('hidden');
        }

        function setTxType(type) {
            state.txType = type;
            const expenseBtn = document.getElementById('type-btn-expense');
            const incomeBtn = document.getElementById('type-btn-income');

            if (type === 'expense') {
                expenseBtn.className = "py-2 text-xs font-bold rounded-xl border border-emerald-500 bg-emerald-500 text-white";
                incomeBtn.className = "py-2 text-xs font-bold rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300";
            } else {
                incomeBtn.className = "py-2 text-xs font-bold rounded-xl border border-emerald-500 bg-emerald-500 text-white";
                expenseBtn.className = "py-2 text-xs font-bold rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300";
            }
            populateCategoryDropdown();
        }

        function populateCategoryDropdown() {
            const select = document.getElementById('tx-category');
            if (!select) return;
            const cats = DEFAULT_CATEGORIES[state.txType] || [];
            select.innerHTML = cats.map(c => `<option value="${c}">${c}</option>`).join('');
        }

        function handleAddTransaction(e) {
            e.preventDefault();
            const amount = document.getElementById('tx-amount').value;
            const category = document.getElementById('tx-category').value;
            const date = document.getElementById('tx-date').value;
            const desc = document.getElementById('tx-desc').value;

            const newTx = {
                id: Date.now(),
                type: state.txType,
                amount: Number(amount),
                category,
                date,
                desc
            };

            state.transactions.push(newTx);
            saveData();
            closeModal('add-modal');
            
            // Reset form
            document.getElementById('tx-amount').value = '';
            document.getElementById('tx-desc').value = '';

            switchTab(state.activeTab);
        }

        function deleteTransaction(id) {
            state.transactions = state.transactions.filter(t => t.id !== id);
            saveData();
            switchTab(state.activeTab);
        }

        function populateBudgetInputs() {
            const container = document.getElementById('budget-inputs-container');
            if (!container) return;

            container.innerHTML = Object.keys(state.budgets).map(cat => `
                <div>
                    <label class="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">${cat}</label>
                    <input type="number" data-cat="${cat}" value="${state.budgets[cat]}" class="budget-input-field w-full p-2 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-xl text-xs text-slate-800 dark:text-white">
                </div>
            `).join('');
        }

        function handleSaveBudgets(e) {
            e.preventDefault();
            document.querySelectorAll('.budget-input-field').forEach(input => {
                const cat = input.getAttribute('data-cat');
                const val = Number(input.value) || 0;
                state.budgets[cat] = val;
            });
            saveData();
            closeModal('budget-modal');
            renderBudgetsView();
        }

        function handleAddSavingsGoal(e) {
            e.preventDefault();
            const name = document.getElementById('goal-name').value;
            const target = Number(document.getElementById('goal-target').value);
            const current = Number(document.getElementById('goal-current').value) || 0;

            state.savings.push({
                id: Date.now(),
                name,
                target,
                current,
                icon: 'fa-bullseye'
            });

            saveData();
            closeModal('savings-modal');
            renderSavingsView();
        }

        function openDepositModal(id) {
            document.getElementById('deposit-goal-id').value = id;
            openModal('deposit-modal');
        }

        function handleDepositSavings(e) {
            e.preventDefault();
            const id = Number(document.getElementById('deposit-goal-id').value);
            const amt = Number(document.getElementById('deposit-amount').value);

            const goal = state.savings.find(g => g.id === id);
            if (goal) {
                goal.current += amt;
                saveData();
            }

            closeModal('deposit-modal');
            renderSavingsView();
        }

        function deleteSavingsGoal(id) {
            state.savings = state.savings.filter(g => g.id !== id);
            saveData();
            renderSavingsView();
        }

        function switchTaxTab(tabType) {
            document.querySelectorAll('.tax-panel').forEach(panel => panel.classList.add('hidden'));
            const targetPanel = document.getElementById(`tax-panel-${tabType}`);
            if (targetPanel) targetPanel.classList.remove('hidden');

            document.querySelectorAll('.tax-subtab-btn').forEach(btn => {
                btn.className = "tax-subtab-btn px-4 py-2 rounded-xl text-xs font-bold transition bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200";
            });

            const activeBtn = document.getElementById(`tax-tab-${tabType}`);
            if (activeBtn) {
                activeBtn.className = "tax-subtab-btn px-4 py-2 rounded-xl text-xs font-bold transition bg-emerald-500 text-white shadow-sm";
            }
        }

        function calculateTax() {
            const gross = Number(document.getElementById('tax-gross-salary').value) || 0;
            const ptkpCode = document.getElementById('tax-ptkp-status').value;

            const ptkpValues = {
                'TK/0': 54000000,
                'TK/1': 58500000,
                'K/0': 58500000,
                'K/1': 63000000,
                'K/2': 67500000,
                'K/3': 72000000
            };

            const annualGross = gross * 12;
            const ptkp = ptkpValues[ptkpCode] || 54000000;
            const pkp = Math.max(0, annualGross - ptkp);

            let annualTax = 0;
            if (pkp > 0) {
                if (pkp <= 60000000) annualTax = pkp * 0.05;
                else if (pkp <= 250000000) annualTax = 3000000 + (pkp - 60000000) * 0.15;
                else if (pkp <= 500000000) annualTax = 31500000 + (pkp - 250000000) * 0.25;
                else annualTax = 94000000 + (pkp - 500000000) * 0.30;
            }

            const monthlyTax = Math.round(annualTax / 12);
            const netSalary = gross - monthlyTax;

            document.getElementById('res-gross').textContent = formatIDR(gross);
            document.getElementById('res-tax').textContent = `- ${formatIDR(monthlyTax)}`;
            document.getElementById('res-net').textContent = formatIDR(netSalary);
        }

        function calculateUMKM() {
            const omzet = Number(document.getElementById('pph-umkm-omzet').value) || 0;
            const taxRate = 0.005; // 0.5%
            const taxAmount = Math.round(omzet * taxRate);
            document.getElementById('res-umkm-tax').textContent = formatIDR(taxAmount);
        }

        function calculatePPN() {
            const amount = Number(document.getElementById('ppn-amount').value) || 0;
            const type = document.getElementById('ppn-type').value;
            const rate = (Number(document.getElementById('ppn-rate').value) || 11) / 100;

            let dpp = 0;
            let tax = 0;
            let total = 0;

            if (type === 'exclusive') {
                dpp = amount;
                tax = Math.round(dpp * rate);
                total = dpp + tax;
            } else {
                total = amount;
                dpp = Math.round(total / (1 + rate));
                tax = total - dpp;
            }

            document.getElementById('res-ppn-dpp').textContent = formatIDR(dpp);
            document.getElementById('res-ppn-tax').textContent = `+ ${formatIDR(tax)}`;
            document.getElementById('res-ppn-total').textContent = formatIDR(total);
        }

        function calculatePBB() {
            const sector = document.getElementById('pbb-sector').value;
            const bumi = Number(document.getElementById('pbb-njop-bumi').value) || 0;
            const bangunan = Number(document.getElementById('pbb-njop-bangunan').value) || 0;
            const njoptkp = Number(document.getElementById('pbb-njoptkp').value) || 0;

            const totalNJOP = bumi + bangunan;
            const njopKP = Math.max(0, totalNJOP - njoptkp);

            let njkpRate = 0.40; // 40% default for Sektor P3
            let pbbRate = 0.005; // 0.5% default for Sektor P3 Pusat

            if (sector === 'p2') {
                pbbRate = 0.002; // Tarif rata-rata PBB-P2 Pemda (misal 0.2%)
                njkpRate = 0.20; // 20%
            }

            const njkp = Math.round(njopKP * njkpRate);
            const pbbTax = Math.round(njkp * pbbRate);

            document.getElementById('res-pbb-njop').textContent = formatIDR(totalNJOP);
            document.getElementById('res-pbb-njop-kp').textContent = formatIDR(njopKP);
            document.getElementById('res-pbb-njkp').textContent = `${formatIDR(njkp)} (${(njkpRate * 100)}%)`;
            document.getElementById('res-pbb-tax').textContent = formatIDR(pbbTax);
        }

        function togglePBBSectorDesc() {
            const sector = document.getElementById('pbb-sector').value;
            const noteEl = document.getElementById('pbb-sector-note');
            if (sector === 'p2') {
                noteEl.textContent = "Sektor P2 (Pedesaan/Perkotaan) dikelola Pemda dengan estimasi tarif efektif ±0,2% dari NJKP (20%).";
            } else {
                noteEl.textContent = "Sektor P3 (Perkebunan, Perhutanan, Pertambangan) dikelola Pusat (DJP) dengan Rumus: 0,5% × NJKP (40% × NJOP Kena Pajak).";
            }
            calculatePBB();
        }

        function calculateEmergencyFund() {
            const status = document.getElementById('quiz-status').value;
            const exp = Number(document.getElementById('quiz-expense').value) || 0;
            const resBox = document.getElementById('quiz-result');

            let multiplier = 6;
            if (status === 'single') multiplier = 6;
            else if (status === 'married') multiplier = 9;
            else multiplier = 12;

            const targetFund = exp * multiplier;
            resBox.classList.remove('hidden');
            resBox.innerHTML = `
                <p class="font-bold">Target Dana Darurat Ideal Anda: <span class="text-emerald-600 dark:text-emerald-400 text-sm">${formatIDR(targetFund)}</span></p>
                <p class="mt-1">Disarankan mengumpulkan setidaknya <strong>${multiplier} bulan pengeluaran</strong> untuk menjaga stabilitas finansial saat situasi tak terduga.</p>
            `;
        }

        window.onload = function() {
            switchTab('dashboard');
        };
    </script>
</body>
</html>
