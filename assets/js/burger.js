/* Burger menu: one list of pages, injected on every page. */
(function () {
	var script = document.currentScript;
	var base = (script && script.getAttribute('data-base')) || '';

	var pages = [
		['Home', 'index.html'],
		['About', 'about.html'],
		['Research', 'research.html'],
		['Facilitation', 'workshops.html'],
		['Blog', 'blogmain.html'],
		['Photo', 'photo.html'],
		['Contact', 'contact.html']
	];

	var current = location.pathname.split('/').pop() || 'index.html';
	var inBlog = base !== '' && current !== 'blogmain.html';

	var button = document.createElement('button');
	button.type = 'button';
	button.className = 'burger-button';
	button.setAttribute('aria-label', 'Menu');
	button.setAttribute('aria-expanded', 'false');
	button.setAttribute('aria-controls', 'burger-panel');
	button.innerHTML = '<span></span><span></span><span></span>';

	var panel = document.createElement('nav');
	panel.className = 'burger-panel';
	panel.id = 'burger-panel';
	panel.hidden = true;

	var list = document.createElement('ul');
	pages.forEach(function (p) {
		var li = document.createElement('li');
		var a = document.createElement('a');
		a.href = base + p[1];
		a.textContent = p[0];
		if (p[1] === current || (inBlog && p[1] === 'blogmain.html')) {
			a.setAttribute('aria-current', 'page');
		}
		li.appendChild(a);
		list.appendChild(li);
	});
	panel.appendChild(list);

	function setOpen(open) {
		panel.hidden = !open;
		button.setAttribute('aria-expanded', open ? 'true' : 'false');
		button.classList.toggle('is-open', open);
	}

	button.addEventListener('click', function (e) {
		e.stopPropagation();
		setOpen(panel.hidden);
	});
	document.addEventListener('click', function (e) {
		if (!panel.hidden && !panel.contains(e.target)) setOpen(false);
	});
	document.addEventListener('keydown', function (e) {
		if (e.key === 'Escape' && !panel.hidden) {
			setOpen(false);
			button.focus();
		}
	});

	document.body.appendChild(button);
	document.body.appendChild(panel);
})();
