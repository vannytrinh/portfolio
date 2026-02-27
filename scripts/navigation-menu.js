document.addEventListener("DOMContentLoaded", () => {
  // Load navigation-menu.html into the container
  fetch('navigation-menu.html')
    .then(response => response.text())
    .then(data => {
      document.getElementById('navbar-container').innerHTML = data;

      // Highlight the active page
      const navLinks = document.querySelectorAll(".navigation-menu li a");
      const currentPage = window.location.pathname.split("/").pop();

      navLinks.forEach(link => {
        if (link.getAttribute("href") === currentPage) {
          link.classList.add("active");
        }
      });
    })
    .catch(err => console.error('Error loading navbar:', err));
});
