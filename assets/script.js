/* FTWeb WhatsApp: openingstijden en klikmeting */
(function () {
	'use strict';

	function isOpen(hours, tz) {
		var now = new Date(), day, time;
		try {
			var parts = {};
			new Intl.DateTimeFormat('en-GB', {
				timeZone: tz, weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
			}).formatToParts(now).forEach(function (p) { parts[p.type] = p.value; });
			day = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].indexOf(parts.weekday) + 1;
			time = parts.hour + ':' + parts.minute;
		} catch (e) {
			day = now.getDay() || 7;
			time = ('0' + now.getHours()).slice(-2) + ':' + ('0' + now.getMinutes()).slice(-2);
		}
		var h = hours[day];
		return !!h && time >= h.from && time < h.to;
	}

	function update(el) {
		var hours;
		try { hours = JSON.parse(el.getAttribute('data-ftwa-hours')) || {}; } catch (e) { return; }
		var open = isOpen(hours, el.getAttribute('data-ftwa-tz'));
		var closedText = el.getAttribute('data-ftwa-closed');
		if (closedText === null) {
			el.hidden = !open;
			return;
		}
		var label = el.querySelector('span');
		if (!el.ftwaLabel) { el.ftwaLabel = label.textContent; }
		label.textContent = open || !closedText ? el.ftwaLabel : closedText;
	}

	function run() {
		document.querySelectorAll('[data-ftwa-hours]').forEach(update);
	}

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', run);
	} else {
		run();
	}
	setInterval(run, 60000);

	// Meet alleen als de site zelf al Google Analytics of Tag Manager heeft geladen.
	document.addEventListener('click', function (e) {
		var a = e.target.closest ? e.target.closest('a.ftwa') : null;
		if (!a) { return; }
		var place = a.classList.contains('ftwa--float') ? 'zwevend' : 'pagina';
		if (typeof window.gtag === 'function') {
			window.gtag('event', 'whatsapp_klik', { plaats: place });
		} else if (Array.isArray(window.dataLayer)) {
			window.dataLayer.push({ event: 'whatsapp_klik', plaats: place });
		}
	});
})();
