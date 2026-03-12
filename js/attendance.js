// attendance.js – shows a floating summary card below the clicked card

(function() {
    function showSummaryCard(event, card) {
        const className = card.dataset.class;
        const present = parseInt(card.dataset.present);
        const total = parseInt(card.dataset.total);
        const absent = total - present;
        const percentage = Math.round((present / total) * 100);

        // Remove any existing summary card
        const existing = document.querySelector('.summary-card');
        if (existing) existing.remove();

        // Create the card
        const summary = document.createElement('div');
        summary.className = 'summary-card';
        summary.innerHTML = `
            <p><i class="fas fa-users-between-lines"></i> <strong>${className}</strong></p>
            <p><i class="fas fa-user-check"></i> Present: ${present}</p>
            <p><i class="fas fa-user-slash"></i> Absent: ${absent}</p>
            <p><i class="fas fa-percent"></i> Attendance: ${percentage}%</p>
        `;

        document.body.appendChild(summary);

        // Position the summary below the card
        const rect = card.getBoundingClientRect();
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const scrollLeft = window.pageXOffset || document.documentElement.scrollLeft;

        let top = rect.bottom + scrollTop + 10; // 10px below card
        let left = rect.left + scrollLeft + (rect.width / 2) - 110; // center roughly

        // Keep within viewport
        const summaryRect = summary.getBoundingClientRect();
        if (left < scrollLeft + 10) left = scrollLeft + 10;
        if (left + summaryRect.width > window.innerWidth + scrollLeft - 10) {
            left = window.innerWidth + scrollLeft - summaryRect.width - 10;
        }

        summary.style.top = top + 'px';
        summary.style.left = left + 'px';

        // Auto-remove after 3 seconds
        setTimeout(() => {
            if (summary.parentNode) {
                summary.style.opacity = '0';
                summary.style.transform = 'translateY(-10px)';
                summary.style.transition = 'opacity 0.2s, transform 0.2s';
                setTimeout(() => summary.remove(), 200);
            }
        }, 3000);
    }

    // Add click listeners to detail buttons
    const detailButtons = document.querySelectorAll('.detail-btn');
    detailButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const card = this.closest('.attendance-card');
            showSummaryCard(e, card);
        });
    });

    // Add click listeners to cards (but not if clicking the button)
    const cards = document.querySelectorAll('.attendance-card');
    cards.forEach(card => {
        card.addEventListener('click', function(e) {
            if (e.target.classList.contains('detail-btn') || e.target.closest('.detail-btn')) return;
            showSummaryCard(e, this);
        });
    });

    // Add ripple effect
    if (typeof addRippleEffect === 'function') addRippleEffect();
})();