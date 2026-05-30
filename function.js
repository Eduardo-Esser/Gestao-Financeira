// ========================================
// CONFIGURAÇÃO E DADOS
// ========================================

const categoriasConfig = {
    'Moradia': { cor: '#3b82f6', icone: 'fa-home' },
    'Alimentação': { cor: '#10b981', icone: 'fa-utensils' },
    'Transporte': { cor: '#f59e0b', icone: 'fa-car' },
    'Lazer': { cor: '#8b5cf6', icone: 'fa-gamepad' },
    'Outros': { cor: '#ec4899', icone: 'fa-ellipsis-h' },
    'Investimentos': { cor: '#06b6d4', icone: 'fa-chart-line' },
    'Receita': { cor: '#10b981', icone: 'fa-hand-holding-dollar' }
};

const mesesNomes = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 
                    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];

// Estado da aplicação
let appState = {
    currentMonth: '2024-04',
    currentPeriod: 'mensal',
    theme: 'light',
    transactions: {},
    budgets: {
        'Moradia': 2000,
        'Alimentação': 800,
        'Transporte': 500,
        'Lazer': 300,
        'Outros': 500
    },
    goals: [
        { id: 1, nome: 'Reserva de Emergência', target: 15000, current: 8500, icon: '💰', deadline: '2024-12-31' },
        { id: 2, nome: 'Viagem de Férias', target: 8000, current: 3200, icon: '🏖️', deadline: '2024-07-15' },
    ],
    recurring: [
        { id: 1, descricao: 'Aluguel', valor: 1200, dia: 5, categoria: 'Moradia', active: true },
        { id: 2, descricao: 'Condomínio', valor: 650, dia: 5, categoria: 'Moradia', active: true },
        { id: 3, descricao: 'Internet', valor: 120, dia: 15, categoria: 'Outros', active: true },
        { id: 4, descricao: 'Streaming', valor: 55, dia: 20, categoria: 'Lazer', active: true },
        { id: 5, descricao: 'Academia', valor: 100, dia: 10, categoria: 'Lazer', active: true },
    ],
    nextId: 1
};

// Transações padrão
const defaultTransactions = {
    '2024-04': [
        { id: 1, descricao: 'Salário', valor: 5200, data: '2024-04-01', categoria: 'Receita', tipo: 'receita' },
        { id: 2, descricao: 'Freelance', valor: 800, data: '2024-04-25', categoria: 'Receita', tipo: 'receita' },
        { id: 3, descricao: 'Aluguel', valor: 1200, data: '2024-04-05', categoria: 'Moradia', tipo: 'despesa' },
        { id: 4, descricao: 'Condomínio', valor: 650, data: '2024-04-05', categoria: 'Moradia', tipo: 'despesa' },
        { id: 5, descricao: 'Supermercado', valor: 450, data: '2024-04-08', categoria: 'Alimentação', tipo: 'despesa' },
        { id: 6, descricao: 'Restaurante', valor: 185, data: '2024-04-16', categoria: 'Alimentação', tipo: 'despesa' },
        { id: 7, descricao: 'Uber', valor: 35, data: '2024-04-10', categoria: 'Transporte', tipo: 'despesa' },
        { id: 8, descricao: 'Combustível', valor: 280, data: '2024-04-18', categoria: 'Transporte', tipo: 'despesa' },
        { id: 9, descricao: 'Cinema', valor: 80, data: '2024-04-12', categoria: 'Lazer', tipo: 'despesa' },
        { id: 10, descricao: 'Streaming', valor: 55, data: '2024-04-20', categoria: 'Lazer', tipo: 'despesa' },
        { id: 11, descricao: 'Internet', valor: 120, data: '2024-04-15', categoria: 'Outros', tipo: 'despesa' },
        { id: 12, descricao: 'Farmácia', valor: 120, data: '2024-04-22', categoria: 'Outros', tipo: 'despesa' },
        { id: 13, descricao: 'Tesouro Direto', valor: 500, data: '2024-04-28', categoria: 'Investimentos', tipo: 'investimento' },
        { id: 14, descricao: 'Ações', valor: 300, data: '2024-04-28', categoria: 'Investimentos', tipo: 'investimento' },
    ],
    '2024-03': [
        { id: 1, descricao: 'Salário', valor: 5200, data: '2024-03-01', categoria: 'Receita', tipo: 'receita' },
        { id: 2, descricao: 'Aluguel', valor: 1200, data: '2024-03-05', categoria: 'Moradia', tipo: 'despesa' },
        { id: 3, descricao: 'Supermercado', valor: 520, data: '2024-03-10', categoria: 'Alimentação', tipo: 'despesa' },
        { id: 4, descricao: 'Combustível', valor: 250, data: '2024-03-15', categoria: 'Transporte', tipo: 'despesa' },
        { id: 5, descricao: 'Tesouro Direto', valor: 400, data: '2024-03-28', categoria: 'Investimentos', tipo: 'investimento' },
    ],
    '2024-02': [
        { id: 1, descricao: 'Salário', valor: 5200, data: '2024-02-01', categoria: 'Receita', tipo: 'receita' },
        { id: 2, descricao: 'Aluguel', valor: 1200, data: '2024-02-05', categoria: 'Moradia', tipo: 'despesa' },
        { id: 3, descricao: 'Supermercado', valor: 480, data: '2024-02-10', categoria: 'Alimentação', tipo: 'despesa' },
        { id: 4, descricao: 'Tesouro Direto', valor: 600, data: '2024-02-28', categoria: 'Investimentos', tipo: 'investimento' },
    ],
    '2024-01': [
        { id: 1, descricao: 'Salário', valor: 5200, data: '2024-01-01', categoria: 'Receita', tipo: 'receita' },
        { id: 2, descricao: 'Aluguel', valor: 1200, data: '2024-01-05', categoria: 'Moradia', tipo: 'despesa' },
        { id: 3, descricao: 'Supermercado', valor: 550, data: '2024-01-10', categoria: 'Alimentação', tipo: 'despesa' },
    ]
};

let charts = {};

// ========================================
// INICIALIZAÇÃO
// ========================================

// ========================================
// MINI CLOCK
// ========================================
    function startMiniClock() {
    const el = document.getElementById('clockMini');
    if (!el) return;

    const hEl = document.getElementById('clkH');
    const mEl = document.getElementById('clkM');
    const sEl = document.getElementById('clkS');

    const rings = {
        h: el.querySelector('.ring[data-unit="h"]'),
        m: el.querySelector('.ring[data-unit="m"]'),
        s: el.querySelector('.ring[data-unit="s"]'),
};

    const pad2 = (n) => String(n).padStart(2, '0');

    const tick = () => {
    const d = new Date();
    const h = d.getHours();
    const m = d.getMinutes();
    const s = d.getSeconds();

    hEl.textContent = pad2(h);
    mEl.textContent = pad2(m);
    sEl.textContent = pad2(s);

    rings.h.style.setProperty('--p', (h / 24) * 100);
    rings.m.style.setProperty('--p', (m / 60) * 100);
    rings.s.style.setProperty('--p', (s / 60) * 100);
};

    tick();
    setInterval(tick, 1000);
}

document.addEventListener('DOMContentLoaded', () => {
    loadData();
    initTheme();
    startMiniClock();
    initTabs();
    initAnnualView();
    loadRecentDescriptions();
    initCompactMode();
    initMobileFeatures();
    updateUI();
    renderMonthProgress();
    document.getElementById('txData').valueAsDate = new Date();

    setTimeout(checkAlertsOnLoad, 2000);
});

// ========================================
// TEMA
// ========================================

function initTheme() {
    const savedTheme = appState.theme || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
}

function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme');
    const newTheme = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    appState.theme = newTheme;
    updateThemeIcon(newTheme);
    saveData();
}

function updateThemeIcon(theme) {
    const icon = document.getElementById('themeIcon');
    icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
}

// ========================================
// DADOS
// ========================================

function loadData() {
    const saved = localStorage.getItem('financial_app_complete');
    if (saved) {
        appState = JSON.parse(saved);
    } else {
        appState.transactions = { ...defaultTransactions };
        calculateNextId();
        saveData();
    }
}

function saveData() {
    if (saveData.timeout) clearTimeout(saveData.timeout);
    saveData.timeout = setTimeout(() => {
        localStorage.setItem('financial_app_complete', JSON.stringify(appState));
    }, 100);
}

// Debounce utility function for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// RequestAnimationFrame wrapper for smooth animations
function rafCallback(callback) {
    return function(...args) {
        requestAnimationFrame(() => callback.apply(this, args));
    };
}

function calculateNextId() {
    let maxId = 0;
    Object.values(appState.transactions).forEach(monthTx => {
        monthTx.forEach(tx => { if (tx.id > maxId) maxId = tx.id; });
    });
    appState.nextId = maxId + 1;
}

function getCurrentTransactions() {
    return appState.transactions[appState.currentMonth] || [];
}

function clearAllData() {
    if (confirm('Tem certeza que deseja limpar todos os dados?')) {
        localStorage.removeItem('financial_app_complete');
        location.reload();
    }
}

// ========================================
// CÁLCULOS
// ========================================

function calculateMonthStats(month) {
    const txs = appState.transactions[month] || [];
    const receitas = txs.filter(t => t.tipo === 'receita').reduce((s, t) => s + t.valor, 0);
    const despesas = txs.filter(t => t.tipo === 'despesa').reduce((s, t) => s + t.valor, 0);
    const investimentos = txs.filter(t => t.tipo === 'investimento').reduce((s, t) => s + t.valor, 0);
    const saldo = receitas - despesas - investimentos;
    const poupanca = receitas > 0 ? ((saldo / receitas) * 100) : 0;
    return { receitas, despesas, investimentos, saldo, poupanca };
}

function calculateCategoryTotals(month) {
    const txs = (appState.transactions[month] || []).filter(t => t.tipo === 'despesa');
    const totals = {};
    txs.forEach(t => {
        if (!totals[t.categoria]) totals[t.categoria] = 0;
        totals[t.categoria] += t.valor;
    });
    return totals;
}

function calculateAverages() {
    const months = Object.keys(appState.transactions).sort();
    if (months.length === 0) return { receitas: 0, despesas: 0, investimentos: 0, saldo: 0 };
    const totals = months.reduce((acc, m) => {
        const stats = calculateMonthStats(m);
        return {
            receitas: acc.receitas + stats.receitas,
            despesas: acc.despesas + stats.despesas,
            investimentos: acc.investimentos + stats.investimentos,
            saldo: acc.saldo + stats.saldo
        };
    }, { receitas: 0, despesas: 0, investimentos: 0, saldo: 0 });
    return {
        receitas: totals.receitas / months.length,
        despesas: totals.despesas / months.length,
        investimentos: totals.investimentos / months.length,
        saldo: totals.saldo / months.length
    };
}

function calculateTrend(current, previous) {
    if (previous === 0) return { value: 0, direction: 'neutral' };
    const diff = ((current - previous) / previous) * 100;
    return {
        value: Math.abs(diff).toFixed(1),
        direction: diff > 0 ? 'up' : diff < 0 ? 'down' : 'neutral'
    };
}

function calculateHealthScore() {
    const stats = calculateMonthStats(appState.currentMonth);
    let score = 0;
    const factors = [];
    
    // Taxa de poupança (40 pontos)
    if (stats.poupanca >= 30) { score += 40; factors.push({ status: 'success', label: 'Poupança', value: `${stats.poupanca.toFixed(0)}% - Excelente!` }); }
    else if (stats.poupanca >= 20) { score += 30; factors.push({ status: 'success', label: 'Poupança', value: `${stats.poupanca.toFixed(0)}% - Boa` }); }
    else if (stats.poupanca >= 10) { score += 20; factors.push({ status: 'warning', label: 'Poupança', value: `${stats.poupanca.toFixed(0)}% - Regular` }); }
    else { score += 10; factors.push({ status: 'danger', label: 'Poupança', value: `${stats.poupanca.toFixed(0)}% - Baixa` }); }
    
    // Investimentos (25 pontos)
    const invRate = stats.receitas > 0 ? (stats.investimentos / stats.receitas) * 100 : 0;
    if (invRate >= 15) { score += 25; factors.push({ status: 'success', label: 'Investimentos', value: `${invRate.toFixed(0)}% da receita` }); }
    else if (invRate >= 10) { score += 20; factors.push({ status: 'success', label: 'Investimentos', value: `${invRate.toFixed(0)}% da receita` }); }
    else if (invRate >= 5) { score += 15; factors.push({ status: 'warning', label: 'Investimentos', value: `${invRate.toFixed(0)}% da receita` }); }
    else { score += 5; factors.push({ status: 'danger', label: 'Investimentos', value: 'Abaixo do ideal' }); }
    
    // Orçamento (35 pontos)
    const catTotals = calculateCategoryTotals(appState.currentMonth);
    let budgetScore = 35;
    let exceededCategories = [];
    Object.entries(appState.budgets).forEach(([cat, limit]) => {
        const spent = catTotals[cat] || 0;
        if (spent > limit) {
            budgetScore -= 7;
            exceededCategories.push(cat);
        }
    });
    score += Math.max(0, budgetScore);
    
    if (exceededCategories.length === 0) {
        factors.push({ status: 'success', label: 'Orçamento', value: 'Dentro dos limites' });
    } else {
        factors.push({ status: 'warning', label: 'Orçamento', value: `${exceededCategories.length} categoria(s) excedida(s)` });
    }
    
    const level = score >= 80 ? 'excellent' : score >= 60 ? 'good' : score >= 40 ? 'warning' : 'danger';
    const label = score >= 80 ? 'Excelente' : score >= 60 ? 'Bom' : score >= 40 ? 'Atenção' : 'Crítico';
    
    return { score, level, label, factors };
}

async function loadBudgetsForCurrentMonth() {
    try {
        const user = await getCurrentUser();
        if (!user) {
            appState.budgets = {};
            return;
        }

        if (typeof supabaseClient === 'undefined' || !supabaseClient) {
            appState.budgets = {};
            return;
        }

        const { data, error } = await supabaseClient
            .from('orcamentos')
            .select('categoria, limite')
            .eq('user_id', user.id)
            .eq('mes', appState.currentMonth);

        if (error) throw error;

        const budgets = {};
        (data || []).forEach(item => {
            budgets[item.categoria] = Number(item.limite);
        });

        appState.budgets = budgets;
    } catch (error) {
        console.error('Erro em loadBudgetsForCurrentMonth:', error);
        appState.budgets = {};
    }
}

// ========================================
// FORMATAÇÃO
// ========================================

function formatCurrency(value) {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
}

function formatDate(dateStr) {
    return new Date(dateStr + 'T00:00:00').toLocaleDateString('pt-BR');
}

function formatMonth(monthStr) {
    const [year, month] = monthStr.split('-');
    return `${mesesNomes[parseInt(month) - 1]} ${year}`;
}

