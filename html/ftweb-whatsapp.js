/* FTWeb WhatsApp 1.0.0 voor HTML-sites | FT Webdiensten, ftweb.nl */
(function () {
	'use strict';
	var VERSION = "1.0.0";
	var CSS = "a.ftwa { display: inline-flex; align-items: center; justify-content: center; gap: 10px; box-sizing: border-box; min-height: 56px; padding: 12px 22px 12px 18px; border: 0; border-radius: 999px; background: var(--ftwa-bg, #0f7f43); color: var(--ftwa-color, #fff); font-family: inherit; font-size: 16px; font-weight: 600; line-height: 1.2; text-decoration: none; transition: filter .2s, box-shadow .2s; } a.ftwa:hover, a.ftwa:focus, a.ftwa:visited { color: var(--ftwa-color, #fff); text-decoration: none; } a.ftwa:hover { filter: brightness(.92); } a.ftwa:focus-visible { outline: 3px solid var(--ftwa-bg, #0f7f43); outline-offset: 3px; } a.ftwa[hidden] { display: none !important; } .ftwa .ftwa__icon { display: block; flex: none; width: 28px; height: 28px; max-width: none; margin: 0; object-fit: contain; } .ftwa .ftwa__sr { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip-path: inset(50%); white-space: nowrap; } a.ftwa--inline { position: relative; } a.ftwa--float { position: fixed; z-index: 9990; bottom: calc(var(--ftwa-y, 20px) + env(safe-area-inset-bottom, 0px)); max-width: calc(100vw - 2 * var(--ftwa-x, 20px)); box-shadow: 0 4px 16px rgba(0, 0, 0, .25); } a.ftwa--right { right: var(--ftwa-x, 20px); } a.ftwa--left { left: var(--ftwa-x, 20px); } a.ftwa--round { width: 60px; height: 60px; padding: 0; } @media (max-width: 767px) { a.ftwa--float { bottom: calc(var(--ftwa-y-m, 16px) + env(safe-area-inset-bottom, 0px)); } a.ftwa--only-desktop { display: none; } a.ftwa--mobile-icon { width: 60px; height: 60px; padding: 0; } .ftwa--mobile-icon .ftwa__label { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; } } @media (min-width: 768px) { a.ftwa--only-mobile { display: none; } } @media (prefers-reduced-motion: reduce) { a.ftwa { transition: none; } } @media print { a.ftwa--float { display: none; } }";

	function behaviour() {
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
	}

	var script = document.currentScript || document.querySelector('script[src*="ftweb-whatsapp.js"]');
	if (!script || window.ftwebWhatsApp) { return; }
	window.ftwebWhatsApp = VERSION;

	var DAYS = ['ma', 'di', 'wo', 'do', 'vr', 'za', 'zo'];
	var ICON = 'M5 3h14a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3h-7l-5 4v-4H5a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3Zm2.5 6a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Zm4.5 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Zm4.5 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Z';

	function warn(text) { if (window.console) { console.warn('FTWeb WhatsApp: ' + text); } }
	function opt(name, fallback) {
		var v = script.getAttribute('data-' + name);
		return v === null ? fallback : v.trim();
	}
	function pick(name, allowed) {
		var v = opt(name, allowed[0]).toLowerCase();
		if (allowed.indexOf(v) > -1) { return v; }
		warn('data-' + name + ' moet een van deze zijn: ' + allowed.join(', ') + '.');
		return allowed[0];
	}
	function px(name, fallback) {
		var v = parseInt(opt(name, ''), 10);
		return (isNaN(v) ? fallback : Math.max(0, Math.min(400, v))) + 'px';
	}

	/** 06..., +31 (0)6... en 0031 6... worden 316... */
	function phone(raw) {
		raw = String(raw).trim();
		var d = raw.replace(/\D+/g, '');
		if (raw.charAt(0) !== '+') {
			if (d.indexOf('00') === 0) { d = d.slice(2); } else if (d.charAt(0) === '0') { d = '31' + d.slice(1); }
		}
		if (d.indexOf('310') === 0) { d = '31' + d.slice(3); }
		return /^[1-9]\d{7,14}$/.test(d) ? d : '';
	}

	/** "ma-vr 09:00-17:00, za 10:00-14:00" naar { 1: { from, to }, ... }. Geeft null bij een fout. */
	function parseHours(text) {
		var out = {}, parts = text.toLowerCase().split(',');
		for (var i = 0; i < parts.length; i++) {
			var m = parts[i].trim().match(/^(ma|di|wo|do|vr|za|zo)(?:\s*-\s*(ma|di|wo|do|vr|za|zo))?\s+((?:[01]\d|2[0-3]):[0-5]\d)\s*-\s*((?:[01]\d|2[0-3]):[0-5]\d)$/);
			if (!m || m[3] >= m[4]) { return null; }
			var a = DAYS.indexOf(m[1]), b = m[2] ? DAYS.indexOf(m[2]) : a;
			if (b < a) { return null; }
			for (; a <= b; a++) { out[a + 1] = { from: m[3], to: m[4] }; }
		}
		return out;
	}

	function href(number, message) {
		message = message.replace(/\\n/g, '\n').replace(/\{pagina\}|\{url\}/g, function (key) {
			return key === '{url}' ? location.origin + location.pathname : document.title;
		}).trim();
		return 'https://wa.me/' + number + (message ? '?text=' + encodeURIComponent(message) : '');
	}

	function span(className, text) {
		var el = document.createElement('span');
		el.className = className;
		el.textContent = text;
		return el;
	}

	function icon() {
		var el, src = opt('icoon', '');
		if (src) {
			el = document.createElement('img');
			el.src = src;
			el.alt = '';
			el.width = el.height = 28;
		} else {
			var ns = 'http://www.w3.org/2000/svg', path = document.createElementNS(ns, 'path');
			el = document.createElementNS(ns, 'svg');
			el.setAttribute('viewBox', '0 0 24 24');
			el.setAttribute('width', '28');
			el.setAttribute('height', '28');
			el.setAttribute('aria-hidden', 'true');
			path.setAttribute('fill', 'currentColor');
			path.setAttribute('fill-rule', 'evenodd');
			path.setAttribute('d', ICON);
			el.appendChild(path);
		}
		el.setAttribute('class', 'ftwa__icon');
		return el;
	}

	function fill(a, number, message, label, labelClass) {
		a.href = href(number, message);
		a.target = '_blank';
		a.rel = 'noopener nofollow';
		a.style.setProperty('--ftwa-bg', opt('kleur', '#0f7f43'));
		a.style.setProperty('--ftwa-color', opt('tekstkleur', '#ffffff'));
		a.textContent = '';
		a.appendChild(icon());
		a.appendChild(span(labelClass, label));
		a.appendChild(span('ftwa__sr', ' (opent WhatsApp)'));
	}

	function mount() {
		var number = phone(opt('nummer', ''));
		var message = opt('bericht', 'Hallo, ik heb een vraag via jullie website.');
		var label = opt('tekst', 'App ons') || 'WhatsApp';

		var style = document.createElement('style');
		style.textContent = CSS;
		document.head.insertBefore(style, document.head.firstChild);

		if (!number) { warn('data-nummer ontbreekt of klopt niet.'); }

		// Losse knoppen: <a data-ftweb-whatsapp href="...">Tekst</a>
		document.querySelectorAll('a[data-ftweb-whatsapp]').forEach(function (a) {
			var own = a.getAttribute('data-nummer'), nr = own ? phone(own) : number;
			if (!nr) { warn('een losse knop heeft geen geldig nummer.'); return; }
			var msg = a.getAttribute('data-bericht');
			a.classList.add('ftwa', 'ftwa--inline', 'ftwa--pill');
			fill(a, nr, msg === null ? message : msg, a.textContent.trim() || label, 'ftwa__label');
		});

		if (number && pick('zwevend', ['ja', 'nee']) === 'ja') {
			var round = pick('vorm', ['tekst', 'rond']) === 'rond';
			var device = pick('apparaat', ['alle', 'mobiel', 'desktop']);
			var a = document.createElement('a');
			a.className = 'ftwa ftwa--float ftwa--' + (pick('kant', ['rechts', 'links']) === 'links' ? 'left' : 'right') + (round ? ' ftwa--round' : ' ftwa--pill');
			if (device !== 'alle') { a.classList.add(device === 'mobiel' ? 'ftwa--only-mobile' : 'ftwa--only-desktop'); }
			if (!round && pick('mobiel-icoon', ['ja', 'nee']) === 'ja') { a.classList.add('ftwa--mobile-icon'); }
			a.style.setProperty('--ftwa-x', px('zijkant', 20));
			a.style.setProperty('--ftwa-y', px('onderkant', 20));
			a.style.setProperty('--ftwa-y-m', px('onderkant-mobiel', 16));
			fill(a, number, message, label, round ? 'ftwa__sr' : 'ftwa__label');

			if (opt('open', '')) {
				var hours = parseHours(opt('open', ''));
				if (hours) {
					a.setAttribute('data-ftwa-hours', JSON.stringify(hours));
					a.setAttribute('data-ftwa-tz', 'Europe/Amsterdam');
					if (opt('tekst-gesloten', '')) {
						a.setAttribute('data-ftwa-closed', opt('tekst-gesloten', ''));
					} else {
						a.hidden = true;
					}
				} else {
					warn('data-open klopt niet, de knop is nu altijd zichtbaar. Voorbeeld: ma-vr 09:00-17:00, za 10:00-14:00');
				}
			}
			document.body.appendChild(a);
		}
		behaviour();
	}

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', mount);
	} else {
		mount();
	}
})();
