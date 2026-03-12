function renderSettings() {
    const content = document.getElementById('pageContent');
    if (!content) return;

    content.innerHTML = `
        <h2 class="section-title">⚙️ Offline Settings</h2>
        <div class="stat-card" data-setting="storage"><span><i class="fas fa-database"></i> Data storage</span> <span class="badge info">IndexedDB / localStorage</span></div>
        <div class="stat-card" data-setting="backup"><span><i class="fas fa-cloud-arrow-down"></i> Last backup</span> <span>2025-03-10 08:30</span></div>
        <div class="stat-card" data-setting="school"><span><i class="fas fa-school"></i> School name</span> <span>Bulbula Secondary School</span></div>
        <div class="stat-card" data-setting="principal"><span><i class="fas fa-user-tie"></i> Principal</span> <span>Dr. Almaz Kebede</span></div>
        <div class="footer-note">Click any card to simulate changes</div>
    `;

    document.querySelectorAll('.stat-card').forEach(card => {
        card.addEventListener('click', () => showClickFeedback(`⚙️ ${card.dataset.setting} settings (offline demo)`));
    });
}

if (document.getElementById('pageContent')) renderSettings();