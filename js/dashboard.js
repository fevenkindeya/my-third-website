// Sample data
const stats = {
    students: 842,
    teachers: 58,
    staff: 31,
    classes: 28,
    revenue: '1.2M',
    attendance: '94%'
};

const recentStudents = [
    { name: 'Abebech Bekele', grade: '11', section: 'A', status: 'active' },
    { name: 'Tsegaye Ayele', grade: '12', section: 'C', status: 'active' },
    { name: 'Hiwot Mengistu', grade: '10', section: 'B', status: 'graduated' },
    { name: 'Dawit Tadesse', grade: '12', section: 'A', status: 'active' },
    { name: 'Fikirte Geta', grade: '9', section: 'D', status: 'active' }
];

function renderDashboard() {
    const content = document.getElementById('pageContent');
    if (!content) return;

    let html = `
        <div class="stats-grid">
            <div class="stat-card" data-stat="students"><i class="fas fa-user-graduate stat-icon"></i><div class="stat-info"><h3>${stats.students}</h3><p>Students</p></div></div>
            <div class="stat-card" data-stat="teachers"><i class="fas fa-chalkboard-user stat-icon"></i><div class="stat-info"><h3>${stats.teachers}</h3><p>Teachers</p></div></div>
            <div class="stat-card" data-stat="classes"><i class="fas fa-door-open stat-icon"></i><div class="stat-info"><h3>${stats.classes}</h3><p>Classes</p></div></div>
            <div class="stat-card" data-stat="attendance"><i class="fas fa-calendar-check stat-icon"></i><div class="stat-info"><h3>${stats.attendance}</h3><p>Attendance</p></div></div>
        </div>
        <h2 class="section-title">📋 Recent Student Activity</h2>
        <div class="table-wrapper">
            <table>
                <tr><th>Name</th><th>Grade</th><th>Section</th><th>Status</th><th></th></tr>
    `;

    recentStudents.forEach(s => {
        html += `<tr class="clickable-row" data-name="${s.name}">
            <td>${s.name}</td><td>${s.grade}</td><td>${s.section}</td>
            <td><span class="badge ${s.status === 'active' ? 'success' : 'warning'}">${s.status}</span></td>
            <td><button class="btn profile-btn" data-name="${s.name}">profile</button></td>
        </tr>`;
    });

    html += `</table></div><div class="footer-note">Bulbula Secondary · offline dashboard</div>`;
    content.innerHTML = html;

    // Add click handlers
    document.querySelectorAll('.stat-card').forEach(card => {
        card.addEventListener('click', () => showClickFeedback(`📊 ${card.dataset.stat} overview`));
    });
    document.querySelectorAll('.profile-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            showClickFeedback(`👤 Profile of ${btn.dataset.name}`);
        });
    });
    document.querySelectorAll('.clickable-row').forEach(row => {
        row.addEventListener('click', () => showClickFeedback(`📋 ${row.dataset.name} details`));
    });
}

// Initialize
if (document.getElementById('pageContent')) {
    renderDashboard();
}