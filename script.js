// Mock Data for Streamlined Home Page
const streamlinedData = {
    // Platform table data replicating screenshot
    platformData: {
        operating: [
            { name: "WEST/MEXICO", revenue: "$190,251,966", change: "$216,310", changeType: "positive", qty: "10,400,521" },
            { name: "CARIBBEAN", revenue: "$116,871,514", change: "$405,591", changeType: "positive", qty: "5,458,974" },
            { name: "EMEA", revenue: "$106,187,297", change: "$1,543,622", changeType: "positive", qty: "2,898,714" },
            { name: "OEM/CM", revenue: "$101,115,679", change: "($631,018)", changeType: "negative", qty: "4,553,308" },
            { name: "CENTRAL", revenue: "$73,873,514", change: "$0", changeType: "neutral", qty: "753,703" }
        ],
        portfolio: [
            { name: "Medical Devices", revenue: "$450,250,000", change: "$2,850,000", changeType: "positive", qty: "18,500,000" },
            { name: "Pharmaceuticals", revenue: "$320,150,000", change: "$0", changeType: "neutral", qty: "12,200,000" },
            { name: "Diagnostics", revenue: "$180,450,000", change: "($450,000)", changeType: "negative", qty: "8,900,000" }
        ],
        rph3: [
            { name: "Surgical Tools", revenue: "$285,000,000", change: "$1,200,000", changeType: "positive", qty: "15,200,000" },
            { name: "Monitoring Equipment", revenue: "$195,500,000", change: "$0", changeType: "neutral", qty: "9,800,000" },
            { name: "Implants", revenue: "$165,750,000", change: "($320,000)", changeType: "negative", qty: "7,500,000" }
        ]
    },
    
    // Regions table data replicating screenshot with new column structure
    regionsData: {
        'super-region': [
            { region: "AMERICAS", revenue: "$190,420,998", change: "$2,150,000", changeType: "positive", qty: "8,420,521" },
            { region: "EMEA", revenue: "$156,058,057", change: "$1,850,000", changeType: "positive", qty: "6,890,714" },
            { region: "ASIA PACIFIC", revenue: "$98,526,764", change: "($480,000)", changeType: "negative", qty: "4,120,080" },
            { region: "MIDDLE EAST", revenue: "$45,803,414", change: "$0", changeType: "neutral", qty: "2,850,470" },
            { region: "AFRICA", revenue: "$25,172,832", change: "($125,000)", changeType: "negative", qty: "1,520,832" }
        ],
        'sop-country': [
            { region: "North America", revenue: "$165,420,998", change: "$1,950,000", changeType: "positive", qty: "7,420,521" },
            { region: "Europe", revenue: "$135,058,057", change: "$1,650,000", changeType: "positive", qty: "5,890,714" },
            { region: "Latin America", revenue: "$88,526,764", change: "($380,000)", changeType: "negative", qty: "3,820,080" },
            { region: "Asia Pacific", revenue: "$65,530,080", change: "$0", changeType: "neutral", qty: "3,150,470" },
            { region: "Middle East", revenue: "$35,803,414", change: "($225,000)", changeType: "negative", qty: "2,020,832" }
        ],
        'country-name': [
            { region: "United States", revenue: "$145,420,998", change: "$1,750,000", changeType: "positive", qty: "6,820,521" },
            { region: "Germany", revenue: "$85,058,057", change: "$850,000", changeType: "positive", qty: "4,290,714" },
            { region: "Canada", revenue: "$65,526,764", change: "($280,000)", changeType: "negative", qty: "3,320,080" },
            { region: "France", revenue: "$55,530,080", change: "$0", changeType: "neutral", qty: "2,650,470" },
            { region: "United Kingdom", revenue: "$42,803,414", change: "($125,000)", changeType: "negative", qty: "2,120,832" }
        ]
    }
};

const mockDataB = {
    exceptions: [
        { type: "Stock Shortage", items: "23 SKUs", impact: "$2.4M Revenue Risk", change: "($450K)", changeType: "negative", priority: "CRITICAL" },
        { type: "Delayed Shipments", items: "89 Orders", impact: "$1.8M Customer Impact", change: "$125K", changeType: "positive", priority: "WARNING" },
        { type: "Quality Issues", items: "5 Incidents", impact: "$450K Potential Loss", change: "($75K)", changeType: "negative", priority: "INFO" },
        { type: "Supplier Issues", items: "12 Vendors", impact: "$890K Supply Risk", change: "$200K", changeType: "positive", priority: "WARNING" },
        { type: "Capacity Constraints", items: "3 Facilities", impact: "$1.2M Production Risk", change: "($300K)", changeType: "negative", priority: "CRITICAL" }
    ]
};

