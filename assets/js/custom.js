// Mobile menu: the button in the top bar shows/hides the page links.
(function () {
	var btn = document.querySelector('.nav-toggle');
	if (!btn) return;
	btn.addEventListener('click', function () {
		var open = document.body.classList.toggle('nav-open');
		btn.setAttribute('aria-expanded', open ? 'true' : 'false');
	});
})();

// Turns every .email-link into a working mailto: link, built from data attributes
// so the full address is never written in the HTML (keeps spam bots away).
(function () {
	document.querySelectorAll('.email-link').forEach(function (a) {
		var addr = a.getAttribute('data-user') + '@' + a.getAttribute('data-domain');
		var subject = a.getAttribute('data-subject');
		a.setAttribute('href', 'mailto:' + addr + (subject ? '?subject=' + encodeURIComponent(subject) : ''));
		a.setAttribute('title', addr);
	});
})();

// Publications / talks: "Expand all" and "Collapse all" links.
document.querySelectorAll('[data-expand]').forEach(function (a) {
	a.addEventListener('click', function (e) {
		e.preventDefault();
		var open = a.getAttribute('data-expand') === 'all';
		var scope = a.closest('.inner') || document;
		scope.querySelectorAll('.year-groups details').forEach(function (d) { d.open = open; });
	});
});

// Publications: "Show only papers I led" filter.
(function () {
	var box = document.getElementById('first-author-only');
	if (!box) return;
	var groups = document.querySelectorAll('#peer-reviewed details');
	groups.forEach(function (d) {
		var c = d.querySelector('summary .count');
		if (c) c.setAttribute('data-all', c.textContent);
	});
	box.addEventListener('change', function () {
		var only = box.checked;
		groups.forEach(function (d) {
			var items = d.querySelectorAll('li.pub');
			var n = 0;
			items.forEach(function (li) {
				var show = !only || li.hasAttribute('data-first');
				li.style.display = show ? '' : 'none';
				if (show) n++;
			});
			d.style.display = n ? '' : 'none';
			var c = d.querySelector('summary .count');
			if (c) c.textContent = only ? n + (n === 1 ? ' paper' : ' papers') : c.getAttribute('data-all');
			if (only && n) d.open = true;
		});
	});
})();

// News page: filter buttons. Buttons for tags no item uses are hidden.
(function () {
	var buttons = document.querySelectorAll('.news-filter');
	if (!buttons.length) return;
	var items = document.querySelectorAll('.news-list li');
	var empty = document.querySelector('.news-empty');
	function has(li, tag) { return (' ' + li.getAttribute('data-tags') + ' ').indexOf(' ' + tag + ' ') !== -1; }
	buttons.forEach(function (b) {
		var tag = b.getAttribute('data-filter');
		if (tag !== 'all' && !Array.prototype.some.call(items, function (li) { return has(li, tag); })) b.hidden = true;
		b.addEventListener('click', function () {
			buttons.forEach(function (x) { x.classList.toggle('active', x === b); });
			var n = 0;
			items.forEach(function (li) {
				var show = tag === 'all' || has(li, tag);
				li.style.display = show ? '' : 'none';
				if (show) n++;
			});
			if (empty) empty.hidden = n > 0;
		});
	});
})();


// Presentations page: a link like presentations.html#phd-2026 opens that workshop's box.
(function () {
	function openFromHash() {
		var id = decodeURIComponent((location.hash || '').slice(1));
		if (!id || id.indexOf('staticrypt') === 0) return;
		var target = document.getElementById(id);
		if (!target || target.tagName !== 'DETAILS') return;
		document.querySelectorAll('.year-groups details').forEach(function (d) { d.open = (d === target); });
		setTimeout(function () { target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 50);
	}
	openFromHash();
	window.addEventListener('hashchange', openFromHash);
})();