// ========================================
// UI UPDATE
// ========================================

function updateUI() {
    updateMonthDisplay();
    updateHealthBanner();
    updateStats();
    renderTransactions();
    renderBudgets();
    renderGoals();
    renderRecurring();
    renderMonths();
    initAnnualView();
    renderCharts();
    renderAnnualView();
    renderMonthProgress();
    updateDataInfo();
    renderCalendar();
}

function updateMonthDisplay() {
    document.getElementById('monthDisplay').textContent = formatMonth(appState.currentMonth);
}

function updateHealthBanner() {
    const health = calculateHealthScore();
    const banner = document.getElementById('healthBanner');
    
    let tip = 'Continue assim! Sua gestão financeira está no caminho certo.';
    if (health.score < 50) tip = 'Considere reduzir gastos não essenciais e aumentar a poupança.';
    else if (health.score < 70) tip = 'Tente aumentar seus investimentos em pelo menos 5%.';
    
    banner.innerHTML = `
        <div class="health-score">
            <div class="health-circle ${health.level}">
                ${health.score}
            </div>
            <div class="health-info">
                <h3>Saúde Financeira</h3>
                <p>${health.label}</p>
            </div>
        </div>
        
        <div class="health-details">
            ${health.factors.map(f => `
                <div class="health-item">
                    <div class="health-item-icon ${f.status}">
                        <i class="fas fa-${f.status === 'success' ? 'check' : f.status === 'warning' ? 'exclamation' : 'times'}"></i>
                    </div>
                    <div class="health-item-text">
                        <span>${f.label}</span>
                        <strong>${f.value}</strong>
                    </div>
                </div>
            `).join('')}
        </div>
        
        <div class="health-tip">
            <i class="fas fa-lightbulb"></i>
            <p><strong>Dica:</strong> ${tip}</p>
        </div>
    `;
}

function updateStats() {
    let stats = {};
    const period = appState.currentPeriod;
    const currentMonthStr = appState.currentMonth;

    // Lógica Inteligente de Período
    if (period === 'anual') {
        // Soma todos os meses do ano atual
        const year = currentMonthStr.split('-')[0];
        const yearMonths = Object.keys(appState.transactions)
            .filter(m => m.startsWith(year));
        
        stats = calculateAggregatedStats(yearMonths);
    } else if (period === 'semanal') {
        // Filtra apenas os últimos 7 dias do mês atual
        stats = calculateWeekStats(); 
    } else {
        // Padrão: Mês atual
        stats = calculateMonthStats(currentMonthStr);
    }

    const averages = calculateAverages();
    const months = Object.keys(appState.transactions).sort();
    const currentIndex = months.indexOf(appState.currentMonth);
    
    let prevStats = { receitas: 0, despesas: 0, saldo: 0, investimentos: 0 };
    if (currentIndex > 0) prevStats = calculateMonthStats(months[currentIndex - 1]);
    
    const saldoTrend = calculateTrend(stats.saldo, prevStats.saldo);
    const receitasTrend = calculateTrend(stats.receitas, prevStats.receitas);
    const despesasTrend = calculateTrend(stats.despesas, prevStats.despesas);
    const investimentosTrend = calculateTrend(stats.investimentos, prevStats.investimentos);
    
    // Formatação de comparação
    const formatComparison = (current, previous, isGoodWhenUp = true) => {
        current = Number(current) || 0;
        previous = Number(previous) || 0;

        // sem base confiável para comparação
        if (Math.abs(previous) < 0.01) {
            if (Math.abs(current) < 0.01) return '';
            return `<div class="stat-trend-detail neutral">Sem base de comparação</div>`;
        }

        const diff = current - previous;
        if (Math.abs(diff) < 0.01) return '';

        const percent = ((diff / Math.abs(previous)) * 100).toFixed(1);
        const isGood = isGoodWhenUp ? diff > 0 : diff < 0;
        const colorClass = isGood ? 'positive' : 'negative';
        const arrow = diff > 0 ? '↑' : '↓';

        return `<div class="stat-trend-detail ${colorClass}">${arrow} ${formatCurrency(Math.abs(diff))} • ${Math.abs(percent)}% vs período anterior</div>`;
    };
    
    // Renderização dos Cards
    document.getElementById('statsGrid').innerHTML = `
        <div class="stat-card saldo">
            <div class="stat-header">
                <div class="stat-icon"><i class="fas fa-wallet"></i></div>
                ${saldoTrend.valid && saldoTrend.direction !== 'neutral' ? `
                    <span class="stat-trend ${saldoTrend.direction}">
                        <i class="fas fa-arrow-${saldoTrend.direction}"></i>
                        ${saldoTrend.value}%
                    </span>` : ''}
            </div>
            <p class="stat-label">Saldo ${period === 'anual' ? 'Anual' : period === 'semanal' ? 'da Semana' : 'Atual'}</p>
            <p class="stat-value">${formatCurrency(stats.saldo)}</p>
            <p class="stat-sub">Receitas - Despesas - Invest.</p>
            ${formatComparison(stats.saldo, prevStats.saldo, true)}
        </div>
        
        <!-- Repita a estrutura similar para Receitas, Despesas e Investimentos usando stats.receitas, stats.despesas, etc. -->
        <!-- Por questões de espaço, inclua aqui os outros cards conforme seu código original, mas usando as variáveis 'stats' acima -->
        
        <div class="stat-card receitas">
            <div class="stat-header">
                <div class="stat-icon"><i class="fas fa-arrow-trend-up"></i></div>
            </div>
            <p class="stat-label">Receitas</p>
            <p class="stat-value">${formatCurrency(stats.receitas)}</p>
        </div>
        
        <div class="stat-card despesas">
            <div class="stat-header">
                <div class="stat-icon"><i class="fas fa-arrow-trend-down"></i></div>
            </div>
            <p class="stat-label">Despesas</p>
            <p class="stat-value">${formatCurrency(stats.despesas)}</p>
        </div>
        
        <div class="stat-card investimentos">
            <div class="stat-header">
                <div class="stat-icon"><i class="fas fa-chart-line"></i></div>
            </div>
            <p class="stat-label">Investimentos</p>
            <p class="stat-value">${formatCurrency(stats.investimentos)}</p>
        </div>
        
        <!-- Poupança e Média podem permanecer fixos ou calcular com base no novo stats -->
        <div class="stat-card poupanca">
            <div class="stat-header">
                <div class="stat-icon"><i class="fas fa-piggy-bank"></i></div>
            </div>
            <p class="stat-label">Taxa de Poupança</p>
            <p class="stat-value">${stats.poupanca.toFixed(1)}%</p>
        </div>
        
        <div class="stat-card media">
            <div class="stat-header">
                <div class="stat-icon"><i class="fas fa-calculator"></i></div>
            </div>
            <p class="stat-label">Média Mensal</p>
            <p class="stat-value">${formatCurrency(averages.saldo)}</p>
        </div>
    `;
}

// --- FUNÇÕES AUXILIARES QUE VOCÊ PRECISA ADICIONAR ---

// Função para somar estatísticas de vários meses (para o Anual)
function calculateAggregatedStats(monthsArray) {
let totals = { receitas: 0, despesas: 0, investimentos: 0, saldo: 0, poupanca: 0 };

monthsArray.forEach(month => {
const mStats = calculateMonthStats(month);
totals.receitas += mStats.receitas;
totals.despesas += mStats.despesas;
totals.investimentos += mStats.investimentos;
totals.saldo += mStats.saldo;
});

totals.poupanca = totals.receitas > 0 ? (totals.saldo / totals.receitas) * 100 : 0;
return totals;
}

// Função para calcular estatísticas da última semana
function calculateWeekStats() {
const today = new Date();
const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);

// Filtra transações do mês atual que estão dentro da semana
const currentMonthTx = getCurrentTransactions();
const weekTx = currentMonthTx.filter(t => {
const txDate = new Date(t.data + 'T00:00:00');
return txDate >= weekAgo && txDate <= today;
});

const receitas = weekTx.filter(t => t.tipo === 'receita').reduce((s, t) => s + t.valor, 0);
const despesas = weekTx.filter(t => t.tipo === 'despesa').reduce((s, t) => s + t.valor, 0);
const investimentos = weekTx.filter(t => t.tipo === 'investimento').reduce((s, t) => s + t.valor, 0);
const saldo = receitas - despesas - investimentos;
const poupanca = receitas > 0 ? (saldo / receitas) * 100 : 0;

return { receitas, despesas, investimentos, saldo, poupanca };
}

// ========================================
// ORÇAMENTO
// ========================================

function renderBudgets() {
    const container = document.getElementById('budgetSection');
    const catTotals = calculateCategoryTotals(appState.currentMonth);
    
    const categories = ['Moradia', 'Alimentação', 'Transporte', 'Lazer', 'Outros'];
    
    container.innerHTML = categories.map(cat => {
        const config = categoriasConfig[cat];
        const limit = appState.budgets[cat] || 0;
        const spent = catTotals[cat] || 0;
        const percent = limit > 0 ? (spent / limit) * 100 : 0;
        
        let status = 'safe';
        let statusText = '✅ Dentro do limite';
        if (percent > 100) {
            status = 'danger';
            statusText = '❌ Estourado!';
        } else if (percent > 80) {
            status = 'warning';
            statusText = '⚠️ Atenção';
        }
        
        const iconClass = cat.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
        
        return `
            <div class="budget-item ${status === 'warning' ? 'alert' : status === 'danger' ? 'exceeded' : ''}">
                <div class="budget-header">
                    <div class="budget-category">
                        <div class="budget-icon tx-icon ${iconClass}">
                            <i class="fas ${config.icone}"></i>
                        </div>
                        <div class="budget-info">
                            <h4>${cat}</h4>
                            <p>Limite: ${formatCurrency(limit)}/mês</p>
                        </div>
                    </div>
                    <div class="budget-values">
                        <span class="spent">${formatCurrency(spent)}</span>
                        <span class="limit">/ ${formatCurrency(limit)}</span>
                    </div>
                </div>
                <div class="budget-bar">
                    <div class="budget-bar-fill ${status}" style="width: ${Math.min(percent, 100)}%"></div>
                </div>
                <div class="budget-footer">
                    <span class="budget-percent ${status}">${percent.toFixed(0)}% utilizado</span>
                    <span class="budget-status ${status}">${statusText}</span>
                </div>
            </div>
        `;
    }).join('');
}

function openBudgetModal() {
    const body = document.getElementById('budgetFormBody');
    const categories = ['Moradia', 'Alimentação', 'Transporte', 'Lazer', 'Outros'];
    
    body.innerHTML = categories.map(cat => `
        <div class="form-group">
            <label class="form-label">${cat}</label>
            <input type="number" class="form-input" id="budget_${cat}" value="${appState.budgets[cat] || 0}" step="0.01" min="0">
        </div>
    `).join('');
    
    document.getElementById('budgetModal').classList.add('active');
}

function saveBudgets() {
    const categories = ['Moradia', 'Alimentação', 'Transporte', 'Lazer', 'Outros'];
    categories.forEach(cat => {
        const input = document.getElementById(`budget_${cat}`);
        appState.budgets[cat] = parseFloat(input.value) || 0;
    });
    saveData();
    renderBudgets();
    updateHealthBanner();
    closeModal('budgetModal');
    showToast('Orçamentos atualizados!', 'success');
}

// ========================================
// METAS
// ========================================

function renderGoals() {
    const container = document.getElementById('goalsGrid');
    
    if (appState.goals.length === 0) {
        container.innerHTML = `
            <div class="empty-state" style="grid-column: 1/-1;">
                <i class="fas fa-piggy-bank"></i>
                <p>Nenhuma meta cadastrada. Clique em "Nova Meta" para começar.</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = appState.goals.map(goal => {
        const percent = (goal.current / goal.target) * 100;
        const remaining = goal.target - goal.current;
        const completed = goal.current >= goal.target;
        
        return `
            <div class="goal-card ${completed ? 'completed' : ''}">
                <button class="goal-delete" onclick="deleteGoal(${goal.id})">
                    <i class="fas fa-times"></i>
                </button>
                <div class="goal-icon viagem" style="font-size: 1.5rem; display: flex; align-items: center; justify-content: center; width: 48px; height: 48px; border-radius: 10px; background: linear-gradient(135deg, var(--info), var(--purple));">
                    ${goal.icon}
                </div>
                <h4 class="goal-name">${goal.nome}</h4>
                <p class="goal-deadline">${goal.deadline ? 'Prazo: ' + formatDate(goal.deadline) : 'Sem prazo definido'}</p>
                <div class="goal-progress">
                    <div class="goal-progress-bar">
                        <div class="goal-progress-fill" style="width: ${Math.min(percent, 100)}%"></div>
                    </div>
                </div>
                <div class="goal-values">
                    <span class="current">${formatCurrency(goal.current)}</span>
                    <span class="target">de ${formatCurrency(goal.target)}</span>
                </div>
                ${!completed ? `
                <div class="goal-actions">
                    <button class="btn btn-primary btn-sm" onclick="openDepositModal(${goal.id})">
                        <i class="fas fa-plus"></i> Depositar
                    </button>
                </div>
                ` : `
                <div class="goal-actions">
                    <span style="color: var(--success); font-weight: 600;">🎉 Meta alcançada!</span>
                </div>
                `}
            </div>
        `;
    }).join('');
}

function openGoalModal(id = null) {
    const form = document.getElementById('goalForm');
    form.reset();
    document.getElementById('goalId').value = '';
    document.getElementById('goalModalTitle').innerHTML = '<i class="fas fa-piggy-bank"></i> Nova Meta';
    
    if (id) {
        const goal = appState.goals.find(g => g.id === id);
        if (goal) {
            document.getElementById('goalId').value = goal.id;
            document.getElementById('goalNome').value = goal.nome;
            document.getElementById('goalTarget').value = goal.target;
            document.getElementById('goalCurrent').value = goal.current;
            document.getElementById('goalDeadline').value = goal.deadline || '';
            document.getElementById('goalIcon').value = goal.icon;
            document.getElementById('goalModalTitle').innerHTML = '<i class="fas fa-edit"></i> Editar Meta';
        }
    }
    
    document.getElementById('goalModal').classList.add('active');
}

function saveGoal(event) {
    event.preventDefault();
    
    const id = document.getElementById('goalId').value;
    const goal = {
        id: id ? parseInt(id) : Date.now(),
        nome: document.getElementById('goalNome').value.trim(),
        target: parseFloat(document.getElementById('goalTarget').value),
        current: parseFloat(document.getElementById('goalCurrent').value) || 0,
        deadline: document.getElementById('goalDeadline').value || null,
        icon: document.getElementById('goalIcon').value
    };
    
    if (id) {
        const idx = appState.transactions[appState.currentMonth].findIndex(t => t.id === id);
        if (idx !== -1) appState.goals[idx] = goal;
    } else {
        appState.goals.push(goal);
    }
    
    saveData();
    renderGoals();
    closeModal('goalModal');
    showToast(id ? 'Meta atualizada!' : 'Meta criada!', 'success');
}

function deleteGoal(id) {
    if (confirm('Excluir esta meta?')) {
        appState.goals = appState.goals.filter(g => g.id !== id);
        saveData();
        renderGoals();
        showToast('Meta excluída!', 'success');
    }
}

function openDepositModal(goalId) {
    const goal = appState.goals.find(g => g.id === goalId);
    if (!goal) return;
    
    document.getElementById('depositGoalId').value = goalId;
    document.getElementById('depositGoalName').value = goal.nome;
    document.getElementById('depositValue').value = '';
    document.getElementById('depositModal').classList.add('active');
}

function makeDeposit(event) {
    event.preventDefault();

    const goalId = parseInt(document.getElementById('depositGoalId').value);
    const value = parseFloat(document.getElementById('depositValue').value) || 0;
    const goal = appState.goals.find(g => g.id === goalId);

    if (!goal) {
        showToast('Meta não encontrada!', 'error');
        return;
    }

    if (value <= 0) {
        showToast('Informe um valor válido para depósito!', 'warning');
        return;
    }

    goal.current += value;

    saveData();
    renderGoals();
    updateUI();

    showToast(`Depositado ${formatCurrency(value)} em "${goal.nome}"!`, 'success');
    closeModal('depositModal');
}

// ========================================
// RECORRENTES
// ========================================

function renderRecurring() {
    const container = document.getElementById('recurringList');
    const summary = document.getElementById('recurringSummary');
    
    if (appState.recurring.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-sync-alt"></i>
                <p>Nenhuma despesa recorrente cadastrada.</p>
            </div>
        `;
        summary.innerHTML = '';
        return;
    }
    
    container.innerHTML = appState.recurring.map(r => {
        const config = categoriasConfig[r.categoria] || categoriasConfig['Outros'];
        const iconClass = r.categoria.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
        
        return `
            <div class="recurring-item ${r.active ? '' : 'disabled'}">
                <div class="recurring-left">
                    <div class="recurring-icon tx-icon ${iconClass}">
                        <i class="fas ${config.icone}"></i>
                    </div>
                    <div class="recurring-info">
                        <h4>${r.descricao}</h4>
                        <p>Dia ${r.dia} • ${r.categoria}</p>
                    </div>
                </div>
                <div class="recurring-right">
                    <span class="recurring-amount">${formatCurrency(r.valor)}</span>
                    <div class="recurring-toggle ${r.active ? 'active' : ''}" onclick="toggleRecurring(${r.id})"></div>
                    <button class="tx-action-btn delete" onclick="deleteRecurring(${r.id})" style="opacity: 1;">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `;
    }).join('');
    
    const activeTotal = appState.recurring.filter(r => r.active).reduce((s, r) => s + r.valor, 0);
    const activeCount = appState.recurring.filter(r => r.active).length;
    
    summary.innerHTML = `
        <div class="recurring-summary-item">
            <span>Recorrências Ativas</span>
            <strong>${activeCount}</strong>
        </div>
        <div class="recurring-summary-item">
            <span>Total Mensal</span>
            <strong style="color: var(--danger);">${formatCurrency(activeTotal)}</strong>
        </div>
        <div class="recurring-summary-item">
            <button class="btn btn-success btn-sm" onclick="applyRecurring()">
                <i class="fas fa-check"></i> Aplicar ao Mês
            </button>
        </div>
    `;
}

