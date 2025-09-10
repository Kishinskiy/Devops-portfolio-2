document.addEventListener("DOMContentLoaded", () => {
  const mobileMenuButton = document.getElementById("mobile-menu-button");
  const mobileMenu = document.getElementById("mobile-menu");
  const navLinks = document.querySelectorAll("#menu a, #mobile-menu a");

  mobileMenuButton.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      if (mobileMenu.classList.contains("hidden")) {
        // For desktop links
        e.preventDefault();
        const targetId = e.currentTarget.getAttribute("href");
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
          window.scrollTo({
            top: targetSection.offsetTop,
            behavior: "smooth",
          });
        }
      } else {
        // For mobile links, close the menu and scroll
        mobileMenu.classList.add("hidden");
        setTimeout(() => {
          const targetId = e.currentTarget.getAttribute("href");
          const targetSection = document.querySelector(targetId);
          if (targetSection) {
            window.scrollTo({
              top: targetSection.offsetTop,
              behavior: "smooth",
            });
          }
        }, 300); // Small delay to allow the menu to close
      }
    });
  });
});
