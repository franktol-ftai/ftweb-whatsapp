/* FTWeb WhatsApp 1.1.0 voor HTML-sites | FT Webdiensten, ftweb.nl */
(function () {
	'use strict';
	var VERSION = "1.1.0";
	var CSS = "a.ftwa { display: inline-flex; align-items: center; justify-content: center; gap: 10px; box-sizing: border-box; min-height: 56px; padding: 12px 22px 12px 18px; border: 0; border-radius: 999px; background: var(--ftwa-bg, #0f7f43); color: var(--ftwa-color, #fff); font-family: inherit; font-size: 16px; font-weight: 600; line-height: 1.2; text-decoration: none; transition: filter .2s, box-shadow .2s; } a.ftwa:hover, a.ftwa:focus, a.ftwa:visited { color: var(--ftwa-color, #fff); text-decoration: none; } a.ftwa:hover { filter: brightness(.92); } a.ftwa:focus-visible { outline: 3px solid var(--ftwa-bg, #0f7f43); outline-offset: 3px; } a.ftwa[hidden] { display: none !important; } .ftwa .ftwa__icon { display: block; flex: none; width: 28px; height: 28px; max-width: none; margin: 0; object-fit: contain; } .ftwa .ftwa__sr { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip-path: inset(50%); white-space: nowrap; } a.ftwa--inline { position: relative; } a.ftwa--float { position: fixed; z-index: 9990; bottom: calc(var(--ftwa-y, 20px) + env(safe-area-inset-bottom, 0px)); max-width: calc(100vw - 2 * var(--ftwa-x, 20px)); box-shadow: 0 4px 16px rgba(0, 0, 0, .25); } a.ftwa--right { right: var(--ftwa-x, 20px); } a.ftwa--left { left: var(--ftwa-x, 20px); } a.ftwa--round { width: var(--ftwa-size, 56px); height: var(--ftwa-size, 56px); min-height: 0; padding: 0; } .ftwa .ftwa__badge { position: absolute; top: -4px; right: -4px; min-width: 20px; height: 20px; border-radius: 10px; background: #d92d20; color: #fff; font-size: 12px; font-weight: 700; line-height: 20px; text-align: center; } .ftwa-chat { position: fixed; z-index: 9991; bottom: calc(var(--ftwa-y, 20px) + var(--ftwa-size, 56px) + 14px + env(safe-area-inset-bottom, 0px)); display: flex; flex-direction: column; box-sizing: border-box; width: 360px; max-width: calc(100vw - 2 * var(--ftwa-x, 20px)); max-height: calc(100vh - var(--ftwa-y, 20px) - var(--ftwa-size, 56px) - 34px); overflow: hidden; border-radius: 14px; background: #f7f8f9; box-shadow: 0 10px 40px rgba(0, 0, 0, .25); color: #1f2a24; font-family: inherit; font-size: 16px; line-height: 1.45; text-align: left; animation: ftwa-in .2s ease-out; } .ftwa-chat:focus { outline: none; } .ftwa-chat[hidden], .ftwa-chat [hidden] { display: none !important; } .ftwa-chat *, .ftwa-chat *::before { box-sizing: border-box; } .ftwa-chat--right { right: var(--ftwa-x, 20px); } .ftwa-chat--left { left: var(--ftwa-x, 20px); } @keyframes ftwa-in { from { opacity: 0; transform: translateY(12px); } } .ftwa-chat__head { display: flex; flex: none; align-items: center; gap: 14px; padding: 14px 12px 14px 16px; background: var(--ftwa-bg, #0f7f43); color: var(--ftwa-color, #fff); } .ftwa-chat__avatar { position: relative; flex: none; width: 52px; height: 52px; border-radius: 50%; background: #fff; color: #9aa5a0; } .ftwa-chat__avatar svg { display: block; width: 100%; height: 100%; padding: 10px; } .ftwa-chat .ftwa-chat__photo { display: block; width: 100%; height: 100%; max-width: none; margin: 0; border-radius: 50%; object-fit: cover; } .ftwa-chat__dot { position: absolute; right: 1px; bottom: 1px; width: 14px; height: 14px; border: 2px solid var(--ftwa-bg, #0f7f43); border-radius: 50%; background: #4ade80; } .ftwa-chat__who { flex: 1; min-width: 0; } .ftwa-chat__name { font-size: 18px; font-weight: 700; line-height: 1.25; overflow-wrap: anywhere; } .ftwa-chat__sub { font-size: 14px; line-height: 1.3; } .ftwa-chat__body { flex: 1 1 auto; min-height: 150px; padding: 18px 16px; overflow-y: auto; } .ftwa-chat__bubble { width: fit-content; max-width: 92%; padding: 10px 14px 6px; border-radius: 4px 12px 12px 12px; background: #e4f3e6; background: color-mix(in srgb, var(--ftwa-bg, #0f7f43) 13%, #fff); box-shadow: 0 1px 2px rgba(0, 0, 0, .12); } .ftwa-chat__text { white-space: pre-line; overflow-wrap: anywhere; } .ftwa-chat__time { margin-top: 2px; color: #56635c; font-size: 12px; text-align: right; } .ftwa-chat__form { display: flex; flex: none; align-items: flex-end; gap: 6px; margin: 0; padding: 10px 8px 10px 12px; background: #eceef0; } .ftwa-chat .ftwa-chat__input { flex: 1 !important; width: auto !important; min-width: 0 !important; height: 44px; min-height: 44px !important; margin: 0 !important; padding: 10px 16px !important; border: 1px solid transparent !important; border-radius: 22px !important; background: #fff !important; box-shadow: none !important; color: #1f2a24 !important; font: inherit !important; font-size: 16px !important; line-height: 22px !important; resize: none !important; overflow-y: auto; } .ftwa-chat .ftwa-chat__input::placeholder { color: #66726c; opacity: 1; } .ftwa-chat .ftwa-chat__input:focus { outline: 2px solid var(--ftwa-bg, #0f7f43) !important; outline-offset: 0; } .ftwa-chat .ftwa-chat__close, .ftwa-chat .ftwa-chat__send { display: flex !important; flex: none !important; align-items: center; justify-content: center; width: 44px !important; min-width: 0 !important; height: 44px !important; min-height: 0 !important; margin: 0 !important; padding: 0 !important; border: 0 !important; border-radius: 50% !important; background: transparent !important; box-shadow: none !important; cursor: pointer; } .ftwa-chat .ftwa-chat__close { align-self: flex-start; color: inherit !important; } .ftwa-chat .ftwa-chat__send { color: var(--ftwa-bg, #0f7f43) !important; } .ftwa-chat .ftwa-chat__close svg, .ftwa-chat .ftwa-chat__send svg { display: block; width: 26px; height: 26px; } .ftwa-chat .ftwa-chat__close:hover, .ftwa-chat .ftwa-chat__send:hover { opacity: .75; } .ftwa-chat .ftwa-chat__close:focus-visible, .ftwa-chat .ftwa-chat__send:focus-visible { outline: 2px solid currentColor !important; outline-offset: -4px; } @media (max-width: 767px) { a.ftwa--float { bottom: calc(var(--ftwa-y-m, 16px) + env(safe-area-inset-bottom, 0px)); } .ftwa-chat { bottom: calc(var(--ftwa-y-m, 16px) + var(--ftwa-size, 56px) + 12px + env(safe-area-inset-bottom, 0px)); max-height: calc(100vh - var(--ftwa-y-m, 16px) - var(--ftwa-size, 56px) - 28px); max-height: calc(100dvh - var(--ftwa-y-m, 16px) - var(--ftwa-size, 56px) - 28px); } a.ftwa--only-desktop { display: none; } a.ftwa--mobile-icon { width: var(--ftwa-size, 56px); height: var(--ftwa-size, 56px); min-height: 0; padding: 0; } .ftwa--mobile-icon .ftwa__label { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; } } @media (min-width: 768px) { a.ftwa--only-mobile { display: none; } } @media (max-height: 520px) { .ftwa-chat__body { min-height: 0; padding-top: 10px; padding-bottom: 10px; } .ftwa-chat__head { padding-top: 6px; padding-bottom: 6px; } } @media (prefers-reduced-motion: reduce) { a.ftwa { transition: none; } .ftwa-chat { animation: none; } } @media print { a.ftwa--float, .ftwa-chat { display: none; } }";

	function behaviour() {
/* FTWeb WhatsApp: openingstijden, chatvenster en klikmeting */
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
		el.ftwaIsOpen = open;
		if (el.ftwaChat) { el.ftwaChat.refresh(); }
		if (closedText === null) {
			el.hidden = !open;
			if (!open && el.ftwaChat) { el.ftwaChat.close(); }
			return;
		}
		var label = el.querySelector('span');
		if (!el.ftwaLabel) { el.ftwaLabel = label.textContent; }
		label.textContent = open || !closedText ? el.ftwaLabel : closedText;
	}

	// Meet alleen als de site zelf al Google Analytics of Tag Manager heeft geladen.
	function track(name, place) {
		if (typeof window.gtag === 'function') {
			window.gtag('event', name, { plaats: place });
		} else if (Array.isArray(window.dataLayer)) {
			window.dataLayer.push({ event: name, plaats: place });
		}
	}

	function seen(set) {
		try {
			if (set) { sessionStorage.setItem('ftwa_gezien', '1'); }
			return sessionStorage.getItem('ftwa_gezien') === '1';
		} catch (e) { return false; }
	}

	function make(tag, className, parent, text) {
		var el = document.createElement(tag);
		el.className = className;
		if (text) { el.textContent = text; }
		if (parent) { parent.appendChild(el); }
		return el;
	}

	function svg(d, parent) {
		var ns = 'http://www.w3.org/2000/svg', el = document.createElementNS(ns, 'svg'), path = document.createElementNS(ns, 'path');
		el.setAttribute('viewBox', '0 0 24 24');
		el.setAttribute('aria-hidden', 'true');
		path.setAttribute('fill', 'currentColor');
		path.setAttribute('d', d);
		el.appendChild(path);
		parent.appendChild(el);
	}

	function greeting() {
		var h = new Date().getHours();
		return h < 6 ? 'Hallo' : h < 12 ? 'Goedemorgen' : h < 18 ? 'Goedemiddag' : 'Goedenavond';
	}

	/** Chatvenster bij de zwevende knop. Zonder JavaScript blijft de knop een gewone WhatsApp-link. */
	function chat(btn) {
		var c;
		try { c = JSON.parse(btn.getAttribute('data-ftwa-chat')); } catch (e) { return; }
		if (!c || btn.ftwaChat) { return; }

		var win = make('div', 'ftwa-chat ftwa-chat--' + (btn.classList.contains('ftwa--left') ? 'left' : 'right'));
		win.hidden = true;
		win.id = 'ftwa-chat';
		win.tabIndex = -1;
		win.style.cssText = btn.style.cssText;
		win.setAttribute('role', 'dialog');
		win.setAttribute('aria-label', 'WhatsApp-chat met ' + c.name);

		var head = make('div', 'ftwa-chat__head', win);
		var avatar = make('div', 'ftwa-chat__avatar', head);
		if (c.photo) {
			var img = make('img', 'ftwa-chat__photo', avatar);
			img.src = c.photo;
			img.alt = '';
		} else {
			svg('M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9Zm0 2c-4.7 0-8.5 2.6-8.5 5.8V21h17v-1.2c0-3.2-3.8-5.8-8.5-5.8Z', avatar);
		}
		var dot = make('span', 'ftwa-chat__dot', avatar);
		var who = make('div', 'ftwa-chat__who', head);
		make('div', 'ftwa-chat__name', who, c.name);
		var sub = make('div', 'ftwa-chat__sub', who);
		var close = make('button', 'ftwa-chat__close', head);
		close.type = 'button';
		close.setAttribute('aria-label', 'Chat sluiten');
		svg('M18.7 6.7 17.3 5.3 12 10.6 6.7 5.3 5.3 6.7l5.3 5.3-5.3 5.3 1.4 1.4 5.3-5.3 5.3 5.3 1.4-1.4-5.3-5.3Z', close);

		var body = make('div', 'ftwa-chat__body', win);
		var bubble = make('div', 'ftwa-chat__bubble', body);
		var text = make('div', 'ftwa-chat__text', bubble);
		var time = make('div', 'ftwa-chat__time', bubble);

		var form = make('form', 'ftwa-chat__form', win);
		var input = make('textarea', 'ftwa-chat__input', form);
		input.rows = 1;
		input.placeholder = c.placeholder;
		input.setAttribute('aria-label', c.placeholder || 'Typ een bericht');
		var send = make('button', 'ftwa-chat__send', form);
		send.type = 'submit';
		send.setAttribute('aria-label', 'Verder in WhatsApp');
		svg('M3 20.5v-6.7L13 12 3 10.2V3.5L22 12Z', send);

		btn.parentNode.insertBefore(win, btn.nextSibling);
		btn.setAttribute('role', 'button');
		btn.setAttribute('aria-expanded', 'false');
		btn.setAttribute('aria-controls', win.id);
		var hint = btn.querySelector('.ftwa__sr:last-of-type');
		if (hint) { hint.textContent = ' (opent chatvenster)'; }

		var badge = null;
		if (c.badge && !seen()) {
			badge = make('span', 'ftwa__badge', btn, '1');
			badge.setAttribute('aria-hidden', 'true');
		}

		function open() {
			var now = new Date();
			text.textContent = c.greet.replace(/\{groet\}/g, greeting());
			time.textContent = ('0' + now.getHours()).slice(-2) + ':' + ('0' + now.getMinutes()).slice(-2);
			win.hidden = false;
			btn.setAttribute('aria-expanded', 'true');
			if (badge) { badge.remove(); badge = null; }
			seen(true);
			// Op een telefoon niet meteen het toetsenbord openen.
			(window.matchMedia('(hover: hover)').matches ? input : win).focus({ preventScroll: true });
			track('whatsapp_open', 'zwevend');
		}
		function shut(back) {
			if (win.hidden) { return; }
			win.hidden = true;
			btn.setAttribute('aria-expanded', 'false');
			if (back) { btn.focus({ preventScroll: true }); }
		}
		function toggle(e) {
			e.preventDefault();
			if (win.hidden) { open(); } else { shut(); }
		}

		btn.addEventListener('click', toggle);
		btn.addEventListener('keydown', function (e) { if (e.key === ' ') { toggle(e); } });
		close.addEventListener('click', function () { shut(true); });
		win.addEventListener('keydown', function (e) { if (e.key === 'Escape') { shut(true); } });
		input.addEventListener('input', function () {
			input.style.setProperty('height', 'auto', 'important');
			input.style.setProperty('height', Math.min(input.scrollHeight, 110) + 'px', 'important');
		});
		input.addEventListener('keydown', function (e) {
			if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); send.click(); }
		});
		form.addEventListener('submit', function (e) {
			e.preventDefault();
			e.stopPropagation();
			var msg = input.value.trim(), a = document.createElement('a');
			a.href = msg ? btn.href.split('?')[0] + '?text=' + encodeURIComponent(msg) : btn.href;
			a.target = '_blank';
			a.rel = 'noopener';
			a.click();
			track('whatsapp_klik', 'chatvenster');
			input.value = '';
			input.style.removeProperty('height');
			shut();
		});

		btn.ftwaChat = {
			close: shut,
			refresh: function () {
				var isClosed = btn.ftwaIsOpen === false;
				sub.textContent = isClosed ? btn.getAttribute('data-ftwa-closed') || 'Nu gesloten' : c.sub;
				dot.hidden = isClosed;
			}
		};
		btn.ftwaChat.refresh();
	}

	function run() {
		document.querySelectorAll('[data-ftwa-hours]').forEach(update);
	}
	function start() {
		document.querySelectorAll('[data-ftwa-chat]').forEach(chat);
		run();
	}

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', start);
	} else {
		start();
	}
	setInterval(run, 60000);

	document.addEventListener('click', function (e) {
		var a = e.target.closest ? e.target.closest('a.ftwa') : null;
		if (!a || a.ftwaChat) { return; }
		track('whatsapp_klik', a.classList.contains('ftwa--float') ? 'zwevend' : 'pagina');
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
})();
