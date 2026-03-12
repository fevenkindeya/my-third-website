// Theme toggle
const themeToggle = document.getElementById('themeToggle');
if (themeToggle) {
    // Load saved theme
    if (localStorage.getItem('bulbula-theme') === 'dark') {
        document.body.classList.add('dark');
        themeToggle.checked = true;
    }

    themeToggle.addEventListener('change', function() {
        if (this.checked) {
            document.body.classList.add('dark');
            localStorage.setItem('bulbula-theme', 'dark');
        } else {
            document.body.classList.remove('dark');
            localStorage.setItem('bulbula-theme', 'light');
        }
    });
}

// Optional: global click feedback utility
function showClickFeedback(message, container) {
    const mainDiv = document.querySelector('.main-div');
    if (!mainDiv) return;

    // Remove existing feedback
    const existing = document.querySelector('.click-feedback');
    if (existing) existing.remove();

    const feedback = document.createElement('div');
    feedback.className = 'click-feedback';
    feedback.innerHTML = `<i class="fas fa-hand-pointer"></i> ${message} <i class="fas fa-check-circle" style="float:right; color:var(--accent);"></i>`;

    const contentDiv = mainDiv.querySelector('.page-content');
    if (contentDiv) {
        contentDiv.insertBefore(feedback, contentDiv.firstChild);
    } else {
        mainDiv.prepend(feedback);
    }

    setTimeout(() => feedback.remove(), 2000);
}