const mockDataC = {
    transactionData: [
        { unit: "SURGICAL", reason: "0208 - Missing Information", value: "$17,395,761" },
        { unit: "ACUTE CARE & MONITORING", reason: "0108 - Incorrect Quantity/Unit of Measure", value: "$14,528,592" },
        { unit: "SURGICAL", reason: "", value: "$12,514,659" },
        { unit: "SURGICAL", reason: "0107 - Returned Product", value: "$10,444,705" },
        { unit: "SURGICAL", reason: "0105 - Product Swap/Exchange/Upgrade", value: "$10,308,711" },
        { unit: "SURGICAL", reason: "0503 - Purchasing Discrepancy", value: "$7,937,034" },
        { unit: "ACUTE CARE & MONITORING", reason: "0102 - Delivery Instructions", value: "$7,513,861" }
    ],
    regions: [
        { name: "North America", value: "$189,450,000", change: "$15.2M", changeType: "positive", percentage: "49.9%" },
        { name: "Europe", value: "$125,680,000", change: "$6.2M", changeType: "positive", percentage: "33.1%" },
        { name: "Asia Pacific", value: "$64,470,000", change: "($1.2M)", changeType: "negative", percentage: "17.0%" }
    ]
};

// Current active view
let currentView = 'optionA';
let currentTableData = 'regions'; // For Option A table switching

// DOM Elements
const optionButtons = document.querySelectorAll('.option-btn');
const dashboardLayouts = document.querySelectorAll('.dashboard-layout');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeStreamlinedPage();
    updateRefreshTimestamp();
});

// Update refresh timestamp
function updateRefreshTimestamp() {
    const now = new Date();
    const formattedDate = now.toLocaleDateString('en-US', { 
        month: 'numeric', 
        day: 'numeric', 
        year: 'numeric' 
    });
    
    const refreshDates = document.querySelectorAll('[id^="refresh-date"]');
    refreshDates.forEach(element => {
        element.textContent = formattedDate;
    });
}

// Event Listeners
function initializeEventListeners() {
    // Option toggle buttons
    optionButtons.forEach(button => {
        button.addEventListener('click', function() {
            const option = this.dataset.option;
            switchView(option);
        });
    });

    // Control dropdowns
    const controlDropdowns = document.querySelectorAll('.control-dropdown');
    controlDropdowns.forEach(dropdown => {
        dropdown.addEventListener('change', function() {
            console.log('Control changed:', this.value);
            // In a real application, this would update the data based on selection
            handleControlChange(this);
        });
    });

    // Table dropdowns
    const tableDropdowns = document.querySelectorAll('.table-dropdown');
    tableDropdowns.forEach(dropdown => {
        dropdown.addEventListener('change', function() {
            console.log('Table view changed:', this.value);
            handleTableViewChange(this);
        });
    });
}

