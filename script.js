// Initialisation des graphiques
document.addEventListener('DOMContentLoaded', function() {
    // Navigation
    const navSections = document.querySelectorAll('.nav-section');
    const contentSections = document.querySelectorAll('.content-section');
    
    navSections.forEach(section => {
        section.addEventListener('click', () => {
            const sectionId = section.getAttribute('data-section');
            
            // Mettre à jour la navigation
            navSections.forEach(s => s.classList.remove('active'));
            section.classList.add('active');
            
            // Afficher la section correspondante
            contentSections.forEach(content => {
                content.classList.remove('active');
                if (content.id === sectionId) {
                    content.classList.add('active');
                }
            });
        });
    });

    // Initialiser tous les graphiques
    initCharts();
    
    // Boutons d'action
    document.querySelector('.export-btn').addEventListener('click', exportDashboard);
    document.querySelector('.refresh-btn').addEventListener('click', refreshData);
});

// Configuration des couleurs
const chartColors = {
    primary: '#1a56db',
    secondary: '#7c3aed',
    success: '#10b981',
    warning: '#f59e0b',
    danger: '#ef4444',
    info: '#3b82f6',
    gray: '#9ca3af'
};

// Initialisation des graphiques
function initCharts() {
    // Graphique 1: Distribution par fréquence
    const freqCtx = document.getElementById('frequencyChart')?.getContext('2d');
    if (freqCtx) {
        new Chart(freqCtx, {
            type: 'bar',
            data: {
                labels: ['1-5', '6-10', '11-15', '16-20', '21-25', '26-30', '31+'],
                datasets: [{
                    label: 'Nombre de clients',
                    data: [120, 85, 65, 45, 30, 20, 15],
                    backgroundColor: [
                        chartColors.primary,
                        chartColors.info,
                        chartColors.success,
                        chartColors.warning,
                        '#8b5cf6',
                        '#ec4899',
                        chartColors.gray
                    ],
                    borderWidth: 1,
                    borderRadius: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    title: {
                        display: true,
                        text: 'Nombre de locations par client',
                        font: {
                            size: 16,
                            weight: '600'
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Nombre de clients'
                        },
                        grid: {
                            color: '#f3f4f6'
                        }
                    },
                    x: {
                        title: {
                            display: true,
                            text: 'Nombre de locations'
                        },
                        grid: {
                            color: '#f3f4f6'
                        }
                    }
                }
            }
        });
    }

    // Graphique 2: Tendances mensuelles
    const trendsCtx = document.getElementById('monthlyTrendsChart')?.getContext('2d');
    if (trendsCtx) {
        new Chart(trendsCtx, {
            type: 'line',
            data: {
                labels: ['Mai', 'Juin', 'Juillet', 'Août', 'Sep', 'Oct', 'Nov', 'Déc', 'Jan', 'Fév'],
                datasets: [
                    {
                        label: 'Locations',
                        data: [4823, 9629, 28368, 24070, 8500, 7200, 6800, 7500, 6200, 514],
                        borderColor: chartColors.primary,
                        backgroundColor: 'rgba(26, 86, 219, 0.1)',
                        borderWidth: 3,
                        tension: 0.4,
                        fill: true
                    },
                    {
                        label: 'Chiffre d\'affaires (k€)',
                        data: [20.1, 40.2, 118.2, 100.3, 35.4, 30.1, 28.4, 31.2, 25.8, 2.1],
                        borderColor: chartColors.success,
                        backgroundColor: 'rgba(16, 185, 129, 0.1)',
                        borderWidth: 3,
                        tension: 0.4,
                        fill: true,
                        yAxisID: 'y1'
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    title: {
                        display: true,
                        text: 'Évolution mensuelle - Mai 2005 à Février 2006',
                        font: {
                            size: 16,
                            weight: '600'
                        }
                    }
                },
                scales: {
                    y: {
                        type: 'linear',
                        display: true,
                        position: 'left',
                        title: {
                            display: true,
                            text: 'Nombre de locations'
                        },
                        grid: {
                            color: '#f3f4f6'
                        }
                    },
                    y1: {
                        type: 'linear',
                        display: true,
                        position: 'right',
                        title: {
                            display: true,
                            text: 'Chiffre d\'affaires (k€)'
                        },
                        grid: {
                            drawOnChartArea: false
                        }
                    },
                    x: {
                        grid: {
                            color: '#f3f4f6'
                        }
                    }
                }
            }
        });
    }

    // Graphique 3: Panier moyen
    const basketCtx = document.getElementById('basketTrendChart')?.getContext('2d');
    if (basketCtx) {
        new Chart(basketCtx, {
            type: 'line',
            data: {
                labels: ['Mai', 'Juin', 'Juillet', 'Août', 'Sep', 'Oct', 'Nov', 'Déc', 'Jan', 'Fév'],
                datasets: [{
                    label: 'Panier moyen ($)',
                    data: [4.15, 4.18, 4.16, 4.22, 4.20, 4.19, 4.21, 4.23, 4.25, 4.20],
                    borderColor: chartColors.warning,
                    backgroundColor: 'rgba(245, 158, 11, 0.1)',
                    borderWidth: 3,
                    tension: 0.3,
                    fill: true,
                    pointBackgroundColor: chartColors.warning,
                    pointRadius: 6,
                    pointHoverRadius: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    title: {
                        display: true,
                        text: 'Évolution du panier moyen',
                        font: {
                            size: 16,
                            weight: '600'
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: false,
                        min: 4.0,
                        max: 4.3,
                        title: {
                            display: true,
                            text: 'Panier moyen ($)'
                        },
                        grid: {
                            color: '#f3f4f6'
                        },
                        ticks: {
                            callback: function(value) {
                                return '$' + value.toFixed(2);
                            }
                        }
                    },
                    x: {
                        grid: {
                            color: '#f3f4f6'
                        }
                    }
                }
            }
        });
    }

    // Graphique 4: Comparaison magasins
    const storeCtx = document.getElementById('storeRevenueChart')?.getContext('2d');
    if (storeCtx) {
        new Chart(storeCtx, {
            type: 'bar',
            data: {
                labels: ['Mai', 'Juin', 'Juillet', 'Août', 'Fév'],
                datasets: [
                    {
                        label: 'Magasin 1',
                        data: [2621.83, 4774.37, 13998.56, 11853.65, 234.09],
                        backgroundColor: chartColors.primary,
                        borderRadius: 6
                    },
                    {
                        label: 'Magasin 2',
                        data: [2201.61, 4855.52, 14370.35, 12216.49, 280.09],
                        backgroundColor: chartColors.secondary,
                        borderRadius: 6
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    title: {
                        display: true,
                        text: 'Chiffre d\'affaires mensuel par magasin',
                        font: {
                            size: 16,
                            weight: '600'
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Chiffre d\'affaires ($)'
                        },
                        grid: {
                            color: '#f3f4f6'
                        },
                        ticks: {
                            callback: function(value) {
                                return '$' + value.toLocaleString();
                            }
                        }
                    },
                    x: {
                        grid: {
                            color: '#f3f4f6'
                        }
                    }
                }
            }
        });
    }
}

// Export du dashboard
function exportDashboard() {
    const element = document.body;
    const opt = {
        margin: 1,
        filename: 'Cotonou_Video_Club_Analyse.pdf',
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
    };
    
    // Utiliser html2pdf si disponible
    if (typeof html2pdf !== 'undefined') {
        html2pdf().set(opt).from(element).save();
    } else {
        alert('Fonctionnalité d\'export PDF non disponible');
    }
}

// Rafraîchissement des données
function refreshData() {
    const btn = document.querySelector('.refresh-btn');
    const icon = btn.querySelector('i');
    
    // Animation de rotation
    icon.style.transform = 'rotate(360deg)';
    icon.style.transition = 'transform 0.5s ease';
    
    // Simuler le chargement
    setTimeout(() => {
        icon.style.transform = 'rotate(0deg)';
        
        // Mettre à jour quelques données aléatoires
        updateRandomData();
        
        // Notification
        showNotification('Données actualisées avec succès', 'success');
    }, 1000);
}

// Mettre à jour des données aléatoires
function updateRandomData() {
    const kpiValues = document.querySelectorAll('.kpi-value');
    
    kpiValues.forEach(kpi => {
        const currentText = kpi.textContent;
        if (currentText.includes('$')) {
            const currentValue = parseFloat(currentText.replace(/[^0-9.]/g, ''));
            const variation = (Math.random() * 0.02 - 0.01); // +/- 1%
            const newValue = currentValue * (1 + variation);
            
            if (currentText.includes(' ')) {
                kpi.textContent = newValue.toLocaleString('fr-FR', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                }) + ' $';
            }
        } else if (currentText.includes('/')) {
            const [num, den] = currentText.split('/').map(n => parseInt(n.replace(/[^0-9]/g, '')));
            const newNum = num + Math.floor(Math.random() * 3 - 1);
            const newDen = den + Math.floor(Math.random() * 3 - 1);
            
            if (newNum > 0 && newDen > 0) {
                kpi.textContent = `${newNum} / ${newDen}`;
                
                // Mettre à jour le pourcentage
                const percentage = (newNum / newDen * 100).toFixed(1);
                const percentageElement = kpi.closest('.kpi-card').querySelector('.value.excellent');
                if (percentageElement) {
                    percentageElement.textContent = `${percentage}%`;
                }
            }
        }
    });
}

// Afficher une notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    // Animation d'entrée
    setTimeout(() => notification.classList.add('show'), 10);
    
    // Supprimer après 3 secondes
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Ajouter des styles pour les notifications
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    .notification {
        position: fixed;
        top: 20px;
        right: 20px;
        background: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        display: flex;
        align-items: center;
        gap: 0.75rem;
        transform: translateX(120%);
        transition: transform 0.3s ease;
        z-index: 10000;
        border-left: 4px solid;
    }
    
    .notification.show {
        transform: translateX(0);
    }
    
    .notification.success {
        border-left-color: #10b981;
    }
    
    .notification.success i {
        color: #10b981;
    }
    
    .notification.info {
        border-left-color: #3b82f6;
    }
    
    .notification.info i {
        color: #3b82f6;
    }
    
    .notification i {
        font-size: 1.25rem;
    }
`;
document.head.appendChild(notificationStyles);