function openRecurringModal() {
    document.getElementById('recurringForm').reset();
    document.getElementById('recurringId').value = '';
    document.getElementById('recurringModalTitle').innerHTML = '<i class="fas fa-sync-alt"></i> Nova Despesa Recorrente';
    document.getElementById('recurringModal').classList.add('active');
}

function saveRecurring(event) {
    event.preventDefault();
    
    const id = document.getElementById('recurringId').value;
    const recurring = {
        id: id ? parseInt(id) : Date.now(),
        descricao: document.getElementById('recurringDescricao').value.trim(),
        valor: parseFloat(document.getElementById('recurringValor').value),
        dia: parseInt(document.getElementById('recurringDia').value),
        categoria: document.getElementById('recurringCategoria').value,
        active: true
    };
    
    if (id) {
        const idx = appState.transactions[appState.currentMonth].findIndex(t => t.id === id);
        if (idx !== -1) appState.recurring[idx] = recurring;
    } else {
        appState.recurring.push(recurring);
    }
    
    saveData();
    renderRecurring();
    closeModal('recurringModal');
    showToast(id ? 'Recorrência atualizada!' : 'Recorrência criada!', 'success');
}

function toggleRecurring(id) {
    const r = appState.recurring.find(r => r.id === id);
    if (r) {
        r.active = !r.active;
        saveData();
        renderRecurring();
    }
}

function deleteRecurring(id) {
    if (confirm('Excluir esta recorrência?')) {
        appState.recurring = appState.recurring.filter(r => r.id !== id);
        saveData();
        renderRecurring();
        showToast('Recorrência excluída!', 'success');
    }
}

function applyRecurring() {
    const active = appState.recurring.filter(r => r.active);
    if (active.length === 0) {
        showToast('Nenhuma recorrência ativa!', 'warning');
        return;
    }
    
    const [year, month] = appState.currentMonth.split('-');
    
    active.forEach(r => {
        const day = String(r.dia).padStart(2, '0');
        const data = `${year}-${month}-${day}`;
        
        // Verificar se já existe
        const exists = getCurrentTransactions().some(t => 
            t.descricao === r.descricao && 
            t.categoria === r.categoria && 
            t.data === data
        );
        
        if (!exists) {
            const tx = {
                id: appState.nextId++,
                descricao: r.descricao,
                valor: r.valor,
                data: data,
                categoria: r.categoria,
                tipo: 'despesa'
            };
            
            if (!appState.transactions[appState.currentMonth]) {
                appState.transactions[appState.currentMonth] = [];
            }
            appState.transactions[appState.currentMonth].push(tx);
        }
    });
    
    saveData();
    updateUI();
    showToast(`${active.length} despesa(s) recorrente(s) aplicada(s)!`, 'success');
}

// ========================================
// TRANSAÇÕES
// ========================================

