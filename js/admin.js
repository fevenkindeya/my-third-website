(function() {
    const content = document.getElementById('pageContent');

    function renderPendingRequests() {
        const requests = window.getRequests().filter(r => !r.verifiedByAdmin);
        let html = '<h2 class="section-title">🔍 Pending Verifications</h2>';
        if (requests.length === 0) {
            html += '<p>All requests verified.</p>';
        } else {
            html += '<div class="table-wrapper"><table><tr><th>Request ID</th><th>Student</th><th>Reason</th><th>Status</th><th>Action</th></tr>';
            requests.forEach(r => {
                const student = window.findStudentById(r.studentId);
                html += `<tr>
                    <td>${r.id}</td>
                    <td>${student ? student.name : r.studentId}</td>
                    <td>${r.reason}</td>
                    <td><span class="badge pending">pending</span></td>
                    <td><button class="btn btn-small verify-btn" data-id="${r.id}">Verify</button></td>
                </tr>`;
            });
            html += '</table></div>';
        }
        content.innerHTML = html;

        document.querySelectorAll('.verify-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.dataset.id;
                const requests = window.getRequests();
                const req = requests.find(r => r.id === id);
                if (req) {
                    req.verifiedByAdmin = true;
                    window.saveRequests(requests);
                    showToast(`Request ${id} verified`);
                    renderPendingRequests();
                }
            });
        });
        addRippleEffect();
    }

    // Admin can also search students (simplified)
    function renderSearch() {
        content.innerHTML = `
            <h2 class="section-title">🔎 Search Student Records</h2>
            <div class="form-card">
                <input type="text" id="searchInput" placeholder="Enter student name or ID" class="btn" style="width:100%; margin-bottom:1rem;">
                <button class="btn" id="searchBtn">Search</button>
                <div id="searchResults"></div>
            </div>
        `;
        document.getElementById('searchBtn').addEventListener('click', () => {
            const query = document.getElementById('searchInput').value.toLowerCase();
            const students = window.getStudents().filter(s => s.name.toLowerCase().includes(query) || s.id.toLowerCase().includes(query));
            let results = '<h3>Results</h3>';
            if (students.length === 0) results += '<p>No students found.</p>';
            else {
                results += '<ul>';
                students.forEach(s => results += `<li>${s.name} (${s.id}) - Class ${s.class}${s.section} - Fee: ${s.feeStatus}</li>`);
                results += '</ul>';
            }
            document.getElementById('searchResults').innerHTML = results;
        });
        addRippleEffect();
    }

    // Navigation for admin (two tabs: verify, search)
    // We'll add similar nav in admin.html (but we can simulate with buttons)
    // For simplicity, we'll just have two sections in the page.
    // Actually we should add nav in admin.html similar to student.
    // Let's assume admin.html has same nav structure with ids: nav-verify, nav-search
    const navVerify = document.getElementById('nav-verify');
    const navSearch = document.getElementById('nav-search');
    if (navVerify && navSearch) {
        navVerify.addEventListener('click', (e) => {
            e.preventDefault();
            document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
            navVerify.classList.add('active');
            renderPendingRequests();
        });
        navSearch.addEventListener('click', (e) => {
            e.preventDefault();
            document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
            navSearch.classList.add('active');
            renderSearch();
        });
    } else {
        // Fallback: show both
        renderPendingRequests();
        // also add search below
        const searchDiv = document.createElement('div');
        searchDiv.innerHTML = '<hr>';
        content.appendChild(searchDiv);
        renderSearch.call({content: content}); // hack
    }

    // Initial
    if (navVerify) renderPendingRequests();
})();