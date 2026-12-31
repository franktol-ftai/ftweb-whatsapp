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
			var round = pick('vorm', ['rond', 'tekst']) === 'rond';
			var device = pick('apparaat', ['alle', 'mobiel', 'desktop']);
			var a = document.createElement('a');
			a.className = 'ftwa ftwa--float ftwa--' + (pick('kant', ['rechts', 'links']) === 'links' ? 'left' : 'right') + (round ? ' ftwa--round' : ' ftwa--pill');
			if (device !== 'alle') { a.classList.add(device === 'mobiel' ? 'ftwa--only-mobile' : 'ftwa--only-desktop'); }
			if (!round && pick('mobiel-icoon', ['ja', 'nee']) === 'ja') { a.classList.add('ftwa--mobile-icon'); }
			a.style.setProperty('--ftwa-size', Math.max(44, Math.min(80, parseInt(px('grootte', 56), 10))) + 'px');
			a.style.setProperty('--ftwa-x', px('zijkant', 20));
			a.style.setProperty('--ftwa-y', px('onderkant', 20));
			a.style.setProperty('--ftwa-y-m', px('onderkant-mobiel', 16));
			fill(a, number, message, label, round ? 'ftwa__sr' : 'ftwa__label');

			if (pick('venster', ['ja', 'nee']) === 'ja') {
				a.setAttribute('data-ftwa-chat', JSON.stringify({
					name: opt('naam', '') || 'Stel je vraag',
					sub: opt('status', 'online'),
					photo: opt('foto', ''),
					greet: (opt('welkom', '') || '{groet}, waarmee kunnen we je helpen? Stel je vraag gerust via WhatsApp.').replace(/\\n/g, '\n'),
					placeholder: opt('invoer', 'Typ een bericht'),
					badge: pick('melding', ['ja', 'nee']) === 'ja'
				}));
			}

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