function renderTransactions() {
    const container = document.getElementById('transactionsList');
    const filterTipo = document.getElementById('filterTipo').value;
    const filterCategoria = document.getElementById('filterCategoria').value;
    const filterOrdem = document.getElementById('filterOrdem').value;
    const filterSearch = document.getElementById('filterSearch').value.toLowerCase().trim();
    const isCompactMode = localStorage.getItem('compactMode') === 'true';
    
    let txs = [...getCurrentTransactions()];
    
    // Filter by type
    if (filterTipo !== 'todos') txs = txs.filter(t => t.tipo === filterTipo);
    // Filter by category
    if (filterCategoria !== 'todos') txs = txs.filter(t => t.categoria === filterCategoria);
    // Filter by search (description, category, or note)
    if (filterSearch) {
        txs = txs.filter(t => 
            t.descricao.toLowerCase().includes(filterSearch) ||
            t.categoria.toLowerCase().includes(filterSearch) ||
            (t.nota && t.nota.toLowerCase().includes(filterSearch))
        );
    }
    
    // Sort
    switch (filterOrdem) {
        case 'data-desc': txs.sort((a, b) => new Date(b.data) - new Date(a.data)); break;
        case 'data-asc': txs.sort((a, b) => new Date(a.data) - new Date(b.data)); break;
        case 'valor-desc': txs.sort((a, b) => b.valor - a.valor); break;
        case 'valor-asc': txs.sort((a, b) => a.valor - b.valor); break;
    }
    
    if (txs.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-inbox"></i>
                <p>Nenhuma transação encontrada</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = txs.map(t => {
        const config = categoriasConfig[t.categoria] || categoriasConfig['Outros'];
        const iconClass = t.tipo === 'receita' ? 'receita' : t.categoria.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
        const compactClass = isCompactMode ? 'compact' : '';
        
        // Note indicator
        const noteIndicator = t.nota ? `
            <span class="tx-note-indicator" title="${t.nota.replace(/"/g, '&quot;')}">
                <i class="fas fa-sticky-note"></i>
                <span class="tx-note-tooltip">${t.nota}</span>
            </span>
        ` : '';
        
        return `
            <div class="tx-item-wrapper">
                <div class="tx-swipe-actions">
                    <div class="tx-swipe-action edit" onclick="editTransaction(${t.id})">
                        <i class="fas fa-pen"></i> Editar
                    </div>
                    <div class="tx-swipe-action delete" onclick="if(confirm('Excluir?'))deleteTransaction(${t.id})">
                        <i class="fas fa-trash"></i> Excluir
                    </div>
                </div>
                <div class="tx-item tx-item-swipe ${compactClass}" data-id="${t.id}">
                    <div class="tx-left">
                        <div class="tx-icon ${iconClass}">
                            <i class="fas ${config.icone}"></i>
                        </div>
                        <div class="tx-details">
                            <div class="tx-desc">${t.descricao}${noteIndicator}</div>
                            <div class="tx-meta">
                                <span class="tx-badge ${iconClass}">${t.categoria}</span>
                                <span class="tx-date">${formatDate(t.data)}</span>
                            </div>
                        </div>
                    </div>
                    <div class="tx-right">
                        <div class="tx-amount ${t.tipo}">
                            ${t.tipo === 'receita' ? '+' : '-'} ${formatCurrency(t.valor)}
                        </div>
                        <div class="tx-actions">
                            <button class="tx-action-btn edit" onclick="editTransaction(${t.id})">
                                <i class="fas fa-pen"></i>
                            </button>
                            <button class="tx-action-btn delete" onclick="deleteTransaction(${t.id})">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// Debounced version for filter changes (performance optimization)
const renderTransactionsDebounced = debounce(renderTransactions, 150);

// Debounced version for search filter
const filterTransactionsDebounced = debounce(renderTransactions, 200);

// ========================================
// CALENDÁRIO
// ========================================



function renderCalendar() {
    const container = document.getElementById('calendarGrid');
    const monthDisplay = document.getElementById('calendarMonthDisplay');
    
    if (!container) return;

    const [year, month] = appState.currentMonth.split('-').map(Number);
    const monthName = mesesNomes[month - 1];
    monthDisplay.textContent = `${monthName} ${year}`;

    // Dias da semana
    const daysOfWeek = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
    
    // Primeiro dia do mês e total de dias
    const firstDay = new Date(year, month - 1, 1).getDay(); // 0 = Dom, 6 = Sáb
    const daysInMonth = new Date(year, month, 0).getDate();
    
    // Transações do mês agrupadas por dia
    const monthTx = appState.transactions[appState.currentMonth] || [];
    const txByDay = {};
    
    monthTx.forEach(tx => {
        const day = parseInt(tx.data.split('-')[2]);
        if (!txByDay[day]) txByDay[day] = [];
        txByDay[day].push(tx);
    });

    // Construção do Grid
    let html = daysOfWeek.map(d => `<div class="calendar-day-header">${d}</div>`).join('');
    
    // Células vazias antes do dia 1
    for (let i = 0; i < firstDay; i++) {
        html += `<div class="calendar-day other-month"></div>`;
    }

    // Dias do mês
    const today = new Date();
    const isCurrentMonthView = (today.getFullYear() === year && today.getMonth() === month - 1);

    for (let day = 1; day <= daysInMonth; day++) {
        const isToday = isCurrentMonthView && today.getDate() === day;
        const dayTx = txByDay[day] || [];
        
        // Cálculo do saldo do dia
        let dayBalance = 0;
        dayTx.forEach(tx => {
            if (tx.tipo === 'receita') dayBalance += tx.valor;
            else dayBalance -= tx.valor;
        });

        // Limita a exibição a 3 transações para não estourar o layout
        const visibleTx = dayTx.slice(0, 3);
        const hasMore = dayTx.length > 3;
        
        html += `
            <div class="calendar-day ${isToday ? 'today' : ''}" onclick="openDayTransactions('${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}')">
                <div class="calendar-day-number">${day}</div>
                <div class="calendar-tx-list">
                    ${visibleTx.map(tx => `
                        <div class="calendar-tx-item ${tx.tipo}" title="${tx.descricao}">
                            ${tx.descricao.length > 10 ? tx.descricao.substring(0, 10) + '...' : tx.descricao}
                        </div>
                    `).join('')}
                    ${hasMore ? `<div class="calendar-tx-item" style="color: var(--text-muted)">+${dayTx.length - 3} mais</div>` : ''}
                </div>
                ${dayTx.length > 0 ? `
                    <div class="calendar-day-total ${dayBalance >= 0 ? 'text-success' : 'text-danger'}">
                        ${dayBalance >= 0 ? '+' : ''}${formatCurrency(dayBalance)}
                    </div>
                ` : ''}
            </div>
        `;
    }

    container.innerHTML = html;
}

// Função auxiliar para abrir o modal com data preenchida
function openModalWithDate(dateStr) {
    openModal(); // Abre o modal limpo
    document.getElementById('txData').value = dateStr; // Preenche a data
}

function openDayTransactions(dateStr) {
const allTx = appState.transactions[appState.currentMonth] || [];
const dayTx = allTx.filter(tx => tx.data === dateStr);

const modal = document.getElementById('dayTransactionsModal');
const title = document.getElementById('dayTransactionsTitle');
const content = document.getElementById('dayTransactionsContent');
const addBtn = document.getElementById('dayTransactionsAddBtn');

title.innerHTML = `<i class="fas fa-calendar-day"></i> Transações de ${formatDate(dateStr)}`;

const totalDia = dayTx.reduce((acc, tx) => {
    if (tx.tipo === 'receita') return acc + Number(tx.valor || 0);
    return acc - Number(tx.valor || 0);
}, 0);

if (dayTx.length === 0) {
    content.innerHTML = `
        <div class="day-empty-state">
            <i class="fas fa-calendar-xmark"></i>
            <p>Nenhuma transação registrada neste dia.</p>
        </div>
    `;
} else {
    content.innerHTML = `
        <div class="day-transactions-summary">
            <div>
                <span>Total de lançamentos</span>
                <strong>${dayTx.length} transação${dayTx.length > 1 ? 'ões' : ''}</strong>
            </div>
            <div style="text-align:right;">
                <span>Saldo do dia</span>
                <strong class="${totalDia >= 0 ? 'text-success' : 'text-danger'}">
                    ${totalDia >= 0 ? '+' : '-'} ${formatCurrency(Math.abs(totalDia))}
                </strong>
            </div>
        </div>

        <div class="day-transactions-list">
            ${dayTx.map(tx => {
                const tipoClasse = tx.tipo;
                const icone = tx.tipo === 'receita'
                    ? 'fa-arrow-trend-up'
                    : tx.tipo === 'investimento'
                        ? 'fa-piggy-bank'
                        : 'fa-arrow-trend-down';

                const categoriaClasse = tx.tipo === 'receita'
                    ? 'receita'
                    : (tx.categoria || 'Outros')
                        .toLowerCase()
                        .normalize('NFD')
                        .replace(/[\u0300-\u036f]/g, '');

                return `
                    <div class="day-transaction-card">
                        <div class="day-transaction-left">
                            <div class="day-transaction-icon ${tipoClasse}">
                                <i class="fas ${icone}"></i>
                            </div>

                            <div class="day-transaction-content">
                                <div class="day-transaction-title">
                                    ${tx.descricao}
                                    ${tx.nota ? `<i class="fas fa-note-sticky day-transaction-note" title="${tx.nota.replace(/"/g, '&quot;')}"></i>` : ''}
                                </div>

                                <div class="day-transaction-meta">
                                    <span class="day-chip category ${categoriaClasse}">
                                        ${tx.categoria}
                                    </span>
                                    <span class="day-chip date">
                                        <i class="fas fa-calendar"></i>
                                        ${formatDate(tx.data)}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div class="day-transaction-right">
                            <div class="day-transaction-amount ${tipoClasse}">
                                ${tx.tipo === 'receita' ? '+' : '-'} ${formatCurrency(tx.valor)}
                            </div>

                            <div class="day-transaction-actions">
                                <button class="tx-action-btn edit" title="Editar"
                                    onclick="editTransaction(${tx.id}); closeModal('dayTransactionsModal')">
                                    <i class="fas fa-pen"></i>
                                </button>

                                <button class="tx-action-btn delete" title="Excluir"
                                    onclick="if(confirm('Excluir esta transação?')) { deleteTransaction(${tx.id}); openDayTransactions('${dateStr}'); }">
                                    <i class="fas fa-trash"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                `;
            }).join('')}
        </div>
    `;
}

addBtn.onclick = function () {
closeModal('dayTransactionsModal');
openModal();
document.getElementById('txData').value = dateStr;
};

modal.classList.add('active');
}

// Navegação específica do calendário (se precisar navegar meses aqui sem afetar o global, ou use o global)
// --- SUBSTITUA AS FUNÇÕES DE NAVEGAÇÃO DO CALENDÁRIO ---

function prevMonthCalendar() {
let [year, month] = appState.currentMonth.split('-').map(Number);
month--;
if (month < 1) { month = 12; year--; }

const newMonthStr = `${year}-${String(month).padStart(2, '0')}`;

// Cria o mês se ele não existir (para permitir navegação)
if (!appState.transactions[newMonthStr]) {
    appState.transactions[newMonthStr] = [];
}

appState.currentMonth = newMonthStr;
saveData();
updateUI(); // Atualiza tudo, inclusive o calendário
}

function nextMonthCalendar() {
let [year, month] = appState.currentMonth.split('-').map(Number);
month++;
if (month > 12) { month = 1; year++; }

const newMonthStr = `${year}-${String(month).padStart(2, '0')}`;

// Cria o mês se ele não existir
if (!appState.transactions[newMonthStr]) {
    appState.transactions[newMonthStr] = [];
}

appState.currentMonth = newMonthStr;
saveData();
updateUI();
}

// ========================================
// COMPACT MODE
// ========================================

function initCompactMode() {
    const isCompact = localStorage.getItem('compactMode') === 'true';
    const toggle = document.getElementById('compactModeToggle');
    if (toggle) {
        toggle.checked = isCompact;
    }
}

function toggleCompactMode() {
    const toggle = document.getElementById('compactModeToggle');
    const isCompact = toggle.checked;
    localStorage.setItem('compactMode', isCompact);
    renderTransactions();
}

// ========================================
// RECENT DESCRIPTIONS HISTORY
// ========================================

let recentDescriptionsByCategory = {};

function loadRecentDescriptions() {
    const saved = localStorage.getItem('recent_descriptions');
    if (saved) {
        recentDescriptionsByCategory = JSON.parse(saved);
    }
}

function saveRecentDescription(categoria, descricao) {
    if (!categoria || !descricao) return;
    
    if (!recentDescriptionsByCategory[categoria]) {
        recentDescriptionsByCategory[categoria] = [];
    }
    
    // Remove if exists and add to beginning
    recentDescriptionsByCategory[categoria] = recentDescriptionsByCategory[categoria]
        .filter(d => d.toLowerCase() !== descricao.toLowerCase());
    recentDescriptionsByCategory[categoria].unshift(descricao);
    
    // Keep only last 5
    recentDescriptionsByCategory[categoria] = recentDescriptionsByCategory[categoria].slice(0, 5);
    
    localStorage.setItem('recent_descriptions', JSON.stringify(recentDescriptionsByCategory));
}

function getRecentDescriptions(categoria) {
    return recentDescriptionsByCategory[categoria] || [];
}

function updateRecentDescriptions() {
    const categoria = document.getElementById('txCategoria').value;
    const datalist = document.getElementById('recentDescriptions');
    const descriptions = getRecentDescriptions(categoria);
    
    datalist.innerHTML = descriptions.map(d => `<option value="${d}">`).join('');
}

// ========================================
// MODAL TRANSAÇÃO
// ========================================

function openModal(id = null) {
    const form = document.getElementById('transactionForm');
    form.reset();
    document.getElementById('txData').valueAsDate = new Date();
    document.getElementById('txNota').value = '';
    
    if (id) {
        const tx = getCurrentTransactions().find(t => t.id === id);
        if (tx) {
            document.getElementById('txId').value = tx.id;
            document.getElementById('txDescricao').value = tx.descricao;
            document.getElementById('txValor').value = tx.valor;
            document.getElementById('txData').value = tx.data;
            document.getElementById('txCategoria').value = tx.categoria;
            document.getElementById('txNota').value = tx.nota || '';
            setTxTipo(tx.tipo);
            document.getElementById('txModalTitle').innerHTML = '<i class="fas fa-pen-to-square"></i> Editar Transação';
        }
    } else {
        document.getElementById('txId').value = '';
        setTxTipo('receita');
        document.getElementById('txModalTitle').innerHTML = '<i class="fas fa-plus-circle"></i> Nova Transação';
    }
    
    // Update recent descriptions datalist
    updateRecentDescriptions();
    
    document.getElementById('transactionModal').classList.add('active');
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
}

function setTxTipo(tipo) {
    document.getElementById('txTipo').value = tipo;
    document.querySelectorAll('.tipo-btn').forEach(b => b.classList.remove('active'));
    document.querySelector(`.tipo-btn[data-tipo="${tipo}"]`).classList.add('active');
    
    const catGroup = document.getElementById('categoriaGroup');
    const catSelect = document.getElementById('txCategoria');
    
    if (tipo === 'receita') {
        catGroup.style.display = 'none';
        catSelect.value = 'Receita';
    } else if (tipo === 'investimento') {
        catGroup.style.display = 'none';
        catSelect.value = 'Investimentos';
    } else {
        catGroup.style.display = 'block';
        if (catSelect.value === 'Receita' || catSelect.value === 'Investimentos') catSelect.value = '';
    }
    
    // Update recent descriptions based on category
    updateRecentDescriptions();
}

function saveTransaction(event) {
    event.preventDefault();
    
    const tipo = document.getElementById('txTipo').value;
    let categoria = document.getElementById('txCategoria').value;
    
    if (tipo === 'receita') {
        categoria = 'Receita';
    } else if (tipo === 'investimento') {
        categoria = 'Investimentos';
    } else if (!categoria) {
        categoria = 'Outros';
    }
    
    const id = document.getElementById('txId').value;
    const descricao = document.getElementById('txDescricao').value.trim();
    const nota = document.getElementById('txNota').value.trim();
    
    const tx = {
        id: id ? parseInt(id) : appState.nextId++,
        descricao: descricao,
        valor: parseFloat(document.getElementById('txValor').value),
        data: document.getElementById('txData').value,
        categoria: categoria,
        tipo: tipo,
        nota: nota || null
    };
    
    if (!appState.transactions[appState.currentMonth]) {
        appState.transactions[appState.currentMonth] = [];
    }
    
    if (id) {
        const idx = appState.transactions[appState.currentMonth].findIndex(t => t.id === parseInt(id));
        if (idx !== -1) appState.transactions[appState.currentMonth][idx] = tx;
    } else {
        appState.transactions[appState.currentMonth].push(tx);
    }
    
    saveRecentDescription(categoria, descricao);
    saveData();
    updateUI();
    closeModal('transactionModal');
    showToast(id ? 'Transação atualizada!' : 'Transação adicionada!', 'success');
}

function editTransaction(id) {
    openModal(id);
}

function deleteTransaction(id) {
    if (confirm('Excluir esta transação?')) {
        appState.transactions[appState.currentMonth] =
            getCurrentTransactions().filter(t => t.id !== id);

        saveData();
        updateUI();
        showToast('Transação excluída!', 'success');
    }
}

// ========================================
// MESES
// ========================================

function renderMonths() {
    const container = document.getElementById('monthsGrid');
    const months = Object.keys(appState.transactions).sort();
    
    let html = months.map(m => {
        const stats = calculateMonthStats(m);
        const isActive = m === appState.currentMonth;
        const saldoClass = stats.saldo >= 0 ? 'positive' : 'negative';
        
        return `
            <div class="month-card ${isActive ? 'active' : ''}" onclick="selectMonth('${m}')">
                <button class="month-card-delete" onclick="deleteMonth('${m}', event)">
                    <i class="fas fa-times"></i>
                </button>
                <div class="month-card-name">${formatMonth(m)}</div>
                <div class="month-card-saldo ${saldoClass}">${formatCurrency(stats.saldo)}</div>
            </div>
        `;
    }).join('');
    
    html += `
        <div class="month-card month-card-add" onclick="addMonth()">
            <i class="fas fa-plus"></i>
            <span>Novo Mês</span>
        </div>
    `;
    
    container.innerHTML = html;
}

async function selectMonth(month) {
    appState.currentMonth = month;
    saveData();

    try {
        await loadBudgetsForCurrentMonth();
    } catch (error) {
        console.error('Erro ao carregar orçamentos do mês:', error);
    }

    updateUI();
}

async function prevMonth() {
    const months = Object.keys(appState.transactions).sort();
    const idx = months.indexOf(appState.currentMonth);

    if (idx > 0) {
        await selectMonth(months[idx - 1]);
    }
}

async function nextMonth() {
    const months = Object.keys(appState.transactions).sort();
    const idx = months.indexOf(appState.currentMonth);

    if (idx < months.length - 1) {
        await selectMonth(months[idx + 1]);
    }
}

function addMonth() {
    const months = Object.keys(appState.transactions).sort();
    let newMonth;
    
    if (months.length === 0) {
        const now = new Date();
        newMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    } else {
        const last = months[months.length - 1];
        const [y, m] = last.split('-').map(Number);
        const newDate = m === 12 ? new Date(y + 1, 0) : new Date(y, m);
        newMonth = `${newDate.getFullYear()}-${String(newDate.getMonth() + 1).padStart(2, '0')}`;
    }
    
    appState.transactions[newMonth] = [];
    appState.currentMonth = newMonth;
    saveData();
    updateUI();
    showToast(`Mês ${formatMonth(newMonth)} adicionado!`, 'success');
}

function deleteMonth(month, event) {
    event.stopPropagation();
    if (Object.keys(appState.transactions).length <= 1) {
        showToast('Não é possível excluir o único mês!', 'error');
        return;
    }
    if (confirm(`Excluir o mês ${formatMonth(month)}?`)) {
        delete appState.transactions[month];
        if (appState.currentMonth === month) {
            appState.currentMonth = Object.keys(appState.transactions).sort()[0];
        }
        saveData();
        updateUI();
        showToast('Mês excluído!', 'success');
    }
}

// ========================================
// PROGRESSO DO MÊS
// ========================================

const PROGRESS_STORAGE_KEY = 'gf_progress_settings_v1';

function getDefaultProgressSettings() {
    const today = new Date();
    const endOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0);
    return {
        mode: 'mensal',
        targetDate: formatDateForInput(endOfMonth)
    };
}

function loadProgressSettings() {
    try {
        const saved = JSON.parse(localStorage.getItem(PROGRESS_STORAGE_KEY) || 'null');
        return { ...getDefaultProgressSettings(), ...(saved || {}) };
    } catch {
        return getDefaultProgressSettings();
    }
}

function saveProgressSettings(settings) {
    localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(settings));
}

function formatDateForInput(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
}

function normalizeDate(date) {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate(), 12, 0, 0);
}

function diffDays(start, end) {
    const ms = 1000 * 60 * 60 * 24;
    return Math.round((normalizeDate(end) - normalizeDate(start)) / ms);
}

function getStartOfWeek(date) {
    const d = new Date(date);
    const day = d.getDay();
    const diff = day === 0 ? -6 : 1 - day;
    d.setDate(d.getDate() + diff);
    return normalizeDate(d);
}

function getEndOfWeek(date) {
    const start = getStartOfWeek(date);
    const end = new Date(start);
    end.setDate(start.getDate() + 6);
    return normalizeDate(end);
}

function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
}

function getProgressPhrase(percentage, mode, isFinished) {
    if (isFinished) return 'O prazo selecionado já foi concluído.';
    if (percentage < 20) return mode === 'personalizado' ? 'Ainda há bastante tempo até a data escolhida.' : 'Estamos no começo do período.';
    if (percentage < 45) return 'O tempo está avançando de forma equilibrada.';
    if (percentage < 70) return 'Já passamos da metade do período.';
    if (percentage < 90) return 'Entramos na reta final.';
    return 'O prazo está muito próximo.';
}

function getProgressData() {
    const settings = loadProgressSettings();
    const today = normalizeDate(new Date());

    let modeLabel = 'Mensal';
    let startDate;
    let endDate;

    if (settings.mode === 'semanal') {
        modeLabel = 'Semanal';
        startDate = getStartOfWeek(today);
        endDate = getEndOfWeek(today);
    } else if (settings.mode === 'personalizado') {
        modeLabel = 'Personalizado';
        startDate = today;
        endDate = settings.targetDate ? normalizeDate(new Date(settings.targetDate)) : today;
    } else {
        modeLabel = 'Mensal';
        startDate = new Date(today.getFullYear(), today.getMonth(), 1, 12, 0, 0);
        endDate = new Date(today.getFullYear(), today.getMonth() + 1, 0, 12, 0, 0);
    }

    const totalDays = Math.max(1, diffDays(startDate, endDate) + 1);
    let passedDays = diffDays(startDate, today) + 1;
    let remainingDays = diffDays(today, endDate);

    if (settings.mode === 'personalizado') {
        passedDays = 1;
        remainingDays = diffDays(today, endDate);
    }

    const isFinished = remainingDays <= 0 && normalizeDate(today) >= normalizeDate(endDate);

    let percentage;
    if (settings.mode === 'personalizado') {
        const totalToTarget = Math.max(1, diffDays(today, endDate) + 1);
        const elapsed = isFinished ? totalToTarget : 0;
        percentage = isFinished ? 100 : clamp(((1 / totalToTarget) * 100), 0, 100);
    } else {
        percentage = clamp((passedDays / totalDays) * 100, 0, 100);
    }

    if (settings.mode === 'personalizado' && !isFinished) {
        percentage = clamp((1 / totalDays) * 100, 0, 100);
    }

    const percentageRemaining = clamp(100 - percentage, 0, 100);

    return {
        mode: settings.mode,
        modeLabel,
        today,
        startDate,
        endDate,
        totalDays,
        passedDays: clamp(passedDays, 0, totalDays),
        remainingDays: Math.max(0, remainingDays),
        percentage,
        percentageRemaining,
        isFinished,
        phrase: getProgressPhrase(percentage, settings.mode, isFinished)
    };
}

