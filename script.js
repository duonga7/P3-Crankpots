const hamburger = document.querySelector('.hamburger');
const menu = document.querySelector('#main-menu');
const iconOpen = document.querySelector('.icon-open');
const iconClose = document.querySelector('.icon-close');
const pageLinks = document.querySelectorAll('.nav-page');

hamburger.setAttribute('aria-controls', 'main-menu');
hamburger.setAttribute('aria-label', 'Menu');
hamburger.setAttribute('aria-expanded', 'false');

function openMenu() {
	menu.classList.add('nav-menu-open');
	iconOpen.classList.add('hidden');
	iconClose.classList.add('visible');
	hamburger.setAttribute('aria-expanded', 'true');
	pageLinks[0].focus();
}

function closeMenu() {
	menu.classList.remove('nav-menu-open');
	iconOpen.classList.remove('hidden');
	iconClose.classList.remove('visible');
	hamburger.setAttribute('aria-expanded', 'false');
}

hamburger.addEventListener('click', function () {
	if (menu.classList.contains('nav-menu-open')) {
		closeMenu();
	} else {
		openMenu();
	}
});

pageLinks.forEach(function (link) {
	link.addEventListener('click', closeMenu);
});
