// Global State Management
let transactions = JSON.parse(localStorage.getItem('dibudget_txs')) || [
    { id: 1, type: 'income', desc: 'Gaji Bulanan', amount: 8000000, category: 'Gaji', date: '2026-08-01' },
    { id: 2, type: 'expense', desc: 'Belanja Bulanan', amount: 1500000, category: 'Kebutuhan', date: '2026-08-03' },
    { id: 3, type: 'expense', desc: 'Tagihan Listrik & Air', amount: 450000, category: 'Tagihan', date: '2026-08-05' }
];

let cashflowChart = null;
let categoryChart = null;

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
    // Set default date picker to today
    document.getElementById('txDate').valueToDate = new Date();
    document.getElementById('txDate').value = new Date().toISOString().split('T')[0];

    updateDashboard();
    renderTransactions();
    initCharts();
});

// Tab Switching Mechanism
function switchTab(tabId) {
    document.querySelectorAll('.tab-view').forEach(view => view.classList.add('hidden'));
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active', 'text-indigo-400', 'bg-indigo-500/10');
        btn.classList.add('text-slate-400');
    });

    const targetView = document.getElementById(`view-${tabId}`);
    const targetTab = document.getElementById(`tab-${tabId}`);

    if (targetView && targetTab) {
        targetView.classList.remove('hidden');
        targetTab.classList.add('active', 'text-indigo-400', 'bg-indigo-500/10');
        targetTab.classList.remove('text-slate-400');
    }
}

// Modal Controllers
function openModal(id) {
    document.getElementById(id).classList.remove('hidden');
}

function closeModal(id) {
    document.getElementById(id).classList.add('hidden');
}

// Add Transaction Handler
function handleAddTransaction(event) {
    event.preventDefault();
    const type = document.getElementById('txType').value;
    const desc = document.getElementById('txDesc').value;
    const amount = parseFloat(document.getElementById('txAmount').value);
    const category = document.getElementById('txCategory').value;
    const date = document.getElementById('txDate').value;

    const newTx = {
        id: Date.now(),
        type,
        desc,
        amount,
        category,
        date
    };

    transactions.unshift(newTx);
    saveData();

    // Reset Form & Close Modal
    document.getElementById('txForm').reset();
    document.getElementById('txDate').value = new Date().toISOString().split('T')[0];
    closeModal('transactionModal');

    // Update UI
    updateDashboard();
    renderTransactions();
    updateCharts();
}

// Delete Transaction Handler
function deleteTransaction(id) {
    transactions = transactions.filter(tx => tx.id !== id);
    saveData();
    updateDashboard();
    renderTransactions();
    updateCharts();
}

// Save to LocalStorage
function saveData() {
    localStorage.setItem('dibudget_txs', JSON.stringify(transactions));
}

// Format Currency Utility
function formatIDR(amount) {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(amount);
}

// Render Dashboard Metrics
function updateDashboard() {
    const totalIncome = transactions.filter(t => t.type === 'income').reduce((acc, t) => acc + t.amount, 0);
    const totalExpense = transactions.filter(t => t.type === 'expense').reduce((acc, t) => acc + t.amount, 0);
    const totalBalance = totalIncome - totalExpense;

    document.getElementById('dashIncome').innerText = formatIDR(totalIncome);
    document.getElementById('dashExpense').innerText = formatIDR(totalExpense);
    document.getElementById('dashBalance').innerText = formatIDR(totalBalance);
}

// Render Transaction Table
function renderTransactions() {
    const tbody = document.getElementById('transactionList');
    tbody.innerHTML = '';

    if (transactions.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" class="p-4 text-center text-slate-500">Belum ada transaksi recorded.</td></tr>`;
        return;
    }

    transactions.forEach(tx => {
        const row = document.createElement('tr');
        row.className = 'hover:bg-slate-800/30 transition';
        row.innerHTML = `
            <td class="p-4 text-slate-400">${tx.date}</td>
            <td class="p-4 font-medium text-slate-200">${tx.desc}</td>
            <td class="p-4"><span class="px-2.5 py-1 rounded-full text-xs font-medium bg-slate-700/60 text-slate-300">${tx.category}</span></td>
            <td class="p-4 font-semibold ${tx.type === 'income' ? 'text-emerald-400' : 'text-rose-400'}">
                ${tx.type === 'income' ? '+' : '-'} ${formatIDR(tx.amount)}
            </td>
            <td class="p-4 text-center">
                <button onclick="deleteTransaction(${tx.id})" class="text-slate-500 hover:text-rose-400 transition p-1">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Initialize Chart.js
function initCharts() {
    const ctxCashflow = document.getElementById('cashflowChart').getContext('2d');
    const ctxCategory = document.getElementById('categoryChart').getContext('2d');

    cashflowChart = new Chart(ctxCashflow, {
        type: 'bar',
        data: getCashflowData(),
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { labels: { color: '#94a3b8' } } },
            scales: {
                x: { ticks: { color: '#94a3b8' }, grid: { color: 'rgba(51, 65, 85, 0.3)' } },
                y: { ticks: { color: '#94a3b8' }, grid: { color: 'rgba(51, 65, 85, 0.3)' } }
            }
        }
    });

    categoryChart = new Chart(ctxCategory, {
        type: 'doughnut',
        data: getCategoryData(),
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { position: 'bottom', labels: { color: '#94a3b8' } } }
        }
    });
}

function updateCharts() {
    if (cashflowChart && categoryChart) {
        cashflowChart.data = getCashflowData();
        cashflowChart.update();

        categoryChart.data = getCategoryData();
        categoryChart.update();
    }
}

function getCashflowData() {
    const totalIncome = transactions.filter(t => t.type === 'income').reduce((acc, t) => acc + t.amount, 0);
    const totalExpense = transactions.filter(t => t.type === 'expense').reduce((acc, t) => acc + t.amount, 0);

    return {
        labels: ['Bulan Ini'],
        datasets: [
            { label: 'Pemasukan', data: [totalIncome], backgroundColor: '#10b981' },
            { label: 'Pengeluaran', data: [totalExpense], backgroundColor: '#f43f5e' }
        ]
    };
}

function getCategoryData() {
    const expenses = transactions.filter(t => t.type === 'expense');
    const categories = {};

    expenses.forEach(tx => {
        categories[tx.category] = (categories[tx.category] || 0) + tx.amount;
    });

    return {
        labels: Object.keys(categories).length ? Object.keys(categories) : ['Belum Ada Data'],
        datasets: [{
            data: Object.values(categories).length ? Object.values(categories) : [1],
            backgroundColor: ['#6366f1', '#ec4899', '#f59e0b', '#10b981', '#8b5cf6', '#06b6d4']
        }]
    };
}