function setProgressMode(mode) {
    const settings = loadProgressSettings();
    settings.mode = mode;

    if (mode === 'mensal') {
        const today = new Date();
        settings.targetDate = formatDateForInput(new Date(today.getFullYear(), today.getMonth() + 1, 0));
    }

    if (mode === 'semanal') {
        settings.targetDate = formatDateForInput(getEndOfWeek(new Date()));
    }

    saveProgressSettings(settings);
    renderMonthProgress();
}

function applyCustomProgressDate() {
    const input = document.getElementById('progressTargetDate');
    if (!input || !input.value) {
        showToast('Escolha uma data válida.', 'warning');
        return;
    }

    const settings = loadProgressSettings();
    settings.mode = 'personalizado';
    settings.targetDate = input.value;
    saveProgressSettings(settings);
    renderMonthProgress();
    showToast('Data personalizada salva com sucesso!', 'success');
}

function syncProgressControls() {
    const settings = loadProgressSettings();

    document.querySelectorAll('.progress-mode-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.progressMode === settings.mode);
    });

    const customBox = document.getElementById('customProgressControls');
    if (customBox) {
        customBox.classList.toggle('show', settings.mode === 'personalizado');
    }

    const input = document.getElementById('progressTargetDate');
    if (input && settings.targetDate) {
        input.value = settings.targetDate;
    }
}

function renderHourglass(percentage) {
    const topSand = clamp(100 - percentage, 0, 100);
    const bottomSand = clamp(percentage, 0, 100);

    return `
        <div class="hourglass-wrap">
            <div class="hourglass" aria-hidden="true">
                <div class="hourglass-frame">
                    <div class="hourglass-top">
                        <div class="hourglass-top-sand" style="height:${topSand}%;"></div>
                    </div>
                    <div class="hourglass-neck"></div>
                    <div class="hourglass-stream"></div>
                    <div class="hourglass-bottom">
                        <div class="hourglass-bottom-sand" style="height:${bottomSand}%;"></div>
                    </div>
                    <div class="hourglass-glow"></div>
                </div>
            </div>
        </div>
    `;
}

function renderMonthProgress() {
    syncProgressControls();

    const container = document.getElementById('monthProgressContent');
    if (!container) return;

    const data = getProgressData();
    const todayFormatted = data.today.toLocaleDateString('pt-BR');
    const startFormatted = data.startDate.toLocaleDateString('pt-BR');
    const endFormatted = data.endDate.toLocaleDateString('pt-BR');

    container.innerHTML = `
        <div class="month-progress-hero">
            ${renderHourglass(data.percentage)}

            <div>
                <div class="month-progress-highlight">
                    <div class="month-progress-percentage">${Math.round(data.percentage)}%</div>
                    <div class="month-progress-label">${data.mode === 'personalizado' ? 'do caminho até a data-alvo' : `do período ${data.modeLabel.toLowerCase()} concluído`}</div>

                    <div class="month-progress-substats">
                        <span class="month-progress-pill">Restante: ${Math.round(data.percentageRemaining)}%</span>
                        <span class="month-progress-pill">Modo: ${data.modeLabel}</span>
                        <span class="month-progress-pill">Fim: ${endFormatted}</span>
                    </div>
                </div>
            </div>
        </div>

        

        <div class="month-progress-bar-wrap">
            <div class="month-progress-bar" aria-label="Barra de progresso do período">
                <div class="month-progress-bar-fill" id="monthProgressBarFill"></div>
            </div>
        </div>

        <div class="month-progress-phrase">
            ${data.phrase}
        </div>

        <div class="month-progress-grid">
            <div class="month-progress-stat">
                <span class="month-progress-stat-label">Data de hoje</span>
                <span class="month-progress-stat-value">${todayFormatted}</span>
            </div>

            <div class="month-progress-stat">
                <span class="month-progress-stat-label">Data inicial</span>
                <span class="month-progress-stat-value">${startFormatted}</span>
            </div>

            <div class="month-progress-stat">
                <span class="month-progress-stat-label">Data final</span>
                <span class="month-progress-stat-value">${endFormatted}</span>
            </div>

            <div class="month-progress-stat">
                <span class="month-progress-stat-label">Dias passados</span>
                <span class="month-progress-stat-value">${data.passedDays}</span>
            </div>

            <div class="month-progress-stat">
                <span class="month-progress-stat-label">Dias restantes</span>
                <span class="month-progress-stat-value">${data.remainingDays}</span>
            </div>

            <div class="month-progress-stat">
                <span class="month-progress-stat-label">Total de dias</span>
                <span class="month-progress-stat-value">${data.totalDays}</span>
            </div>

            
            
        </div>
        
    `;

    requestAnimationFrame(() => {
        const bar = document.getElementById('monthProgressBarFill');
        if (bar) {
            bar.style.width = `${data.percentage.toFixed(2)}%`;
        }
    });
}

// ========================================
// TABS
// ========================================

function initTabs() {
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
            btn.classList.add('active');
            document.getElementById(`tab-${btn.dataset.tab}`).classList.add('active');
        });
    });
}

// ========================================
// PERÍODO
// ========================================

function setPeriod(period) {
    appState.currentPeriod = period;

    // 1. Atualiza visual dos botões (ativa o clicado)
    document.querySelectorAll('.period-btn').forEach(b => b.classList.remove('active'));
    document.querySelector(`[data-period="${period}"]`).classList.add('active');

    // 2. Salva a preferência
    saveData();      

    // 3. Atualiza toda a interface para refletir o novo período
    updateUI();      
    renderCharts();  
}

function getPeriodMonths() {
    const allMonths = Object.keys(appState.transactions || {}).sort(); // "YYYY-MM"
    const current = appState.currentMonth;

    if (appState.currentPeriod === 'mensal') {
        return current ? [current] : [];
    }

    if (appState.currentPeriod === 'anual') {
        if (!current) return [];
        const year = current.split('-')[0];
        return allMonths.filter(m => m.startsWith(year + '-'));
    }

    if (appState.currentPeriod === 'semanal') {
        // Semanal: mantém o mês atual como base (o “semanal” pode ser dentro do mês).
        // (Se você quiser semanal “últimos 7 dias”, muda a regra depois.)
        return current ? [current] : [];
    }

    return current ? [current] : [];
}

// ========================================
// GRÁFICOS
// ========================================

function renderCharts() {
    renderDashboardSummary();
    renderMonthlyEvolutionChart();
    renderExpensesDonutChart();
    renderCategoryBarChart();
    renderFinancialHealthCard();
    renderTopCategoriesRanking();
    renderMonthlyInsight();
}

        function getChartGradient(ctx, area, color1, color2) {
    const gradient = ctx.createLinearGradient(0, area.bottom, 0, area.top);
    gradient.addColorStop(0, color1);
    gradient.addColorStop(1, color2);
    return gradient;
}

function renderDashboardSummary() {
    const stats = calculateMonthStats(appState.currentMonth);
    const totalBase = Math.max(stats.receitas, stats.despesas, stats.investimentos, Math.abs(stats.saldo), 1);

    document.getElementById('summaryReceitas').textContent = formatCurrency(stats.receitas);
    document.getElementById('summaryDespesas').textContent = formatCurrency(stats.despesas);
    document.getElementById('summaryInvestimentos').textContent = formatCurrency(stats.investimentos);
    document.getElementById('summarySaldo').textContent = formatCurrency(stats.saldo);

    document.getElementById('summaryReceitasBar').style.width = `${(stats.receitas / totalBase) * 100}%`;
    document.getElementById('summaryDespesasBar').style.width = `${(stats.despesas / totalBase) * 100}%`;
    document.getElementById('summaryInvestimentosBar').style.width = `${(stats.investimentos / totalBase) * 100}%`;
    document.getElementById('summarySaldoBar').style.width = `${(Math.abs(stats.saldo) / totalBase) * 100}%`;

    document.getElementById('summaryReceitasFoot').textContent = 'Entradas registradas no mês atual';
    document.getElementById('summaryDespesasFoot').textContent = 'Saídas acumuladas no mês atual';
    document.getElementById('summaryInvestimentosFoot').textContent = 'Valor destinado a investimentos';
    document.getElementById('summarySaldoFoot').textContent = stats.saldo >= 0 ? 'Resultado positivo até agora' : 'Resultado negativo até agora';
}

function renderMonthlyEvolutionChart() {
    destroyChart('monthlyEvolution');

    const canvas = document.getElementById('monthlyEvolutionChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const txs = [...(appState.transactions[appState.currentMonth] || [])]
        .sort((a, b) => new Date(a.data) - new Date(b.data));

    const grouped = {};
    let runningBalance = 0;

    txs.forEach(tx => {
        const day = new Date(tx.data).getDate();
        if (!grouped[day]) grouped[day] = 0;

        if (tx.tipo === 'receita') grouped[day] += Number(tx.valor);
        if (tx.tipo === 'despesa') grouped[day] -= Number(tx.valor);
        if (tx.tipo === 'investimento') grouped[day] -= Number(tx.valor);
    });

    const days = Object.keys(grouped).map(Number).sort((a, b) => a - b);
    const labels = [];
    const values = [];

    days.forEach(day => {
        runningBalance += grouped[day];
        labels.push(day);
        values.push(runningBalance);
    });

    if (labels.length === 0) {
        labels.push('Sem dados');
        values.push(0);
    }

    charts.monthlyEvolution = new Chart(ctx, {
        type: 'line',
        data: {
            labels,
            datasets: [{
                label: 'Saldo acumulado',
                data: values,
                tension: 0.38,
                fill: true,
                borderWidth: 3,
                pointRadius: 4,
                pointHoverRadius: 6,
                borderColor: '#60a5fa',
                backgroundColor: (context) => {
                    const chart = context.chart;
                    const { ctx, chartArea } = chart;
                    if (!chartArea) return 'rgba(96, 165, 250, 0.15)';
                    return getChartGradient(ctx, chartArea, 'rgba(96, 165, 250, 0.02)', 'rgba(96, 165, 250, 0.25)');
                }
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            animation: {
                duration: 900,
                easing: 'easeOutQuart'
            },
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: 'rgba(15, 23, 42, 0.92)',
                    callbacks: {
                        label: ctx => ` ${formatCurrency(ctx.raw)}`
                    }
                }
            },
            scales: {
                y: {
                    grid: { color: 'rgba(148, 163, 184, 0.1)' },
                    ticks: {
                        color: '#94a3b8',
                        callback: value => formatCurrency(value)
                    }
                },
                x: {
                    grid: { display: false },
                    ticks: { color: '#94a3b8' }
                }
            }
        }
    });
}

function renderExpensesDonutChart() {
    destroyChart('expensesDonut');

    const canvas = document.getElementById('expensesDonutChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const totals = calculateCategoryTotals(appState.currentMonth);
    const labels = Object.keys(totals);
    const data = Object.values(totals);

    if (!labels.length) {
        labels.push('Sem despesas');
        data.push(1);
    }

    const colors = labels.map(label => (categoriasConfig[label] || categoriasConfig['Outros']).cor || '#6366f1');

    charts.expensesDonut = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels,
            datasets: [{
                data,
                backgroundColor: colors,
                borderWidth: 0,
                hoverOffset: 10
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '68%',
            animation: {
                animateRotate: true,
                duration: 900
            },
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 16,
                        usePointStyle: true,
                        color: '#cbd5e1',
                        font: { family: 'Inter', size: 11 }
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(15, 23, 42, 0.92)',
                    callbacks: {
                        label: ctx => ` ${ctx.label}: ${formatCurrency(ctx.raw)}`
                    }
                }
            }
        }
    });
}

function renderCategoryBarChart() {
    destroyChart('categoryBar');

    const canvas = document.getElementById('categoryBarChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const totals = calculateCategoryTotals(appState.currentMonth);

    const entries = Object.entries(totals)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 6);

    const labels = entries.map(([name]) => name);
    const data = entries.map(([, value]) => value);
    const colors = entries.map(([label]) => (categoriasConfig[label] || categoriasConfig['Outros']).cor || '#6366f1');

    if (!labels.length) {
        labels.push('Sem dados');
        data.push(0);
        colors.push('#475569');
    }

    charts.categoryBar = new Chart(ctx, {
        type: 'bar',
        data: {
            labels,
            datasets: [{
                label: 'Gasto',
                data,
                borderRadius: 10,
                backgroundColor: colors
            }]
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: false,
            animation: {
                duration: 900,
                easing: 'easeOutQuart'
            },
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: 'rgba(15, 23, 42, 0.92)',
                    callbacks: {
                        label: ctx => ` ${formatCurrency(ctx.raw)}`
                    }
                }
            },
            scales: {
                x: {
                    grid: { color: 'rgba(148, 163, 184, 0.1)' },
                    ticks: {
                        color: '#94a3b8',
                        callback: value => formatCurrency(value)
                    }
                },
                y: {
                    grid: { display: false },
                    ticks: { color: '#cbd5e1' }
                }
            }
        }
    });
}

function renderFinancialHealthCard() {
    const stats = calculateMonthStats(appState.currentMonth);
    const receitas = Number(stats.receitas || 0);
    const despesas = Number(stats.despesas || 0);

    const health = receitas > 0 ? ((receitas - despesas) / receitas) * 100 : 0;
    const clamped = Math.max(0, Math.min(100, health));

    let label = 'Crítico';
    if (clamped > 40) label = 'Excelente';
    else if (clamped >= 20) label = 'Bom';
    else if (clamped >= 10) label = 'Atenção';

    document.getElementById('financialHealthValue').textContent = `${Math.round(clamped)}%`;
    document.getElementById('financialHealthLabel').textContent = label;
    document.getElementById('financialHealthBar').style.width = `${clamped}%`;

    const trendBox = document.getElementById('financialTrendBox');
    if (stats.saldo > 0) {
        trendBox.textContent = `Tendência: ↑ Positiva • Saldo atual ${formatCurrency(stats.saldo)}`;
    } else if (stats.saldo < 0) {
        trendBox.textContent = `Tendência: ↓ Negativa • Saldo atual ${formatCurrency(stats.saldo)}`;
    } else {
        trendBox.textContent = `Tendência: → Neutra • Saldo atual ${formatCurrency(stats.saldo)}`;
    }
}

