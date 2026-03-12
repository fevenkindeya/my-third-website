const studentNames = [
    'Abdi Ebba', 'Chaltu Dibaba', 'Biruk Ayele', 'Eden Shiferaw',
    'Gemechis Benti', 'Hana Lemma', 'Mekdes Wondimu', 'Natnael Tulu',
    'Rediet Mulu', 'Yonas Alemu', 'Selam Teshome', 'Henok Wondimu',
    'Azeb Hailu', 'Biniyam Fikre', 'Desta Tsegaye'
];

function renderStudents() {
    const content = document.getElementById('pageContent');
    if (!content) return;

    let html = '<h2 class="section-title">👩‍🎓 Enrolled Students (842)</h2><div class="person-grid">';

    for (let i = 0; i < 15; i++) {
        const name = studentNames[i % studentNames.length] + (i > 10 ? ' ' + (i+1) : '');
        const grade = [9,10,11,12][Math.floor(Math.random()*4)];
        const section = String.fromCharCode(65 + Math.floor(Math.random()*4));
        html += `<div class="person-card" data-name="${name}">
            <i class="fas fa-user-graduate"></i>
            <h3>${name}</h3>
            <p>Grade ${grade} · Section ${section}</p>
            <span class="badge success">active</span>
        </div>`;
    }

    html += '</div><div class="footer-note">Click any card for details</div>';
    content.innerHTML = html;

    document.querySelectorAll('.person-card').forEach(card => {
        card.addEventListener('click', () => showClickFeedback(`🧑‍🎓 ${card.dataset.name} · showing full record`));
    });
}

if (document.getElementById('pageContent')) renderStudents();