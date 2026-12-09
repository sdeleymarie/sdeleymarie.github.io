/* Contact form: sends the message to Web3Forms without leaving the page. */
(function () {
	var form = document.getElementById('contact-form');
	if (!form) return;
	var status = document.getElementById('form-status');
	var button = form.querySelector('button[type="submit"]');

	form.addEventListener('submit', function (e) {
		e.preventDefault();

		var key = form.elements['access_key'].value;
		if (!key || key === 'YOUR_ACCESS_KEY_HERE') {
			status.textContent = 'The contact form is not set up yet.';
			return;
		}

		status.textContent = 'Sending…';
		button.disabled = true;

		fetch(form.action, {
			method: 'POST',
			headers: { 'Accept': 'application/json' },
			body: new FormData(form)
		})
			.then(function (response) { return response.json(); })
			.then(function (data) {
				if (data.success) {
					status.textContent = 'Thank you, your message has been sent.';
					form.reset();
				} else {
					status.textContent = 'Sorry, something went wrong. Please try again later.';
				}
			})
			.catch(function () {
				status.textContent = 'Sorry, something went wrong. Please try again later.';
			})
			.then(function () { button.disabled = false; });
	});
})();