function renderTopCategoriesRanking() {
    const container = document.getElementById('topCategoriesRanking');
    if (!container) return;

    const totals = calculateCategoryTotals(appState.currentMonth);
    const entries = Object.entries(totals)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 3);

    if (!entries.length) {
        container.innerHTML = `<div class="empty-state">Nenhuma despesa por categoria encontrada neste mês.</div>`;
        return;
    }

    container.innerHTML = entries.map(([name, value], index) => `
        <div class="top-category-item">
            <div class="top-category-left">
                <div class="top-category-rank">${index + 1}</div>
                <div class="top-category-name">${name}</div>
            </div>
            <div class="top-category-value">${formatCurrency(value)}</div>
        </div>
    `).join('');
}

function renderMonthlyInsight() {
    const box = document.getElementById('monthlyInsightBox');
    if (!box) return;

    const currentStats = calculateMonthStats(appState.currentMonth);
    const totals = calculateCategoryTotals(appState.currentMonth);
    const topEntry = Object.entries(totals).sort((a, b) => b[1] - a[1])[0];

    const months = Object.keys(appState.transactions).sort();
    const currentIndex = months.indexOf(appState.currentMonth);
    const previousMonth = currentIndex > 0 ? months[currentIndex - 1] : null;

    let insight = 'Continue registrando suas movimentações para gerar insights mais precisos.';

    if (topEntry) {
        insight = `Seu maior foco de gasto no mês está em ${topEntry[0]}, somando ${formatCurrency(topEntry[1])}.`;
    }

    if (previousMonth) {
        const prevStats = calculateMonthStats(previousMonth);
        const diff = currentStats.saldo - prevStats.saldo;

        if (diff > 0) {
            insight = `Você melhorou seu saldo em ${formatCurrency(diff)} em relação ao mês anterior.`;
        } else if (diff < 0) {
            insight = `Seu saldo caiu ${formatCurrency(Math.abs(diff))} em relação ao mês anterior. Vale revisar os maiores gastos do período.`;
        }
    }

    if (currentStats.receitas > 0 && currentStats.despesas > currentStats.receitas * 0.8) {
        insight = `Atenção: suas despesas já consumiram mais de 80% das receitas do mês.`;
    }

    box.textContent = insight;
}

function destroyChart(id) {
    if (charts[id]) { charts[id].destroy(); charts[id] = null; }
}

// ========================================
// BACKUP E RESTAURAÇÃO
// ========================================

function exportBackup() {
    const backup = {
        version: '3.0',
        exportDate: new Date().toISOString(),
        appName: 'Gestão Financeira Completa',
        owner: 'Eduardo Esser',
        data: appState
    };
    
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `backup_financeiro_completo_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Backup realizado com sucesso!', 'success');
}

function importBackup(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const backup = JSON.parse(e.target.result);
            if (!backup.data) throw new Error('Arquivo inválido');
            
            if (confirm(`Restaurar backup de ${backup.exportDate ? new Date(backup.exportDate).toLocaleString('pt-BR') : 'data desconhecida'}?`)) {
                appState = backup.data;
                saveData();
                initTheme();
                updateUI();
                showToast('Backup restaurado com sucesso!', 'success');
            }
        } catch (error) {
            showToast('Erro: arquivo de backup inválido', 'error');
        }
    };
    reader.readAsText(file);
    event.target.value = '';
}

// ========================================
// EXPORT XLSX
// ========================================

function exportToXLSX() {
    const wb = XLSX.utils.book_new();
    const months = Object.keys(appState.transactions).sort();
    
    // Dashboard
    const dashboard = [
        ['GESTÃO FINANCEIRA COMPLETA'],
        ['Eduardo Esser'],
        [''],
        ['INDICADORES MENSAIS'],
        ['Mês', 'Receitas', 'Despesas', 'Investimentos', 'Saldo', 'Poupança %'],
        ...months.map(m => {
            const s = calculateMonthStats(m);
            return [formatMonth(m), s.receitas, s.despesas, s.investimentos, s.saldo, s.poupanca.toFixed(2)];
        })
    ];
    XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(dashboard), 'Dashboard');
    
    // Metas
    const goalsData = [
        ['METAS E COFRINHOS'],
        ['Nome', 'Valor Atual', 'Meta', 'Progresso %', 'Prazo'],
        ...appState.goals.map(g => [g.nome, g.current, g.target, ((g.current / g.target) * 100).toFixed(1), g.deadline || 'Sem prazo'])
    ];
    XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(goalsData), 'Metas');
    
    // Orçamentos
    const budgetData = [
        ['ORÇAMENTOS'],
        ['Categoria', 'Limite', 'Gasto Atual', 'Status'],
        ...Object.entries(appState.budgets).map(([cat, limit]) => {
            const totals = calculateCategoryTotals(appState.currentMonth);
            const spent = totals[cat] || 0;
            const status = spent > limit ? 'Estourado' : spent > limit * 0.8 ? 'Atenção' : 'OK';
            return [cat, limit, spent, status];
        })
    ];
    XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(budgetData), 'Orçamentos');
    
    // Transações por mês
    months.forEach(m => {
        const txs = appState.transactions[m] || [];
        const txData = [
            [formatMonth(m)],
            ['Data', 'Descrição', 'Categoria', 'Tipo', 'Valor'],
            ...txs.map(t => [t.data, t.descricao, t.categoria, t.tipo, t.valor])
        ];
        XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(txData), formatMonth(m).replace(' ', '_').substring(0, 12));
    });
    
    XLSX.writeFile(wb, `gestao_financeira_completa_${new Date().toISOString().split('T')[0]}.xlsx`);
    showToast('Planilha exportada!', 'success');
}

// ========================================
// REPORT MODAL
// ========================================

function openReportModal() {
    showToast('Relatório disponível via exportação XLSX', 'success');
}

// ========================================
// TOAST
// ========================================

function showToast(message, type = 'success') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    const icon = type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle';
    toast.innerHTML = `<i class="fas ${icon}"></i><span class="toast-message">${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => { toast.style.animation = 'toastIn 0.3s ease reverse'; setTimeout(() => toast.remove(), 300); }, 3000);
}

// ========================================
// RESUMO ANUAL
// ========================================

function initAnnualView() {
    // Populate year selector - apenas anos que têm meses cadastrados
    const allMonths = Object.keys(appState.transactions);
    const years = [...new Set(allMonths.map(m => m.split('-')[0]))];
    const select = document.getElementById('annualYearSelect');
    
    if (!select) return; // Elemento ainda não existe
    
    // Se não há meses cadastrados, não mostrar nenhum ano
    if (years.length === 0) {
        select.innerHTML = '<option value="">Nenhum mês cadastrado</option>';
        return;
    }
    
    // Determinar qual ano deve ser selecionado:
    // 1. O ano do mês atual selecionado (appState.currentMonth)
    // 2. Se não existir, o primeiro ano disponível
    const currentSelectedYear = appState.currentMonth ? appState.currentMonth.split('-')[0] : null;
    const yearToSelect = years.includes(currentSelectedYear) ? currentSelectedYear : years.sort()[0];
    
    // Ordenar anos e criar options
    const sortedYears = years.sort((a, b) => b - a); // Ordem decrescente (mais recente primeiro)
    select.innerHTML = sortedYears.map(y => 
        `<option value="${y}" ${y === yearToSelect ? 'selected' : ''}>${y}</option>`
    ).join('');
}

function renderAnnualView() {
    const yearSelect = document.getElementById('annualYearSelect');
    const year = yearSelect?.value;
    
    // Se não há ano selecionado (sem meses cadastrados), mostrar mensagem
    if (!year) {
        const totalsGrid = document.getElementById('annualTotalsGrid');
        const monthsGrid = document.getElementById('annualMonthsGrid');
        if (totalsGrid) {
            totalsGrid.innerHTML = `
                <div class="empty-state" style="grid-column: span 4;">
                    <i class="fas fa-calendar-plus"></i>
                    <p>Cadastre meses na aba "Meses" para visualizar o resumo anual</p>
                </div>
            `;
        }
        if (monthsGrid) {
            monthsGrid.innerHTML = '';
        }
        return;
    }
    
    const totalsGrid = document.getElementById('annualTotalsGrid');
    const monthsGrid = document.getElementById('annualMonthsGrid');
    
    if (!totalsGrid || !monthsGrid) return; // Elementos ainda não existem
    const months = Object.keys(appState.transactions)
        .filter(m => m.startsWith(year))
        .sort();
    
    // Calculate annual totals
    let totalReceitas = 0, totalDespesas = 0, totalInvestimentos = 0;
    
    months.forEach(m => {
        const stats = calculateMonthStats(m);
        totalReceitas += stats.receitas;
        totalDespesas += stats.despesas;
        totalInvestimentos += stats.investimentos;
    });
    
    const totalSaldo = totalReceitas - totalDespesas - totalInvestimentos;
    
    // Render totals cards
    document.getElementById('annualTotalsGrid').innerHTML = `
        <div class="annual-total-card receitas">
            <div class="annual-total-icon"><i class="fas fa-arrow-up"></i></div>
            <div class="annual-total-label">Total Receitas</div>
            <div class="annual-total-value">${formatCurrency(totalReceitas)}</div>
        </div>
        <div class="annual-total-card despesas">
            <div class="annual-total-icon"><i class="fas fa-arrow-down"></i></div>
            <div class="annual-total-label">Total Despesas</div>
            <div class="annual-total-value">${formatCurrency(totalDespesas)}</div>
        </div>
        <div class="annual-total-card investimentos">
            <div class="annual-total-icon"><i class="fas fa-chart-line"></i></div>
            <div class="annual-total-label">Total Investimentos</div>
            <div class="annual-total-value">${formatCurrency(totalInvestimentos)}</div>
        </div>
        <div class="annual-total-card saldo">
            <div class="annual-total-icon"><i class="fas fa-wallet"></i></div>
            <div class="annual-total-label">Saldo Anual</div>
            <div class="annual-total-value ${totalSaldo >= 0 ? 'positive' : 'negative'}">${formatCurrency(totalSaldo)}</div>
        </div>
    `;
    
    // Render month cards
    const maxReceita = Math.max(...months.map(m => calculateMonthStats(m).receitas), 1);
    const maxDespesa = Math.max(...months.map(m => calculateMonthStats(m).despesas), 1);
    const maxInvest = Math.max(...months.map(m => calculateMonthStats(m).investimentos), 1);
    const maxValue = Math.max(maxReceita, maxDespesa, maxInvest, 1);
    
    document.getElementById('annualMonthsGrid').innerHTML = mesesNomes.map((nome, i) => {
        const monthKey = `${year}-${String(i + 1).padStart(2, '0')}`;
        const stats = calculateMonthStats(monthKey);
        const isCurrentMonth = monthKey === appState.currentMonth;
        const hasData = months.includes(monthKey);
        
        // Calculate trend compared to previous month
        let trend = 'neutral';
        let trendIcon = 'fa-minus';
        if (i > 0 && hasData) {
            const prevMonthKey = `${year}-${String(i).padStart(2, '0')}`;
            const prevStats = calculateMonthStats(prevMonthKey);
            if (prevStats.saldo !== 0) {
                if (stats.saldo > prevStats.saldo) {
                    trend = 'up';
                    trendIcon = 'fa-arrow-up';
                } else if (stats.saldo < prevStats.saldo) {
                    trend = 'down';
                    trendIcon = 'fa-arrow-down';
                }
            }
        }
        
        return `
            <div class="annual-month-card ${isCurrentMonth ? 'current' : ''}" onclick="selectMonth('${monthKey}')">
                <div class="annual-month-header">
                    <span class="annual-month-name">${nome.substring(0, 3)}</span>
                    <span class="annual-month-trend ${trend}">
                        <i class="fas ${trendIcon}"></i>
                    </span>
                </div>
                <div class="annual-month-bars">
                    <div class="annual-month-bar">
                        <span class="annual-month-bar-label">Rec</span>
                        <div class="annual-month-bar-track">
                            <div class="annual-month-bar-fill receitas" style="width: ${(stats.receitas / maxValue) * 100}%"></div>
                        </div>
                    </div>
                    <div class="annual-month-bar">
                        <span class="annual-month-bar-label">Desp</span>
                        <div class="annual-month-bar-track">
                            <div class="annual-month-bar-fill despesas" style="width: ${(stats.despesas / maxValue) * 100}%"></div>
                        </div>
                    </div>
                    <div class="annual-month-bar">
                        <span class="annual-month-bar-label">Inv</span>
                        <div class="annual-month-bar-track">
                            <div class="annual-month-bar-fill investimentos" style="width: ${(stats.investimentos / maxValue) * 100}%"></div>
                        </div>
                    </div>
                </div>
                <div class="annual-month-saldo">
                    <span class="annual-month-saldo-label">Saldo</span>
                    <span class="annual-month-saldo-value ${stats.saldo >= 0 ? 'positive' : 'negative'}">
                        ${formatCurrency(stats.saldo)}
                    </span>
                </div>
            </div>
        `;
    }).join('');
    
    // Render charts
    renderAnnualCharts(year, months);
}

