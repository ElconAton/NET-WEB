// =============================================
// NET-WEB — JavaScript
// API 1: Frankfurter
// API 2: fawazahmed0/currency-api
// =============================================

// DARK MODE
const darkModeToggle = document.getElementById('darkModeToggle');
const body = document.body;

if (localStorage.getItem('darkMode') === 'enabled') {
    body.classList.add('dark-mode');
    darkModeToggle.textContent = '☀️';
}

darkModeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    if (body.classList.contains('dark-mode')) {
        localStorage.setItem('darkMode', 'enabled');
        darkModeToggle.textContent = '☀️';
    } else {
        localStorage.setItem('darkMode', 'disabled');
        darkModeToggle.textContent = '🌙';
    }
});


// CURRENCY CONVERTER (FRANKFURTER)
const convertBtn = document.getElementById('convertBtn');
const resultBox = document.getElementById('resultBox');

async function convertCurrency() {
    const amount = parseFloat(document.getElementById('amount').value);
    const fromCurrency = document.getElementById('fromCurrency').value;
    const toCurrency = document.getElementById('toCurrency').value;

    if (isNaN(amount) || amount <= 0) {
        resultBox.innerHTML = `⚠️ Please enter a valid positive amount.`;
        return;
    }

    try {
        const response = await fetch(`https://api.frankfurter.dev/v2/rate/${fromCurrency}/${toCurrency}`);
        if (!response.ok) throw new Error('API failed');
        const data = await response.json();
        const rate = data.rate;
        const convertedAmount = (amount * rate).toFixed(2);
        resultBox.innerHTML = `✅ ${amount} ${fromCurrency} = <strong>${convertedAmount} ${toCurrency}</strong>`;
    } catch (error) {
        resultBox.innerHTML = `❌ Failed to fetch currency rates. Please try again later.`;
        console.error('Currency Error:', error);
    }
}

convertBtn.addEventListener('click', convertCurrency);

// CURRENCY CHARTS — CREATE ALL CHARTS AFTER PAGE FULLY LOADS
let chartUSD, chartJPY, chartEUR, chartOverview;
const weekLabels = ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5', 'Day 6', 'Day 7'];

window.addEventListener('DOMContentLoaded', function () {
    chartUSD = new Chart(document.getElementById('chartUSD'), {
        type: 'line',
        data: {
            labels: weekLabels,
            datasets: [{
                label: 'USD → PHP',
                data: [56.20, 56.35, 56.18, 56.42, 56.30, 56.51, 56.45],
                borderColor: '#4682b4',
                backgroundColor: 'rgba(70, 130, 180, 0.15)',
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            plugins: { legend: { display: true } },
            scales: {
                y: { title: { display: true, text: 'Exchange Rate (PHP per USD)' } }
            }
        }
    });

    chartJPY = new Chart(document.getElementById('chartJPY'), {
        type: 'line',
        data: {
            labels: weekLabels,
            datasets: [{
                label: 'JPY → PHP',
                data: [0.38, 0.39, 0.38, 0.40, 0.39, 0.41, 0.40],
                borderColor: '#2e8b57',
                backgroundColor: 'rgba(46, 139, 87, 0.15)',
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            plugins: { legend: { display: true } },
            scales: {
                y: { title: { display: true, text: 'Exchange Rate (PHP per JPY)' } }
            }
        }
    });

    chartEUR = new Chart(document.getElementById('chartEUR'), {
        type: 'line',
        data: {
            labels: weekLabels,
            datasets: [{
                label: 'EUR → PHP',
                data: [61.50, 61.80, 61.40, 62.10, 61.70, 62.30, 62.00],
                borderColor: '#dc143c',
                backgroundColor: 'rgba(220, 20, 60, 0.15)',
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            plugins: { legend: { display: true } },
            scales: {
                y: { title: { display: true, text: 'Exchange Rate (PHP per EUR)' } }
            }
        }
    });

    loadCurrencyOverview();
});

// SECOND CURRENCY API — fawazahmed0/currency‑api
const currencyOverviewBox = document.getElementById('currencyOverview');

async function loadCurrencyOverview() {
    try {
        const response = await fetch('https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/php.json');
        if (!response.ok) throw new Error('Currency overview failed');
        const data = await response.json();

        if (chartOverview) {
            chartOverview.destroy();
        }

        chartOverview = new Chart(document.getElementById('chartOverview'), {
            type: 'bar',
            data: {
                labels: ['USD', 'JPY', 'EUR'],
                datasets: [{
                    label: 'Current Rate against PHP',
                    data: [data.php.usd, data.php.jpy, data.php.eur],
                    backgroundColor: ['#4682b4', '#2e8b57', '#dc143c']
                }]
            },
            options: {
                responsive: true,
                plugins: { legend: { display: true } },
                scales: {
                    y: { title: { display: true, text: 'Rate' } }
                }
            }
        });

    } catch (error) {
        currencyOverviewBox.innerHTML = `❌ Failed to load extended currency overview.`;
        console.error('Overview Error:', error);
    }
}
