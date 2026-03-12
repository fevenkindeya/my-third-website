const teachers = [
    { name: 'Wondwosen Abebe', subject: 'Mathematics', years: 12 },
    { name: 'Birhane Assefa', subject: 'Physics', years: 8 },
    { name: 'Mahlet Worku', subject: 'English', years: 15 },
    { name: 'Tekle Berhan', subject: 'Chemistry', years: 6 },
    { name: 'Selam Tesfaye', subject: 'Biology', years: 10 },
    { name: 'Henok Desta', subject: 'History', years: 9 },
    { name: 'Tigist Haile', subject: 'Geography', years: 7 }
];

const supportStaff = [
    { name: 'Gebre Meskel', role: 'Librarian' },
    { name: 'Askale Wondimu', role: 'Secretary' },
    { name: 'Melaku Girma', role: 'ICT support' }
];

function renderTeachers() {
    const content = document.getElementById('pageContent');
    if (!content) return;

    let html = '<h2 class="section-title">👨‍🏫 Teaching Staff (58)</h2>';
    html += '<div class="table-wrapper"><table><tr><th>Name</th><th>Subject</th><th>Experience</th><th></th></tr>';
    teachers.forEach(t => {
        html += `<tr class="teacher-row" data-name="${t.name}">
            <td>${t.name}</td><td>${t.subject}</td><td>${t.years} yrs</td>
            <td><button class="btn contact-btn" data-name="${t.name}">contact</button></td>
        </tr>`;
    });
    html += '</table></div>';

    html += '<h2 class="section-title">🧑‍💼 Support Staff</h2><div class="person-grid">';
    supportStaff.forEach(s => {
        html += `<div class="person-card" data-role="${s.role}">
            <i class="fas fa-user-tie"></i><h3>${s.name}</h3><p>${s.role}</p>
        </div>`;
    });
    html += '</div><div class="footer-note">Click for details</div>';
    content.innerHTML = html;

    document.querySelectorAll('.teacher-row').forEach(row => {
        row.addEventListener('click', (e) => {
            if (e.target.tagName === 'BUTTON') return;
            showClickFeedback(`👨‍🏫 ${row.dataset.name} · schedule & subject info`);
        });
    });
    document.querySelectorAll('.contact-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            showClickFeedback(`✉️ Message sent to ${btn.dataset.name} (offline demo)`);
        });
    });
    document.querySelectorAll('.person-card').forEach(card => {
        card.addEventListener('click', () => showClickFeedback(`🛠️ ${card.dataset.role || 'staff'} details`));
    });
}

if (document.getElementById('pageContent')) renderTeachers();