function renderAnnualCharts(year, months) {
    // Destroy existing charts
    ['annualComparison', 'annualSaldo', 'annualPie'].forEach(id => {
        if (charts[id]) { charts[id].destroy(); charts[id] = null; }
    });
    
    if (months.length === 0) return;
    
    // Comparison Chart
    const ctx1 = document.getElementById('annualComparisonChart')?.getContext('2d');
    if (ctx1) {
        const labels = months.map(m => mesesNomes[parseInt(m.split('-')[1]) - 1].substring(0, 3));
        const receitas = months.map(m => calculateMonthStats(m).receitas);
        const despesas = months.map(m => calculateMonthStats(m).despesas);
        const investimentos = months.map(m => calculateMonthStats(m).investimentos);
        
        charts.annualComparison = new Chart(ctx1, {
            type: 'bar',
            data: {
                labels,
                datasets: [
                    { label: 'Receitas', data: receitas, backgroundColor: '#10b981', borderRadius: 4 },
                    { label: 'Despesas', data: despesas, backgroundColor: '#ef4444', borderRadius: 4 },
                    { label: 'Investimentos', data: investimentos, backgroundColor: '#06b6d4', borderRadius: 4 }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { position: 'bottom' } },
                scales: {
                    y: { grid: { color: 'rgba(148, 163, 184, 0.1)' }, ticks: { callback: v => 'R$ ' + v.toLocaleString('pt-BR') } },
                    x: { grid: { display: false } }
                }
            }
        });
    }
    
    // Saldo Evolution Chart
    const ctx2 = document.getElementById('annualSaldoChart')?.getContext('2d');
    if (ctx2) {
        const labels = months.map(m => mesesNomes[parseInt(m.split('-')[1]) - 1].substring(0, 3));
        const saldos = months.map(m => calculateMonthStats(m).saldo);
        let cumulativeSaldo = 0;
        const cumulative = months.map(m => {
            cumulativeSaldo += calculateMonthStats(m).saldo;
            return cumulativeSaldo;
        });
        
        charts.annualSaldo = new Chart(ctx2, {
            type: 'line',
            data: {
                labels,
                datasets: [
                    { label: 'Saldo Mensal', data: saldos, borderColor: '#8b5cf6', backgroundColor: 'rgba(139, 92, 246, 0.1)', fill: true, tension: 0.4 },
                    { label: 'Saldo Acumulado', data: cumulative, borderColor: '#3b82f6', borderDash: [5, 5], tension: 0.4, fill: false }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { position: 'bottom' } },
                scales: {
                    y: { grid: { color: 'rgba(148, 163, 184, 0.1)' }, ticks: { callback: v => 'R$ ' + v.toLocaleString('pt-BR') } },
                    x: { grid: { display: false } }
                }
            }
        });
    }
    
    // Annual Pie Chart
    const ctx3 = document.getElementById('annualPieChart')?.getContext('2d');
    if (ctx3) {
        let categoryTotals = {};
        months.forEach(m => {
            const totals = calculateCategoryTotals(m);
            Object.entries(totals).forEach(([cat, val]) => {
                categoryTotals[cat] = (categoryTotals[cat] || 0) + val;
            });
        });
        
        const labels = Object.keys(categoryTotals);
        const data = Object.values(categoryTotals);
        const colors = labels.map(l => (categoriasConfig[l] || categoriasConfig['Outros']).cor);
        
        charts.annualPie = new Chart(ctx3, {
            type: 'doughnut',
            data: {
                labels,
                datasets: [{ data, backgroundColor: colors, borderWidth: 0 }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '60%',
                plugins: { legend: { position: 'bottom' } }
            }
        });
    }
}

// ========================================
// CONFIGURAÇÕES DE EMAIL E ALERTAS
// ========================================

// Email config state
let emailConfig = {
    emailPessoal: 'essereduardo16@gmail.com',
    emailCorporativo: 'vendas2@inoxsul.com',
    diasAlerta: 3,
    alertaVencimento: true,
    alertaMetas: true,
    alertaOrcamento: true,
    emailjsServiceId: '',
    emailjsTemplateId: '',
    emailjsPublicKey: '',
    notificationsEnabled: false
};

function loadEmailConfig() {
    const saved = localStorage.getItem('email_config');
    if (saved) {
        emailConfig = { ...emailConfig, ...JSON.parse(saved) };
        
    }
    
    // Populate form
    document.getElementById('configEmailPessoal').value = emailConfig.emailPessoal;
    document.getElementById('configEmailCorporativo').value = emailConfig.emailCorporativo;
    document.getElementById('configDiasAlerta').value = emailConfig.diasAlerta;
    document.getElementById('configAlertaVencimento').checked = emailConfig.alertaVencimento;
    document.getElementById('configAlertaMetas').checked = emailConfig.alertaMetas;
    document.getElementById('configAlertaOrcamento').checked = emailConfig.alertaOrcamento;
    document.getElementById('emailjsServiceId').value = emailConfig.emailjsServiceId;
    document.getElementById('emailjsTemplateId').value = emailConfig.emailjsTemplateId;
    document.getElementById('emailjsPublicKey').value = emailConfig.emailjsPublicKey;
    
    updateNotificationStatus();
    renderPendingAlerts();
    updateDataInfo();
}

async function saveEmailConfig() {
    try {
        const user = await getCurrentUser();
        if (!user) throw new Error('Usuário não autenticado');

        emailConfig.emailPessoal = document.getElementById('configEmailPessoal').value;
        emailConfig.emailCorporativo = document.getElementById('configEmailCorporativo').value;
        emailConfig.diasAlerta = parseInt(document.getElementById('configDiasAlerta').value);
        emailConfig.alertaVencimento = document.getElementById('configAlertaVencimento').checked;
        emailConfig.alertaMetas = document.getElementById('configAlertaMetas').checked;
        emailConfig.alertaOrcamento = document.getElementById('configAlertaOrcamento').checked;

        const { error } = await supabaseClient
            .from('configuracoes')
            .upsert({
                user_id: user.id,
                email_pessoal: emailConfig.emailPessoal,
                email_corporativo: emailConfig.emailCorporativo,
                dias_alerta: emailConfig.diasAlerta,
                alerta_vencimento: emailConfig.alertaVencimento,
                alerta_metas: emailConfig.alertaMetas,
                alerta_orcamento: emailConfig.alertaOrcamento,
                notificacoes_ativas: emailConfig.notificationsEnabled
            });

        if (error) throw error;

        showToast('Configurações salvas!', 'success');
    } catch (error) {
        console.error(error);
        showToast('Erro ao salvar configurações', 'error');
    }
}

function updateNotificationStatus() {
    const statusEl = document.getElementById('notificationStatus');
    const btnEl = document.getElementById('btnEnableNotifications');
    
    if (!('Notification' in window)) {
        statusEl.className = 'notification-status denied';
        statusEl.innerHTML = '<p><i class="fas fa-times-circle"></i> Seu navegador não suporta notificações</p>';
        btnEl.style.display = 'none';
        return;
    }
    
    if (Notification.permission === 'granted') {
        statusEl.className = 'notification-status granted';
        statusEl.innerHTML = '<p><i class="fas fa-check-circle"></i> Notificações ativadas!</p>';
        btnEl.innerHTML = '<i class="fas fa-bell"></i> Notificações Ativas';
        btnEl.disabled = true;
        btnEl.className = 'btn btn-success';
        emailConfig.notificationsEnabled = true;
    } else if (Notification.permission === 'denied') {
        statusEl.className = 'notification-status denied';
        statusEl.innerHTML = '<p><i class="fas fa-times-circle"></i> Notificações bloqueadas. Habilite nas configurações do navegador.</p>';
        btnEl.style.display = 'none';
    } else {
        statusEl.className = 'notification-status';
        statusEl.innerHTML = '<p><i class="fas fa-bell-slash"></i> Notificações não ativadas</p>';
    }
}

function enableBrowserNotifications() {
    if (!('Notification' in window)) {
        showToast('Navegador não suporta notificações', 'error');
        return;
    }
    
    Notification.requestPermission().then(permission => {
        updateNotificationStatus();
        if (permission === 'granted') {
            showToast('Notificações ativadas!', 'success');
            testBrowserNotification();
        }
    });
}

function testBrowserNotification() {
    if (Notification.permission === 'granted') {
        new Notification('Gestão Financeira 📊', {
            body: 'Notificações funcionando! Você receberá alertas de vencimento.',
            icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">💰</text></svg>'
        });
    } else {
        showToast('Ative as notificações primeiro', 'error');
    }
}

async function testEmailConfig() {
    const serviceId = document.getElementById('emailjsServiceId').value;
    const templateId = document.getElementById('emailjsTemplateId').value;
    const publicKey = document.getElementById('emailjsPublicKey').value;
    const emailPessoal = document.getElementById('configEmailPessoal').value;
    
    if (!serviceId || !templateId || !publicKey) {
        showToast('Preencha todas as credenciais EmailJS', 'error');
        return;
    }
    
    showToast('Enviando email de teste...', 'success');
    
    try {
        // Load EmailJS SDK dynamically
        if (typeof emailjs === 'undefined') {
            await new Promise((resolve, reject) => {
                const script = document.createElement('script');
                script.src = 'https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/email.min.js';
                script.onload = resolve;
                script.onerror = reject;
                document.head.appendChild(script);
            });
        }
        
        // Initialize and send
        emailjs.init(publicKey);
        
        await emailjs.send(serviceId, templateId, {
            to_email: emailPessoal,
            from_name: 'Gestão Financeira',
            message: 'Este é um email de teste do seu aplicativo de Gestão Financeira!',
            subject: 'Teste de Configuração - Gestão Financeira'
        });
        
        showToast('Email de teste enviado com sucesso!', 'success');
    } catch (error) {
        console.error('Email error:', error);
        showToast('Erro ao enviar email. Verifique as credenciais.', 'error');
    }
}

function renderPendingAlerts() {
    const alerts = [];
    const today = new Date();
    const diasAlerta = emailConfig.diasAlerta;
    
    // Check recurring expenses
    appState.recurring.forEach(r => {
        if (!r.active) return;
        
        const dueDate = new Date(today.getFullYear(), today.getMonth(), r.dia);
        const diffDays = Math.ceil((dueDate - today) / (1000 * 60 * 60 * 24));
        
        if (diffDays >= 0 && diffDays <= diasAlerta) {
            alerts.push({
                type: diffDays <= 1 ? 'danger' : 'warning',
                title: `${r.descricao} - ${formatCurrency(r.valor)}`,
                date: diffDays === 0 ? 'Vence hoje!' : diffDays === 1 ? 'Vence amanhã' : `Vence em ${diffDays} dias`
            });
        }
    });
    
    // Check goals
    appState.goals.forEach(g => {
        if (g.deadline) {
            const deadline = new Date(g.deadline);
            const diffDays = Math.ceil((deadline - today) / (1000 * 60 * 60 * 24));
            
            if (diffDays >= 0 && diffDays <= diasAlerta) {
                const progress = ((g.current / g.target) * 100).toFixed(0);
                alerts.push({
                    type: diffDays <= 1 ? 'danger' : 'warning',
                    title: `Meta: ${g.nome} (${progress}%)`,
                    date: diffDays === 0 ? 'Prazo hoje!' : diffDays === 1 ? 'Prazo amanhã' : `Prazo em ${diffDays} dias`
                });
            }
        }
    });
    
    const container = document.getElementById('pendingAlertsList');
    if (!container) return;
    
    if (alerts.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-check-circle"></i>
                <p>Nenhum alerta pendente para os próximos ${diasAlerta} dias</p>
            </div>
        `;
    } else {
        container.innerHTML = alerts.map(a => `
            <div class="alert-item ${a.type}">
                <div class="alert-item-info">
                    <div class="alert-item-title">${a.title}</div>
                    <div class="alert-item-date">${a.date}</div>
                </div>
            </div>
        `).join('');
    }
}

function updateDataInfo() {
    const data = localStorage.getItem('financial_app_complete') || '';
    const emailData = localStorage.getItem('email_config') || '';
    const totalSize = new Blob([data + emailData]).size;
    
    let sizeText;
    if (totalSize < 1024) sizeText = totalSize + ' bytes';
    else if (totalSize < 1024 * 1024) sizeText = (totalSize / 1024).toFixed(1) + ' KB';
    else sizeText = (totalSize / (1024 * 1024)).toFixed(2) + ' MB';
    
    const sizeEl = document.getElementById('dataSizeInfo');
    if (sizeEl) sizeEl.textContent = sizeText;
    
    // Last backup date
    const backup = localStorage.getItem('last_backup_date');
    const backupEl = document.getElementById('lastBackupDate');
    if (backupEl) {
        backupEl.textContent = backup ? new Date(backup).toLocaleString('pt-BR') : 'Nunca';
    }
}

function checkAlertsOnLoad() {
    // Check if we need to show browser notification for pending alerts
    if (Notification.permission === 'granted') {
        const today = new Date();
        const diasAlerta = emailConfig.diasAlerta;
        
        appState.recurring.forEach(r => {
            if (!r.active) return;
            
            const dueDate = new Date(today.getFullYear(), today.getMonth(), r.dia);
            const diffDays = Math.ceil((dueDate - today) / (1000 * 60 * 60 * 24));
            
            if (diffDays >= 0 && diffDays <= diasAlerta) {
                const message = diffDays === 0 
                    ? `${r.descricao} vence hoje! (${formatCurrency(r.valor)})`
                    : diffDays === 1 
                    ? `${r.descricao} vence amanhã! (${formatCurrency(r.valor)})`
                    : `${r.descricao} vence em ${diffDays} dias (${formatCurrency(r.valor)})`;
                
                new Notification('⚠️ Alerta de Vencimento', { body: message });
            }
        });
    }
}

// ========================================
// BOTTOM NAVIGATION
// ========================================

function switchTab(tabName) {
    // Update top tabs
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    const topTab = document.querySelector(`.tab-btn[data-tab="${tabName}"]`);
    if (topTab) topTab.classList.add('active');
    
    // Update bottom tabs
    document.querySelectorAll('.bottom-nav-item').forEach(b => b.classList.remove('active'));
    const bottomTab = document.querySelector(`.bottom-nav-item[data-tab="${tabName}"]`);
    if (bottomTab) bottomTab.classList.add('active');
    
    // Show content
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    const content = document.getElementById(`tab-${tabName}`);
    if (content) content.classList.add('active');
    
    // Refresh annual view if needed
    if (tabName === 'anual') {
        renderAnnualView();
    }
}

// ========================================
// PULL TO REFRESH
// ========================================

let touchStartY = 0;
let isPulling = false;

function initPullToRefresh() {
    const indicator = document.getElementById('pullIndicator');
    
    document.addEventListener('touchstart', (e) => {
        if (window.scrollY === 0) {
            touchStartY = e.touches[0].clientY;
            isPulling = true;
        }
    }, { passive: true });
    
    document.addEventListener('touchmove', (e) => {
        if (!isPulling) return;
        
        const touchY = e.touches[0].clientY;
        const diff = touchY - touchStartY;
        
        if (diff > 60 && window.scrollY === 0) {
            indicator.classList.add('visible');
        }
    }, { passive: true });
    
    document.addEventListener('touchend', () => {
        if (indicator.classList.contains('visible')) {
            indicator.classList.add('refreshing');
            
            // Refresh data
            setTimeout(() => {
                updateUI();
                indicator.classList.remove('visible', 'refreshing');
                showToast('Dados atualizados!', 'success');
            }, 1000);
        }
        
        isPulling = false;
    }, { passive: true });
}

// ========================================
// SWIPE GESTURES FOR TRANSACTIONS
// ========================================

let activeSwipeElement = null;
let swipeStartX = 0;
let currentSwipeOffset = 0;

function initSwipeGestures() {
    const list = document.getElementById('transactionsList');
    if (!list) return;
    
    list.addEventListener('touchstart', (e) => {
        const item = e.target.closest('.tx-item-swipe');
        if (item) {
            activeSwipeElement = item;
            swipeStartX = e.touches[0].clientX;
            currentSwipeOffset = 0;
        }
    }, { passive: true });
    
    list.addEventListener('touchmove', (e) => {
        if (!activeSwipeElement) return;
        
        const touchX = e.touches[0].clientX;
        const diff = touchX - swipeStartX;
        
        // Limit swipe distance
        const maxSwipe = -120;
        currentSwipeOffset = Math.max(maxSwipe, Math.min(0, diff));
        
        activeSwipeElement.style.transform = `translateX(${currentSwipeOffset}px)`;
    }, { passive: true });
    
    list.addEventListener('touchend', () => {
        if (!activeSwipeElement) return;
        
        const txId = activeSwipeElement.dataset.id;
        
        if (currentSwipeOffset < -80) {
            // Swipe left - delete
            activeSwipeElement.style.transform = 'translateX(-100%)';
            setTimeout(() => {
                if (confirm('Excluir esta transação?')) {
                    deleteTransaction(parseInt(txId));
                } else {
                    activeSwipeElement.style.transform = '';
                }
            }, 200);
        } else if (currentSwipeOffset > 80) {
            // Swipe right - edit
            editTransaction(parseInt(txId));
            activeSwipeElement.style.transform = '';
        } else {
            // Snap back
            activeSwipeElement.style.transform = '';
        }
        
        activeSwipeElement = null;
        currentSwipeOffset = 0;
    }, { passive: true });
}

// ========================================
// LONG PRESS / CONTEXT MENU
// ========================================

let longPressTimer = null;
let contextMenu = null;

function initLongPress() {
    const list = document.getElementById('transactionsList');
    if (!list) return;
    
    list.addEventListener('touchstart', (e) => {
        const item = e.target.closest('.tx-item-swipe');
        if (item) {
            longPressTimer = setTimeout(() => {
                showContextMenu(e.touches[0].clientX, e.touches[0].clientY, item.dataset.id);
                // Vibrate feedback
                if (navigator.vibrate) navigator.vibrate(50);
            }, 500);
        }
    }, { passive: true });
    
    list.addEventListener('touchend', () => {
        clearTimeout(longPressTimer);
    }, { passive: true });
    
    list.addEventListener('touchmove', () => {
        clearTimeout(longPressTimer);
    }, { passive: true });
    
    // Close context menu on click outside
    document.addEventListener('click', (e) => {
        if (contextMenu && !contextMenu.contains(e.target)) {
            contextMenu.remove();
            contextMenu = null;
        }
    });
}

function showContextMenu(x, y, txId) {
    if (contextMenu) contextMenu.remove();
    
    const tx = getCurrentTransactions().find(t => t.id === parseInt(txId));
    if (!tx) return;
    
    contextMenu = document.createElement('div');
    contextMenu.className = 'context-menu';
    contextMenu.innerHTML = `
        <button class="context-menu-item" onclick="editTransaction(${txId}); closeContextMenu();">
            <i class="fas fa-pen"></i> Editar
        </button>
        <button class="context-menu-item" onclick="duplicateTransaction(${txId}); closeContextMenu();">
            <i class="fas fa-copy"></i> Duplicar
        </button>
        <button class="context-menu-item danger" onclick="deleteTransaction(${txId}); closeContextMenu();">
            <i class="fas fa-trash"></i> Excluir
        </button>
    `;
    
    // Position menu
    contextMenu.style.left = Math.min(x, window.innerWidth - 200) + 'px';
    contextMenu.style.top = Math.min(y, window.innerHeight - 150) + 'px';
    
    document.body.appendChild(contextMenu);
}

function closeContextMenu() {
    if (contextMenu) {
        contextMenu.remove();
        contextMenu = null;
    }
}

function duplicateTransaction(id) {
    const tx = getCurrentTransactions().find(t => t.id === id);
    if (tx) {
        const newTx = {
            ...tx,
            id: appState.nextId++,
            data: new Date().toISOString().split('T')[0]
        };
        appState.transactions[appState.currentMonth].push(newTx);
        saveData();
        updateUI();
        showToast('Transação duplicada!', 'success');
    }
}

// ========================================
// AI: CATEGORIZAÇÃO AUTOMÁTICA
// ========================================

const categoryKeywords = {
    'Moradia': ['aluguel', 'condomínio', 'condominio', 'iptu', 'água', 'agua', 'luz', 'energia', 'gás', 'gas', 'internet', 'casa', 'apartamento', 'reforma', 'manutenção', 'manutencao'],
    'Alimentação': ['supermercado', 'mercado', 'padaria', 'restaurante', 'lanche', 'café', 'cafe', 'pizza', 'hamburguer', 'ifood', 'rappi', 'uber eats', 'comida', 'almoço', 'almoço', 'jantar', 'açougue', 'acougue', 'hortifruti'],
    'Transporte': ['uber', '99', 'taxi', 'táxi', 'combustível', 'combustivel', 'gasolina', 'etanol', 'diesel', 'estacionamento', 'pedágio', 'pedagio', 'ônibus', 'onibus', 'metro', 'metrô', 'transporte', 'carro', 'moto', 'oficina', 'troca', 'óleo', 'oleo'],
    'Lazer': ['cinema', 'teatro', 'show', 'concerto', 'netflix', 'spotify', 'youtube', 'streaming', 'game', 'jogo', 'ps5', 'xbox', 'nintendo', 'livro', 'revista', 'parque', 'viagem', 'hotel', 'pousada', 'airbnb', 'bar', 'pub', 'balada', 'festa'],
    'Outros': ['farmácia', 'farmacia', 'remédio', 'remedio', 'saúde', 'saude', 'plano', 'dentista', 'médico', 'medico', 'academia', 'gym', 'roupa', 'calçado', 'calcado', 'presente', 'presente', 'pet', 'cachorro', 'gato', 'veterinário', 'veterinario']
};

function suggestCategory(description) {
    const desc = description.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    
    for (const [category, keywords] of Object.entries(categoryKeywords)) {
        for (const keyword of keywords) {
            const normalizedKeyword = keyword.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
            if (desc.includes(normalizedKeyword)) {
                return category;
            }
        }
    }
    
    return null;
}

function applyCategorySuggestion() {
    const descInput = document.getElementById('txDescricao');
    const catSelect = document.getElementById('txCategoria');
    
    if (descInput && catSelect) {
        const suggestion = suggestCategory(descInput.value);
        if (suggestion && !catSelect.value) {
            catSelect.value = suggestion;
            showToast(`Categoria sugerida: ${suggestion}`, 'success');
        }
    }
}

// ========================================
// AI: DETECÇÃO DE DUPLICATAS
// ========================================

function checkDuplicate(description, valor, tipo) {
    const txs = getCurrentTransactions();
    const today = new Date().toISOString().split('T')[0];
    
    return txs.find(t => 
        t.descricao.toLowerCase() === description.toLowerCase() &&
        Math.abs(t.valor - valor) < 0.01 &&
        t.tipo === tipo &&
        t.data === today
    );
}

function showDuplicateWarning(duplicate) {
    const container = document.getElementById('duplicateWarning');
    if (!container) return;
    
    container.innerHTML = `
        <div class="duplicate-warning">
            <i class="fas fa-exclamation-triangle"></i>
            <div class="duplicate-warning-text">
                <strong>Possível duplicata!</strong><br>
                Já existe "${duplicate.descricao}" de ${formatCurrency(duplicate.valor)} hoje.
            </div>
        </div>
    `;
}

// ========================================
// AI: PREVISÃO DE GASTOS
// ========================================

function calculatePrediction() {
    const today = new Date();
    const currentDay = today.getDate();
    const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
    const daysRemaining = daysInMonth - currentDay;
    
    const stats = calculateMonthStats(appState.currentMonth);
    const dailyAverage = stats.despesas / currentDay;
    const predictedExpenses = stats.despesas + (dailyAverage * daysRemaining);
    
    return {
        currentExpenses: stats.despesas,
        predictedExpenses,
        dailyAverage,
        daysRemaining,
        percentMonth: (currentDay / daysInMonth) * 100
    };
}

function renderPredictionCard() {
    const prediction = calculatePrediction();
    const stats = calculateMonthStats(appState.currentMonth);
    
    // Find or create container
    let container = document.getElementById('predictionCard');
    if (!container) return;
    
    const saldoPredicted = stats.receitas - prediction.predictedExpenses - stats.investimentos;
    const isPositive = saldoPredicted >= 0;
    
    container.innerHTML = `
        <div class="prediction-header">
            <i class="fas fa-robot"></i> Previsão IA - Fim do Mês
        </div>
        <div class="prediction-value ${isPositive ? 'positive' : 'negative'}">
            ${formatCurrency(saldoPredicted)}
        </div>
        <p style="font-size: 0.75rem; color: #94a3b8; margin-bottom: 0.5rem;">
            Gasto previsto: ${formatCurrency(prediction.predictedExpenses)}
        </p>
        <div class="prediction-bar">
            <div class="prediction-bar-fill" style="width: ${prediction.percentMonth}%; background: ${isPositive ? '#10b981' : '#ef4444'}"></div>
        </div>
        <div class="prediction-labels">
            <span>Início do mês</span>
            <span>${prediction.daysRemaining} dias restantes</span>
            <span>Fim do mês</span>
        </div>
    `;
}

// ========================================
// AI: ALERTA DE GASTOS ANORMAIS
// ========================================

function checkAbnormalSpending() {
    const alerts = [];
    const months = Object.keys(appState.transactions).sort().slice(-3);
    
    if (months.length < 2) return alerts;
    
    // Calculate averages per category
    const categoryAverages = {};
    months.slice(0, -1).forEach(m => {
        const totals = calculateCategoryTotals(m);
        Object.entries(totals).forEach(([cat, val]) => {
            if (!categoryAverages[cat]) categoryAverages[cat] = [];
            categoryAverages[cat].push(val);
        });
    });
    
    // Calculate average
    Object.keys(categoryAverages).forEach(cat => {
        const avg = categoryAverages[cat].reduce((a, b) => a + b, 0) / categoryAverages[cat].length;
        categoryAverages[cat] = avg;
    });
    
    // Check current month
    const currentTotals = calculateCategoryTotals(appState.currentMonth);
    
    Object.entries(currentTotals).forEach(([cat, val]) => {
        const avg = categoryAverages[cat] || 0;
        if (avg > 0 && val > avg * 1.5) {
            alerts.push({
                category: cat,
                current: val,
                average: avg,
                percent: Math.round((val / avg - 1) * 100)
            });
        }
    });
    
    return alerts;
}

function renderAbnormalAlerts() {
    const alerts = checkAbnormalSpending();
    
    let container = document.getElementById('abnormalAlerts');
    if (!container) return;
    
    if (alerts.length === 0) {
        container.innerHTML = '';
        return;
    }
    
    container.innerHTML = alerts.map(a => `
        <div class="ai-suggestion">
            <div class="ai-suggestion-icon">
                <i class="fas fa-exclamation"></i>
            </div>
            <div class="ai-suggestion-content">
                <div class="ai-suggestion-title">⚠️ Gasto acima da média</div>
                <div class="ai-suggestion-text">
                    <strong>${a.category}</strong>: ${formatCurrency(a.current)} 
                    (${a.percent}% acima da média de ${formatCurrency(a.average)})
                </div>
            </div>
        </div>
    `).join('');
}

// ========================================
// AI: SUGESTÕES DE ECONOMIA
// ========================================

function generateEconomyTips() {
    const tips = [];
    const stats = calculateMonthStats(appState.currentMonth);
    const totals = calculateCategoryTotals(appState.currentMonth);
    
    // Check savings rate
    if (stats.poupanca < 20) {
        tips.push({
            icon: 'fa-piggy-bank',
            title: 'Aumente sua poupança',
            text: `Sua taxa de poupança é de ${stats.poupanca.toFixed(1)}%. O ideal é guardar pelo menos 20% da renda.`
        });
    }
    
    // Check biggest expense
    const sortedCategories = Object.entries(totals).sort((a, b) => b[1] - a[1]);
    if (sortedCategories.length > 0) {
        const [topCat, topVal] = sortedCategories[0];
        const percent = ((topVal / stats.despesas) * 100).toFixed(1);
        tips.push({
            icon: 'fa-chart-pie',
            title: 'Maior gasto: ' + topCat,
            text: `${topCat} representa ${percent}% dos seus gastos (${formatCurrency(topVal)}). Reveja se há como reduzir.`
        });
    }
    
    // Check investment ratio
    if (stats.receitas > 0 && stats.investimentos / stats.receitas < 0.1) {
        tips.push({
            icon: 'fa-chart-line',
            title: 'Invista mais',
            text: 'Você está investindo menos de 10% da renda. Considere aumentar os investimentos para o futuro.'
        });
    }
    
    return tips;
}

function renderEconomyTips() {
    const tips = generateEconomyTips();
    
    let container = document.getElementById('economyTips');
    if (!container || tips.length === 0) {
        if (container) container.innerHTML = '';
        return;
    }
    
    container.innerHTML = tips.map(tip => `
        <div class="ai-suggestion">
            <div class="ai-suggestion-icon">
                <i class="fas ${tip.icon}"></i>
            </div>
            <div class="ai-suggestion-content">
                <div class="ai-suggestion-title">${tip.title}</div>
                <div class="ai-suggestion-text">${tip.text}</div>
            </div>
        </div>
    `).join('');
}

// ========================================
// PWA SERVICE WORKER
// ========================================

function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
        // Create inline service worker
        const swCode = `
            const CACHE_NAME = 'finance-v1';
            const urlsToCache = ['/'];
            
            self.addEventListener('install', event => {
                event.waitUntil(
                    caches.open(CACHE_NAME).then(cache => cache.addAll(urlsToCache))
                );
            });
            
            self.addEventListener('fetch', event => {
                event.respondWith(
                    caches.match(event.request).then(response => {
                        return response || fetch(event.request);
                    })
                );
            });
        `;
        
        const blob = new Blob([swCode], { type: 'application/javascript' });
        const swUrl = URL.createObjectURL(blob);
        
        navigator.serviceWorker.register(swUrl).then(() => {
            console.log('Service Worker registered');
        }).catch(err => {
            console.log('SW registration failed:', err);
        });
    }
}

// ========================================
// INITIALIZE MOBILE FEATURES
// ========================================

function initMobileFeatures() {
    initPullToRefresh();
    initSwipeGestures();
    initLongPress();
    registerServiceWorker();
    
    // Add category suggestion on input
    const descInput = document.getElementById('txDescricao');
    if (descInput) {
        descInput.addEventListener('blur', applyCategorySuggestion);
    }
}

// ========================================
// KEYBOARD SHORTCUTS
// ========================================

document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
        ['transactionModal', 'budgetModal', 'goalModal', 'recurringModal', 'depositModal'].forEach(closeModal);
        closeContextMenu();
    }
    if (e.ctrlKey && e.key === 'n') { e.preventDefault(); openModal(); }
});

// Close modals on overlay click
['transactionModal', 'budgetModal', 'goalModal', 'recurringModal', 'depositModal'].forEach(id => {
    document.getElementById(id).addEventListener('click', e => {
        if (e.target.id === id) closeModal(id);
    });
});