// View Switching
function switchView(viewName) {
    currentView = viewName;
    
    // Update button states
    optionButtons.forEach(btn => {
        if (btn.dataset.option === viewName) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
    
    showView(viewName);
}

function showView(viewName) {
    // Hide all views
    dashboardLayouts.forEach(layout => {
        layout.classList.remove('active');
    });
    
    // Show selected view
    const targetView = document.getElementById(viewName);
    if (targetView) {
        targetView.classList.add('active');
    }
}

// Control and Table View Handlers
function handleControlChange(dropdown) {
    // Simulate data refresh based on control selection
    const parentLayout = dropdown.closest('.dashboard-layout');
    if (parentLayout) {
        const layoutId = parentLayout.id;
        // In a real application, this would fetch new data and refresh the view
        console.log(`Refreshing ${layoutId} with new control: ${dropdown.value}`);
    }
}

function handleTableViewChange(dropdown) {
    const value = dropdown.value;
    const parentLayout = dropdown.closest('.dashboard-layout');
    
    if (parentLayout) {
        const layoutId = parentLayout.id;
        
        if (layoutId === 'optionA') {
            currentTableData = value;
            populateTableA();
        } else if (layoutId === 'optionB') {
            populateTableB(value);
        } else if (layoutId === 'optionC') {
            populateTableC(value);
        }
    }
}

// Streamlined Page Initialization
function initializeStreamlinedPage() {
    // Initialize dropdown event listeners
    const rphDropdown = document.getElementById('rph-dropdown');
    const regionsDropdown = document.getElementById('regions-dropdown');
    
    if (rphDropdown) {
        rphDropdown.addEventListener('change', function() {
            populatePlatformTable(this.value);
        });
    }
    
    if (regionsDropdown) {
        regionsDropdown.addEventListener('change', function() {
            populateRegionsTable(this.value);
        });
    }
    
    // Initial table population
    populatePlatformTable('operating');
    populateRegionsTable('super-region');
}

// Platform Table Population
function populatePlatformTable(rphLevel = 'operating') {
    const tableBody = document.getElementById('platform-table-body');
    if (!tableBody) return;
    
    tableBody.innerHTML = '';
    
    const data = streamlinedData.platformData[rphLevel] || streamlinedData.platformData.operating;
    
    // Update table subheader label based on selection
    const tableSubheader = document.querySelector('#platformTable').closest('.table-section').querySelector('.table-subheader .table-label');
    if (tableSubheader) {
        const labels = {
            'portfolio': 'RPH Level 1 - Portfolio',
            'operating': 'RPH Level 2 - Operating Unit', 
            'rph3': 'RPH Level 3',
            'rph4': 'RPH Level 4',
            'rph5': 'RPH Level 5'
        };
        tableSubheader.textContent = labels[rphLevel] || 'MFG Q - Platform';
    }
    
    data.forEach(row => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${row.name}</td>
            <td>${row.revenue}</td>
            <td class="change-${row.changeType}">${row.change}</td>
            <td>${row.qty}</td>
        `;
        tableBody.appendChild(tr);
    });
}

// Regions Table Population
function populateRegionsTable(regionType = 'super-region') {
    const tableBody = document.getElementById('regions-table-body');
    if (!tableBody) return;
    
    tableBody.innerHTML = '';
    
    const data = streamlinedData.regionsData[regionType] || streamlinedData.regionsData['super-region'];
    
    // Update table subheader label based on selection
    const tableSubheader = document.querySelector('.table-subheader .table-label');
    if (tableSubheader) {
        const labels = {
            'super-region': 'Super Region / Reporting Group',
            'sop-country': 'SOP Country Group / Region',
            'consensus-country': 'Consensus Country Group',
            'country-name': 'Country Name',
            'customer-country': 'Customer Country'
        };
        tableSubheader.textContent = labels[regionType] || labels['super-region'];
    }
    
    // Update table header based on selection
    const tableHeader = document.querySelector('#regionsTable thead tr th:first-child');
    if (tableHeader) {
        const labels = {
            'super-region': 'Super Region / Reporting Group',
            'sop-country': 'SOP Country Group / Region',
            'consensus-country': 'Consensus Country Group',
            'country-name': 'Country Name',
            'customer-country': 'Customer Country'
        };
        tableHeader.textContent = labels[regionType] || labels['super-region'];
    }
    
    data.forEach(row => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${row.region}</td>
            <td>${row.revenue}</td>
            <td class="change-${row.changeType}">${row.change}</td>
            <td>${row.qty}</td>
        `;
        tableBody.appendChild(tr);
    });
}

function populateTableB(filterType = 'all') {
    const tableBody = document.getElementById('tableB-body');
    if (!tableBody) return;
    
    tableBody.innerHTML = '';
    
    let filteredData = mockDataB.exceptions;
    if (filterType === 'critical') {
        filteredData = filteredData.filter(item => item.priority === 'CRITICAL');
    } else if (filterType === 'warnings') {
        filteredData = filteredData.filter(item => item.priority === 'WARNING');
    }
    
    filteredData.forEach(row => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${row.type}</td>
            <td>${row.items}</td>
            <td class="change-${row.changeType}">${row.change}</td>
            <td><span class="exception-flag ${row.priority.toLowerCase()}">${row.priority}</span></td>
        `;
        tableBody.appendChild(tr);
    });
}

function populateTableC(viewType = 'ou') {
    const tableBody = document.getElementById('tableC-body');
    if (!tableBody) return;
    
    tableBody.innerHTML = '';
    
    const data = viewType === 'region' ? mockDataC.regions : mockDataC.transactionData;
    
    if (viewType === 'region') {
        data.forEach(row => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${row.name}</td>
                <td>${row.value}</td>
                <td class="change-${row.changeType}">${row.change}</td>
                <td>${row.percentage}</td>
            `;
            tableBody.appendChild(tr);
        });
    } else {
        // Transaction data format
        data.forEach(row => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${row.unit}</td>
                <td>${row.reason}</td>
                <td>${row.value}</td>
            `;
            tableBody.appendChild(tr);
        });
        
        // Add total row
        const totalRow = document.createElement('tr');
        totalRow.style.backgroundColor = '#f9fafb';
        totalRow.style.fontWeight = '600';
        totalRow.innerHTML = `
            <td><strong>Total</strong></td>
            <td></td>
            <td><strong>$379,601,237</strong></td>
        `;
        tableBody.appendChild(totalRow);
    }
}

// KPI Update Functions (for dynamic updates)
function updateKPICards() {
    // Update primary KPI cards based on current selections
    const primaryKPICards = document.querySelectorAll('.primary-kpi-card .kpi-value');
    
    primaryKPICards.forEach(card => {
        // Add subtle animation when values change
        card.style.transition = 'all 0.3s ease';
        card.style.transform = 'scale(1.05)';
        
        setTimeout(() => {
            card.style.transform = 'scale(1)';
        }, 300);
    });
}

// Utility Functions
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        notation: 'compact',
        maximumFractionDigits: 1
    }).format(amount);
}

function formatNumber(number) {
    return new Intl.NumberFormat('en-US', {
        notation: 'compact',
        maximumFractionDigits: 1
    }).format(number);
}

function formatPercentage(value) {
    return new Intl.NumberFormat('en-US', {
        style: 'percent',
        minimumFractionDigits: 1,
        maximumFractionDigits: 1
    }).format(value / 100);
}

// Animation and Interaction Enhancements
function addInteractiveEffects() {
    // KPI Card hover effects
    const kpiCards = document.querySelectorAll('.kpi-card');
    kpiCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // Table row click effects
    const tableRows = document.querySelectorAll('.data-table tbody tr');
    tableRows.forEach(row => {
        row.addEventListener('click', function() {
            // Remove active class from all rows in this table
            const table = this.closest('table');
            const allRows = table.querySelectorAll('tbody tr');
            allRows.forEach(r => r.classList.remove('active'));
            
            // Add active class to clicked row
            this.classList.add('active');
            
            // In a real application, this would show details or drill-down
            console.log('Row selected:', this.cells[0].textContent);
        });
    });
}

// Real-time updates simulation (for demo purposes)
function simulateRealTimeUpdates() {
    // Update variance indicators every 30 seconds
    setInterval(() => {
        const varianceIndicators = document.querySelectorAll('.variance-indicator');
        varianceIndicators.forEach(indicator => {
            // Add a subtle pulse effect
            indicator.style.animation = 'pulse 0.5s ease-in-out';
            
            setTimeout(() => {
                indicator.style.animation = '';
            }, 500);
        });
    }, 30000);
}

// Export functions for external use
window.DashboardFramework = {
    initializeStreamlinedPage,
    populatePlatformTable,
    populateRegionsTable,
    streamlinedData,
    formatCurrency,
    formatNumber,
    formatPercentage
};

// Initialize additional features when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    // Delay initialization to ensure all elements are rendered
    setTimeout(() => {
        addInteractiveEffects();
        simulateRealTimeUpdates();
    }, 500);
});

// CSS animations (added via JavaScript)
const styleSheet = document.createElement('style');
styleSheet.textContent = `
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.05); }
        100% { transform: scale(1); }
    }
    
    .data-table tbody tr.active {
        background-color: #eff6ff !important;
        border-left: 3px solid #2563eb;
    }
    
    .kpi-card {
        cursor: pointer;
    }
    
    .data-table tbody tr {
        cursor: pointer;
        transition: all 0.2s ease;
    }
