function toggleMenu() {
    const menu = document.querySelector('.hamburger-menu-links');
    const icon = document.querySelector('.hamburger-icon');
    menu.classList.toggle('open');
    icon.classList.toggle('open');
};

//DROPDOWN MENU LINKS
function toggleSubmenu(el) {
  const submenu = el.nextElementSibling; // the <ul> inside the <li>
  submenu.classList.toggle("show"); // toggle the "show" class
}
