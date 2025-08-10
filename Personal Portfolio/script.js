// Toggle dark mode
const toggleBtn = document.getElementById('toggleDark');
toggleBtn.addEventListener('click', () => {
  document.documentElement.classList.toggle('dark');
});

// Scroll to top
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
