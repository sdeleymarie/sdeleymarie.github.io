/* Blog: word count and estimated reading time, computed in the browser.
   Used on each article and on the blog list.
   Reading speeds are in words per minute; change them here to adjust everything. */
(function () {
	var WPM_TYPICAL = 238;   // average adult, silent reading of non-fiction text
	var WPM_DYSLEXIC = 150;  // assumed rate for a dyslexic reader (approximation, varies a lot)

	// Count only what is read: drop the date line, the references and the back link.
	function countWords(content) {
		var copy = content.cloneNode(true);
		Array.prototype.forEach.call(copy.querySelectorAll('.post-date, .back-link, .post-note, .post-license'), function (el) {
			el.parentNode.removeChild(el);
		});
		var refs = copy.querySelector('.references');
		if (refs) {
			var heading = refs.previousElementSibling;
			if (heading && /^H[1-6]$/.test(heading.tagName)) heading.parentNode.removeChild(heading);
			refs.parentNode.removeChild(refs);
		}
		return (copy.textContent || '').split(/\s+/).filter(function (w) {
			return /[A-Za-z0-9À-ɏ]/.test(w);
		}).length;
	}

	function minutes(words, wpm) { return Math.max(1, Math.round(words / wpm)); }

	function addTo(dateEl, words) {
		if (!dateEl || !words || dateEl.querySelector('.post-readtime')) return;
		var span = document.createElement('span');
		span.className = 'post-readtime';
		span.textContent = ' · ' + words.toLocaleString('en-GB') + ' words · about ' +
			minutes(words, WPM_TYPICAL) + ' min (typical) \u00b7 about ' +
			minutes(words, WPM_DYSLEXIC) + ' min (dyslexic)';
		dateEl.appendChild(span);
	}

	var list = document.querySelector('ul.blog-list');
	if (list) {
		// Blog list: read each article to get its figures.
		Array.prototype.forEach.call(list.querySelectorAll('li'), function (li) {
			var link = li.querySelector('a.post-title');
			var dateEl = li.querySelector('.post-date');
			if (!link || !dateEl || !window.fetch || !window.DOMParser) return;
			fetch(link.getAttribute('href'))
				.then(function (r) { return r.ok ? r.text() : ''; })
				.then(function (html) {
					if (!html) return;
					var doc = new DOMParser().parseFromString(html, 'text/html');
					var content = doc.querySelector('.content');
					if (content) addTo(dateEl, countWords(content));
				})
				.catch(function () {});
		});
		return;
	}

	// Article page.
	var content = document.querySelector('.content');
	if (content) addTo(content.querySelector('.post-date'), countWords(content));
})();
