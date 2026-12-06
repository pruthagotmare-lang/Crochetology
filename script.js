// Mobile navigation
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

// Shop dropdown
const shopToggle = document.getElementById("shop-toggle");
const shopDropdown = document.getElementById("shop-dropdown");
if (shopToggle && shopDropdown) {
  shopToggle.addEventListener("click", () => {
    const isOpen = shopDropdown.classList.toggle("open");
    shopToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

// Product category filters
const filterBar = document.getElementById("filter-bar");
if (filterBar) {
  const buttons = filterBar.querySelectorAll(".filter-button");
  const sections = document.querySelectorAll(".category");
  buttons.forEach(button => {
    button.addEventListener("click", () => {
      const selected = button.dataset.filter || button.id.replace("filter-", "");
      buttons.forEach(item => item.classList.toggle("active", item === button));
      sections.forEach(section => {
        section.classList.toggle("hidden", selected !== "all" && section.id !== `section-${selected}`);
      });
    });
  });
}
