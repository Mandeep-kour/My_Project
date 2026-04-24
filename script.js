// Dashboard Interactivity Script

document.addEventListener('DOMContentLoaded', function() {
    initializeEventListeners();
    initializeCharts();
});

function initializeEventListeners() {
    // Tab switching
    const tabs = document.querySelectorAll('.tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            tabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Navigation items
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            navItems.forEach(i => i.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Period buttons
    const periodBtns = document.querySelectorAll('.period-btn');
    periodBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            periodBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Asset cards hover effect
    const assetCards = document.querySelectorAll('.asset-card');
    assetCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-4px)';
        });
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // Button interactions
    const depositBtn = document.querySelector('.deposit-btn');
    if (depositBtn) {
        depositBtn.addEventListener('click', function() {
            showNotification('Deposit feature coming soon!', 'info');
        });
    }

    const walletBtn = document.querySelector('.wallet-btn');
    if (walletBtn) {
        walletBtn.addEventListener('click', function() {
            showNotification('Connecting wallet...', 'info');
        });
    }

    const addressBtn = document.querySelector('.address-btn');
    if (addressBtn) {
        addressBtn.addEventListener('click', function() {
            showNotification('Enter wallet address feature', 'info');
        });
    }

    const upgradeBtn = document.querySelector('.action-btn.upgrade');
    if (upgradeBtn) {
        upgradeBtn.addEventListener('click', function() {
            showNotification('Upgrade your staking position', 'success');
        });
    }

    const unstakeBtn = document.querySelector('.action-btn.unstake');
    if (unstakeBtn) {
        unstakeBtn.addEventListener('click', function() {
            showNotification('Unstaking initiated...', 'info');
        });
    }

    // Copy button
    const copyBtn = document.querySelector('.copy-btn');
    if (copyBtn) {
        copyBtn.addEventListener('click', function() {
            navigator.clipboard.writeText('AVAX-STAKE-12345');
            showNotification('Address copied to clipboard!', 'success');
        });
    }

    // Search functionality
    const searchBox = document.querySelector('.search-box');
    if (searchBox) {
        searchBox.addEventListener('input', function(e) {
            console.log('Searching for:', e.target.value);
        });
    }
}

function initializeCharts() {
    // Simple chart animation
    const charts = document.querySelectorAll('.chart');
    charts.forEach(chart => {
        const polylines = chart.querySelectorAll('polyline');
        polylines.forEach(line => {
            const length = line.getTotalLength();
            line.style.strokeDasharray = length;
            line.style.strokeDashoffset = length;
            
            setTimeout(() => {
                line.style.transition = 'stroke-dashoffset 1s ease-in-out';
                line.style.strokeDashoffset = 0;
            }, 100);
        });
    });
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    const style = document.createElement('style');
    if (!document.querySelector('style[data-notification-styles]')) {
        style.setAttribute('data-notification-styles', 'true');
        style.textContent = `
            .notification {
                position: fixed;
                top: 20px;
                right: 20px;
                padding: 12px 20px;
                border-radius: 8px;
                font-size: 12px;
                font-weight: 600;
                z-index: 1000;
                animation: slideIn 0.3s ease-in-out;
            }
            
            @keyframes slideIn {
                from {
                    transform: translateX(400px);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            
            @keyframes slideOut {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(400px);
                    opacity: 0;
                }
            }
            
            .notification-info {
                background: linear-gradient(135deg, #5b6ef5 0%, #7c3aed 100%);
                color: white;
            }
            
            .notification-success {
                background: linear-gradient(135deg, #00d4aa 0%, #00a88a 100%);
                color: white;
            }
            
            .notification-error {
                background: linear-gradient(135deg, #ff6b6b 0%, #ee5a52 100%);
                color: white;
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-in-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Real-time data update simulation
function updatePriceData() {
    const statValues = document.querySelectorAll('.stat-value');
    statValues.forEach(value => {
        if (value.textContent.includes('%')) {
            const current = parseFloat(value.textContent);
            const change = (Math.random() - 0.5) * 0.1;
            const updated = (current + change).toFixed(2);
            value.textContent = updated + '%';
        }
    });
}

// Update prices every 5 seconds
setInterval(updatePriceData, 5000);

// Smooth scroll for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Local storage for preferences
const preferences = {
    theme: localStorage.getItem('theme') || 'dark',
    currency: localStorage.getItem('currency') || 'USD',
    
    saveTheme(theme) {
        localStorage.setItem('theme', theme);
        this.theme = theme;
    },
    
    saveCurrency(currency) {
        localStorage.setItem('currency', currency);
        this.currency = currency;
    }
};

console.log('Dashboard initialized successfully!');
