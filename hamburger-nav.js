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



//Index three main buttons js


//teaching-btn
document.getElementById('teaching-btn').addEventListener("click", function () {
  window.location.href="catholic-teaching.html";
});

document.getElementById('church-history-btn').addEventListener("click", function () {
  window.location.href="church-history.html";
});

document.getElementById('mass-sched-btn').addEventListener("click", function () {
  window.location.href="mass-confession.html";
});