`;
document.head.appendChild(styleSheet);

// Control Functions
function togglePeriod(period, button) {
    // Remove active class from all period buttons
    const periodButtons = button.parentElement.querySelectorAll('.toggle-btn');
    periodButtons.forEach(btn => btn.classList.remove('active'));
    
    // Add active class to clicked button
    button.classList.add('active');
    
    console.log('Period changed to:', period);
    // Add your data filtering logic here
}

function toggleQuarter(quarter, button) {
    // Remove active class from all quarter buttons
    const quarterButtons = button.parentElement.querySelectorAll('.toggle-btn');
    quarterButtons.forEach(btn => btn.classList.remove('active'));
    
    // Add active class to clicked button
    button.classList.add('active');
    
    console.log('Quarter changed to:', quarter);
    // Add your data filtering logic here
}

function toggleYear(year, button) {
    // Remove active class from all year buttons
    const yearButtons = button.parentElement.querySelectorAll('.toggle-btn');
    yearButtons.forEach(btn => btn.classList.remove('active'));
    
    // Add active class to clicked button
    button.classList.add('active');
    
    console.log('Year changed to:', year);
    // Add your data filtering logic here
}

function toggleBookmark(bookmarkId, button) {
    // Remove active class from all bookmark buttons in the same container
    const bookmarkButtons = button.parentElement.querySelectorAll('.bookmark-btn');
    bookmarkButtons.forEach(btn => btn.classList.remove('active'));
    
    // Add active class to clicked button
    button.classList.add('active');
    
    console.log('Bookmark changed to:', bookmarkId);
    // Add your data filtering logic here
}

function toggleRegionBookmark(regionId, button) {
    // Remove active class from all region bookmark buttons in the same container
    const regionButtons = button.parentElement.querySelectorAll('.bookmark-btn');
    regionButtons.forEach(btn => btn.classList.remove('active'));
    
    // Add active class to clicked button
    button.classList.add('active');
    
    console.log('Region bookmark changed to:', regionId);
    // Add your data filtering logic here
}