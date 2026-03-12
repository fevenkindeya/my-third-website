function renderFinance() {
    const content = document.getElementById('pageContent');
    if (!content) return;

    content.innerHTML = `
        <h2 class="section-title">💰 Financial Overview</h2>
        <div class="stats-grid">
            <div class="stat-card"><i class="fas fa-wallet stat-icon"></i><div class="stat-info"><h3>1.2M</h3><p>Total Revenue</p></div></div>
            <div class="stat-card"><i class="fas fa-credit-card stat-icon"></i><div class="stat-info"><h3>875K</h3><p>Collected Fees</p></div></div>
            <div class="stat-card"><i class="fas fa-chart-line stat-icon"></i><div class="stat-info"><h3>325K</h3><p>Pending</p></div></div>
            <div class="stat-card"><i class="fas fa-receipt stat-icon"></i><div class="stat-info"><h3>48</h3><p>Transactions</p></div></div>
        </div>
        <div class="table-wrapper">
            <table>
                <tr><th>Date</th><th>Description</th><th>Amount</th><th>Status</th></tr>
                <tr><td>2025-03-10</td><td>Tuition fees (12A)</td><td>45,000</td><td><span class="badge success">paid</span></td></tr>
                <tr><td>2025-03-09</td><td>Lab fees</td><td>12,500</td><td><span class="badge warning">pending</span></td></tr>
                <tr><td>2025-03-08</td><td>Sports kit</td><td>8,200</td><td><span class="badge success">paid</span></td></tr>
            </table>
        </div>
        <div class="footer-note">Click any card for details</div>
    `;

    document.querySelectorAll('.stat-card').forEach(card => {
        card.addEventListener('click', () => showClickFeedback('📊 Financial breakdown'));
    });
}

if (document.getElementById('pageContent')) renderFinance();